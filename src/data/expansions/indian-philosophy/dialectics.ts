import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-nyaya-vyapti-evolution',
    title: 'From Nyāya Sūtra Syllogism to Navya-Nyāya Vyāpti Formalism',
    subfield: 'nyaya-vaisesika',
    arcSummary:
      'Tracks how Nyāya transformed Gautama’s five-membered debate inference into Gaṅgeśa and Raghunātha’s hyper-precise logic of limitors, upādhis, and relational absences.',
    synthesisTakeaway:
      'Every leap in Nyāya logic was forged under Buddhist and Advaita fire: attacks on induction, the whole, and external relations pushed Navya-Nyāya to invent an extensional-intensional calculus of limitors (avacchedaka).',
    linkedConceptIds: [
      'nyaya-sixteen-padarthas',
      'nyaya-alaukika-pratyaksa',
      'navya-nyaya-formalism',
      'udayana-isvara-nyayakusumanjali',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Five-Membered Public Inference',
        thinkerOrText: 'Gautama, Nyāya Sūtra 1.1.32–39; Vātsyāyana Bhāṣya',
        claim:
          'Inference for others (parārthānumāna) integrates deduction, empirical induction (dṛṣṭānta), and application (upanaya) in five ordered steps.',
        transitionWhy:
          'Diṅnāga challenges the five steps as redundant and attacks Nyāya universals as conceptual fictions.',
      },
      {
        stepNumber: 2,
        label: 'Defending Real Universals & Six-Fold Sense Contact',
        thinkerOrText: 'Uddyotakara (Nyāyavārttika) & Vācaspati Miśra',
        claim:
          'Real universals (sāmānya) and composite wholes (avayavin) are directly contacted via sixfold sense-object connections (sannikarṣa).',
        transitionWhy:
          'Cārvāka and Dharmakīrti press the induction crisis: how can finite observation rule out hidden counterexamples?',
      },
      {
        stepNumber: 3,
        label: 'Tarka & Upādhi Diagnostic',
        thinkerOrText: 'Udayana, Nyāyakusumāñjali & Ātmatattvaviveka',
        claim:
          'Counterfactual reasoning (tarka) arrests skeptical regress about concomitance while upādhi-screening isolates bogus reasons like fire-to-smoke.',
        transitionWhy:
          'Śrīharṣa’s Khaṇḍanakhaṇḍakhādya exposes ambiguities in classical definitions of pramā and vyāpti.',
      },
      {
        stepNumber: 4,
        label: 'Vyāptipañcaka & Limitor Calculus',
        thinkerOrText: 'Gaṅgeśa Upādhyāya, Tattvacintāmaṇi',
        claim:
          'Rejecting five flawed definitions defeated by universally present properties (kevalānvayin), Gaṅgeśa anchors concomitance via sāmānyalakṣaṇa perception and avacchedaka precision.',
        transitionWhy:
          'Invites later Navya-Nyāya logicians to streamline Vaiśeṣika’s inherited ontology itself.',
      },
      {
        stepNumber: 5,
        label: 'Ontological Streamlining',
        thinkerOrText: 'Raghunātha Śiromaṇi, Padārthatattvanirūpaṇa',
        claim:
          'Prunes redundant classical categories (absorbing space/time into God) while elevating relational properties like momentariness and causal potency.',
        transitionWhy:
          'Brings classical Indian realist metaphysics to its peak of formal and ontological sophistication.',
      },
    ],
  },
  {
    id: 'chain-samkhya-yoga-liberation',
    title: 'Dualist Entanglement to Kaivalya Across Sāṃkhya & Yoga',
    subfield: 'samkhya-yoga',
    arcSummary:
      'Follows how Sāṃkhya-Yoga accounts for conscious experience, mental affliction, temporal change, and ultimate release without merging Puruṣa into Prakṛti.',
    synthesisTakeaway:
      'Both systems separate witnessing awareness (Puruṣa) from the entire psycho-physical apparatus (Prakṛti), shifting liberation from cosmic travel to epistemic discernment and cessation of misidentification.',
    linkedConceptIds: [
      'samkhya-25-tattvas',
      'samkhya-purusa-plurality',
      'samkhya-pratibimba-kaivalya',
      'patanjali-klesa-samadhi',
      'yoga-isvara-parinama',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pre-Existent Effect & Triguṇa Prakṛti',
        thinkerOrText: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 9–16',
        claim:
          'Everything physical and mental evolves from a single dynamic material-mental matrix woven of sattva, rajas, and tamas.',
        transitionWhy:
          'Needs an ultimate conscious beneficiary to explain intentional teleology ("for whom" experience unfolds).',
      },
      {
        stepNumber: 2,
        label: 'Plural Witnessing Puruṣas',
        thinkerOrText: 'Sāṃkhya Kārikā 17–18',
        claim:
          'Composite aggregates serve non-composite Puruṣas, whose plurality is inferred from distinct births, deaths, and guṇa distributions.',
        transitionWhy:
          'Raises the acute puzzle: how can non-acting Puruṣa seem to suffer inside buddhi?',
      },
      {
        stepNumber: 3,
        label: 'Reflection Models (Pratibimba)',
        thinkerOrText: 'Vācaspati Miśra & Vijñānabhikṣu',
        claim:
          'Sāttvic buddhi reflects Puruṣa’s light like a mirror (single or mutual reflection), producing the ego-illusion "I am angry/knowing."',
        transitionWhy:
          'Requires a concrete psychological discipline to dismantle kleśa-driven vṛttis.',
      },
      {
        stepNumber: 4,
        label: 'Kriyā-Yoga, Eight Limbs & Kleśa Extinction',
        thinkerOrText: 'Patañjali, Yoga Sūtra 1–2',
        claim:
          'Sustained practice (abhyāsa), dispassion (vairāgya), and aṣṭāṅga-yoga still the five vṛttis and uproot the five kleśas.',
        transitionWhy:
          'Must still address subliminal karmic seeds (saṃskāras) persisting beneath conscious thought.',
      },
      {
        stepNumber: 5,
        label: 'Nirodha-Pariṇāma to Dharmamegha & Kaivalya',
        thinkerOrText: 'Yoga Sūtra 3.9–15, 4.29–34; Vyāsa Bhāṣya',
        claim:
          'Cessation-imprints replace restless mental habits until dharmamegha-samādhi dissolves gunic teleology, leaving Puruṣa abiding in its pure isolation (kaivalya).',
        transitionWhy:
          'Completes Sāṃkhya-Yoga’s non-theistic/non-creator soteriology.',
      },
    ],
  },
  {
    id: 'chain-mimamsa-sentence-meaning',
    title: 'Word, Sentence & Self-Luminosity in Mīmāṃsā & Vyākaraṇa',
    subfield: 'mimamsa-language',
    arcSummary:
      'Traces classical Indian philosophy of language from grammatical syntax and ritual hermeneutics to competing theories of meaning and cognitive validity.',
    synthesisTakeaway:
      'Debates over how sentences unify meaning directly mirror epistemological battles over whether cognition illuminates itself or requires external inference.',
    linkedConceptIds: [
      'panini-sabda-nirukta-nyaya',
      'mimamsa-bhavana-vidhi',
      'bhartrhari-sphota-sabda',
      'prabhakara-kumarila-semantics',
      'prabhakara-triputi-akhyati',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Generative Kāraka Semantics',
        thinkerOrText: 'Pāṇini, Aṣṭādhyāyī & Patañjali, Mahābhāṣya',
        claim:
          'Sentence syntax maps deep action-roles (kartṛ, karman, karaṇa) centered around verbal action.',
        transitionWhy:
          'Mīmāṃsā harnesses this verb-centric syntax to isolate Vedic ritual imperatives.',
      },
      {
        stepNumber: 2,
        label: 'Primacy of Injunction (Vidhi) & Apūrva',
        thinkerOrText: 'Jaimini, Mīmāṃsā Sūtra 1.1–2; Śābarabhāṣya',
        claim:
          'Authorless (apauruṣeya) Vedic commands generate unseen karmic potency (apūrva) while descriptive statements serve as motivating praise (arthavāda).',
        transitionWhy:
          'Forces a deeper semantic question: how do fleeting spoken syllables convey unified sentence meaning?',
      },
      {
        stepNumber: 3,
        label: 'Indivisible Sphoṭa Holism',
        thinkerOrText: 'Bhartṛhari, Vākyapadīya 1–2',
        claim:
          'Sequential sounds cannot coexist; hence meaning resides in a timeless unitary sphoṭa flashing across the hearer’s mind (pratibhā).',
        transitionWhy:
          'Mīmāṃsakas reject sphoṭa as an unnecessary metaphysical entity, splitting into two rival camps.',
      },
      {
        stepNumber: 4,
        label: 'Contextual Action-Meaning (Anvitābhidhāna)',
        thinkerOrText: 'Prabhākara, Bṛhatī & Śālikanātha',
        claim:
          'Words denote meanings already embedded in syntactic relations within injunctions; simultaneously, every cognition lights up object, self, and itself (tripuṭī).',
        transitionWhy:
          'Kumārila objects that words retain independent dictionary meanings across totally new sentences.',
      },
      {
        stepNumber: 5,
        label: 'Compositional Meaning (Abhihitānvaya) & Jñātatā',
        thinkerOrText: 'Kumārila Bhaṭṭa, Ślokavārttika',
        claim:
          'Words denote isolated universals first and unite via ākāṅkṣā, yogyatā, and āsatti; cognition is inferred from object-knownness (jñātatā) while maintaining svataḥ-prāmāṇya.',
        transitionWhy:
          'Provokes Nyāya’s anuvyavasāya critique and Ānandavardhana’s poetic suggestion (dhvani).',
      },
    ],
  },
  {
    id: 'chain-advaita-bhaskara-madhusudana',
    title: 'The Thousand-Year Vedānta Polemic (Gauḍapāda to Madhusūdana)',
    subfield: 'vedanta-traditions',
    arcSummary:
      'Follows Vedānta’s internal evolution and inter-school warfare from early non-origination through post-Śaṅkara schisms and Navya-Nyāya-equipped Dvaita-Advaita duels.',
    synthesisTakeaway:
      'Every realist critique by Bhāskara, Rāmānuja, and Vyāsatīrtha compelled Advaitins from Vācaspati to Madhusūdana to formalize mithyātva with extraordinary logical precision.',
    linkedConceptIds: [
      'gaudapada-ajativada',
      'advaita-sattatraya-laksana',
      'advaita-vivarana-bhamati',
      'ramanuja-saptavidha-anupapatti',
      'madhva-bheda-visesa-taratamya',
      'madhusudana-vyasatirtha',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Radical Non-Origination',
        thinkerOrText: 'Gauḍapāda, Māṇḍūkya Kārikā',
        claim:
          'Empirical multiplicity resembles a spinning firebrand’s illusions; nothing is ever genuinely born or destroyed (ajātivāda).',
        transitionWhy:
          'Requires a nuanced hermeneutic preserving Vedic ritual, ethics, and everyday empirical stability.',
      },
      {
        stepNumber: 2,
        label: 'Threefold Sublation & Adhyāsa',
        thinkerOrText: 'Śaṅkara, Brahmasūtrabhāṣya',
        claim:
          'Separates illusory (prātibhāsika), empirical (vyāvahārika), and ultimate (pāramārthika) levels via adhyāsa and bhāgatyāgalakṣaṇā.',
        transitionWhy:
          'Leaves open where beginningless avidyā resides and how single Brahman appears as many jīvas.',
      },
      {
        stepNumber: 3,
        label: 'Bhāmatī vs. Vivaraṇa Schism',
        thinkerOrText: 'Vācaspati Miśra vs. Prakāśātman',
        claim:
          'Bhāmatī places avidyā in the jīva (avacchedavāda); Vivaraṇa places avidyā in Brahman as locus/object (pratibimbavāda) without tainting it.',
        transitionWhy:
          'Invites Rāmānuja’s devastating Saptavidha-anupapatti critique targeting *both* models.',
      },
      {
        stepNumber: 4,
        label: 'Qualified Non-Dualism & Seven Objections',
        thinkerOrText: 'Rāmānuja, Śrībhāṣya 1.1.1',
        claim:
          'Exposes circularity in avidyā’s locus and replaces māyā with organic śarīra-śarīrī dependence (apṛthak-siddhi).',
        transitionWhy:
          'Madhva goes further, rejecting any monistic unity-in-attribute between God and souls.',
      },
      {
        stepNumber: 5,
        label: 'Dvaita Realism & Nyāyāmṛta Challenge',
        thinkerOrText: 'Madhva & Vyāsatīrtha, Nyāyāmṛta',
        claim:
          'Defends five eternal differences (pañca-bheda), viśeṣa, and Sākṣī while deploying Navya-Nyāya formalisms to refute five Advaita definitions of mithyātva.',
        transitionWhy:
          'Triggers Madhusūdana Sarasvatī’s comprehensive logical counter-treatise.',
      },
      {
        stepNumber: 6,
        label: 'Advaitasiddhi Counter-Formalization',
        thinkerOrText: 'Madhusūdana Sarasvatī, Advaitasiddhi',
        claim:
          'Uses limitor-indexed negation to defend non-real/non-unreal mithyātva and shows that the "falsity of falsity" returns strictly to the real substratum Brahman.',
        transitionWhy:
          'Marks the technical zenith of classical Indian metaphysical dialectic.',
      },
    ],
  },
  {
    id: 'chain-abhidharma-yogacara-syntheses',
    title: 'From Tri-Temporal Dharmas to Yogācāra-Madhyamaka Synthesis',
    subfield: 'buddhist-schools',
    arcSummary:
      'Traces how intra-Buddhist debates over time, persons, mental images, and logic drove Indian Buddhism from pluralist Abhidharma realism to Yogācāra and Madhyamaka.',
    synthesisTakeaway:
      'Each Buddhist philosophical turn solved the causal-continuity puzzle left by the previous school without ever re-admitting an enduring personal Ātman.',
    linkedConceptIds: [
      'kasmira-anattavada-dependent-origination',
      'buddhist-abhidharma-time',
      'abhidharma-pudgalavada-critique',
      'yogacara-alayavijnana-trisvabhava',
      'yogacara-sakara-nirakara',
      'santarakṣita-madhyamakalamkara',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Sarvāstivāda Tri-Temporal Essence',
        thinkerOrText: 'Vaibhāṣika Abhidharma',
        claim:
          'Past, present, and future dharmas all exist by intrinsic svabhāva, explaining memory and delayed karmic fruiting.',
        transitionWhy:
          'Sautrāntika attacks eternal dharmas as contradicting impermanence.',
      },
      {
        stepNumber: 2,
        label: 'Sautrāntika Presentism & Karmic Seeds',
        thinkerOrText: 'Vasubandhu, Abhidharmakośabhāṣya',
        claim:
          'Only present momentary dharmas exist; past actions transmit latent dispositional seeds (bīja) in a changing causal stream, dismantling Pudgalavāda too.',
        transitionWhy:
          'Leaves external physical atoms open to mereological contradiction.',
      },
      {
        stepNumber: 3,
        label: 'Ālayavijñāna & Trisvabhāva Idealism',
        thinkerOrText: 'Vasubandhu, Viṃśatikā & Triṃśikā',
        claim:
          'Physical atoms fail mereological tests; eight consciousnesses carry karmic seeds in ālayavijñāna, whose non-duality (pariniṣpanna) frees paratantra from parikalpita.',
        transitionWhy:
          'Raises the internal Yogācāra dispute over whether mental forms (ākāra) are real or illusory.',
      },
      {
        stepNumber: 4,
        label: 'Sākāra vs. Nirākāra & Sahopalambhaniyama',
        thinkerOrText: 'Dharmakīrti, Ratnākaraśānti & Jñānaśrīmitra',
        claim:
          'Invariant co-apprehension dissolves external matter, while thinkers clash over whether non-dual gnosis genuinely holds variegated images (sākāra) or remains imageless (nirākāra).',
        transitionWhy:
          'Madhyamaka presses even deeper against any intrinsically existing mind-stream.',
      },
      {
        stepNumber: 5,
        label: 'Gradual Pedagogical Synthesis',
        thinkerOrText: 'Śāntarakṣita, Madhyamakālaṃkāra',
        claim:
          'Adopts Yogācāra mind-only as the cleanest conventional truth before applying "neither one nor many" to establish ultimate Madhyamaka emptiness.',
        transitionWhy:
          'Creates the architectural blueprint carried into classical Tibetan philosophy.',
      },
    ],
  },
  {
    id: 'chain-heterodox-epistemic-critique',
    title: 'Nāstika Challenges: Niyati, Materialism, Total Skepticism & Anekānta',
    subfield: 'jain-heterodox',
    arcSummary:
      'Maps the non-Vedic philosophical spectrum from strict cosmic determinism and physicalist emergence to total pramāṇa-skepticism and Jain perspectival realism.',
    synthesisTakeaway:
      'Nāstika thinkers were never merely negative rebels—they pioneered Indian physicalist emergence, rigorous inductive skepticism, and multi-valued conditional logic.',
    linkedConceptIds: [
      'ajivika-niyativada',
      'carvaka-bhutacaitanya-purandara',
      'carvaka-nyaya-inference-debate',
      'jayarasi-tattvopaplavasimha',
      'jain-nayavada-saptabhangi',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cosmic Determinism',
        thinkerOrText: 'Makkhali Gosāla (Ājīvika), DN 2',
        claim:
          'Fixed cosmic destiny (niyati) governs all rebirths across 8.4 million mahākalpas regardless of ascetic or moral effort.',
        transitionWhy:
          'Provokes fierce śramaṇa responses grounding personal agency in karma or naturalistic life.',
      },
      {
        stepNumber: 2,
        label: 'Emergent Physicalism & Perceptual Empiricism',
        thinkerOrText: 'Classical Cārvāka / Lokāyata',
        claim:
          'Consciousness emerges from four physical elements (bhūtacaitanyavāda); transcendent inference (heaven, God, afterlife) fails vyāpti.',
        transitionWhy:
          'Critics ask how Cārvākas navigate daily fire-and-smoke reasoning without admitting any inference.',
      },
      {
        stepNumber: 3,
        label: 'Worldly Inference Concession',
        thinkerOrText: 'Purandara (cited in Tattvasaṃgrahapañjikā)',
        claim:
          'Separates empirically grounded worldly inference (laukika) from unverifiable transcendent inference (alaukika).',
        transitionWhy:
          'Yet Jayarāśi argues even defining *perception* logically fails rigorous cross-examination.',
      },
      {
        stepNumber: 4,
        label: 'Total Collapse of Pramāṇa Foundations',
        thinkerOrText: 'Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha',
        claim:
          'Dismantles every school’s definition of perception and inference, leaving ungrounded everyday social practice (lokavyavahāra) intact.',
        transitionWhy:
          'Jains seek a constructive realist middle way avoiding both nihilistic skepticism and one-sided dogmatism.',
      },
      {
        stepNumber: 5,
        label: 'Parameterized Objectivity',
        thinkerOrText: 'Umāsvāti, Siddhasena & Malliṣeṇa',
        claim:
          'Anekāntavāda, seven nayas, and saptabhaṅgī resolve apparent contradictions among permanence, flux, and skepticism by specifying standpoint parameters.',
        transitionWhy:
          'Integrates realist ontology with epistemic humility and ethical ahiṃsā.',
      },
    ],
  },
  {
    id: 'chain-shaiva-bhakti-nondual-arc',
    title: 'From Advaita Static Witness to Pratyabhijñā Vimarśa & Bhakti Realism',
    subfield: 'kashmir-shaivism',
    arcSummary:
      'Follows post-Śaṅkara theological and tantric thinkers who rejected illusionistic māyā to reclaim cosmic vitality, beauty, and devotion within Ultimate Reality.',
    synthesisTakeaway:
      'Whether via non-dual dynamic Śiva-Śakti (Abhinavagupta), pluralist Pati-Paśu-Pāśa (Meykaṇṭār), or śakti-possessor Kṛṣṇa (Jīva Gosvāmin), later traditions fought to preserve the reality of relational experience and art.',
    linkedConceptIds: [
      'pratyabhijna-prakasa-vimarsa',
      'shaiva-abhasavada-36-tattvas',
      'abhinavagupta-rasa-spanda',
      'kashmir-pratyabhijna-recognition',
      'gaudiya-acintya-shaiva-siddhanta',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Spanda & Śiva Sūtra Awakening',
        thinkerOrText: 'Vasugupta & Kallaṭa, Spandakārikā',
        claim:
          'Consciousness is never dead stasis; it pulses rhythmically (spanda) as the energetic ground of every perception and emotion.',
        transitionWhy:
          'Needs systematic philosophical defense against Advaita illusionism and Buddhist momentariness.',
      },
      {
        stepNumber: 2,
        label: 'Pratyabhijñā Philosophy of Vimarśa',
        thinkerOrText: 'Somānanda & Utpaladeva, Īśvarapratyabhijñākārikā',
        claim:
          'Self-aware consciousness must combine light (prakāśa) with active self-reflection (vimarśa); memory and synthesis prove continuous creative subjectivity.',
        transitionWhy:
          'Abhinavagupta expands this insight across cosmology, soteriology, and Sanskrit poetics.',
      },
      {
        stepNumber: 3,
        label: '36-Tattva Ābhāsavāda & Rasa-Dhvani',
        thinkerOrText: 'Abhinavagupta, Tantrāloka & Abhinavabhāratī',
        claim:
          'Universe shines as real internal ābhāsas through five kañcukas; dramatic wonder (camatkāra) removes ego-barriers to taste non-dual bliss.',
        transitionWhy:
          'Kṣemarāja distills the 36-tattva path into meditative recognition; southern Śaivas diverge sharply on non-duality.',
      },
      {
        stepNumber: 4,
        label: 'Contraction-Expansion vs. Pluralist Siddhānta',
        thinkerOrText: 'Kṣemarāja (Pratyabhijñāhṛdaya) vs. Meykaṇṭār (Śivajñānabodham)',
        claim:
          'Trika restores contracted citta back into universal Citi, whereas Tamil Śaiva Siddhānta maintains eternal numerical distinction among Pati, Paśu, and Pāśa.',
        transitionWhy:
          'Parallel devotional synthesis unfolds in North/East India around Kṛṣṇa’s śaktis.',
      },
      {
        stepNumber: 5,
        label: 'Śakti-Based Non-Difference-in-Difference',
        thinkerOrText: 'Vallabha (Śuddhādvaita) & Jīva Gosvāmin (Acintyabhedābheda)',
        claim:
          'Reclaims the world as real divine manifestation or divine śakti-display where loving devotion (bhakti/prema) completes metaphysical knowledge.',
        transitionWhy:
          'Completes the rich post-classical spectrum of Indian non-illusionist metaphysics.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-udayana-karya-isvara',
    title: 'Udayana’s Kāryāt Argument for Īśvara as Cosmic Architect',
    subfield: 'nyaya-vaisesika',
    proponent: 'Udayana',
    sourceWork: 'Nyāyakusumāñjali, Ch. 5, Kārikā 1',
    premises: [
      'P1: Things that possess the property of being an effect (kāryatva)—specifically composite wholes like earth, sprouts, and bodies formed from eternal atoms—must have an intelligent agent aware of their material causes.',
      'P2: Just as a clay pot is an effect produced by a potter who knows clay, wheel, and purpose, the composite physical universe exhibits deliberate part-arrangement (saṃniveśa-viśeṣa) and karmic coordination.',
      'P3: Finite bound souls lack omniscience over invisible atoms (paramāṇus) and unseen karmic stock (adṛṣṭa) prior to body formation.',
    ],
    bridgeRule:
      'Wherever composite effecthood (kāryatva) holds, production by an agent possessing direct cognition of the material causes holds (vyāpti grounded in artifacts like pots), and bodily limitation is only an accidental upādhi.',
    conclusion:
      'Therefore, an omniscient, bodiless intelligent agent (Īśvara) exists as the efficient organizer of eternal atoms and karma.',
    steelmanVersion:
      'Even granting eternal atoms, unguided physical parts cannot self-assemble at cosmic dawn to distribute precise moral karma; agency requires cognition, desire, and volition—not necessarily hands and feet.',
    classicObjection:
      'Buddhists (Śāntarakṣita/Ratnakīrti) and Mīmāṃsakas object that every observed maker (potter, weaver) possesses a physical body; inferring a *bodiless* maker breaks empirical vyāpti (*vyāptiasiddha* / *āśrayāsiddha*) and treats natural organic growth like manufactured pottery.',
    counterReply:
      'Udayana replies that bodyhood (śarīritva) is an adventitious upādhi rather than causally essential to agency: even a human moves their own *body* via sheer mental volition without needing a second meta-body to move the first!',
    seminarDebateMove:
      'Trap the Buddhist critic with Udayana’s infinite-regress counter: "How do you move your own arm? Not with another hand—if every volition required a prior body, no first movement could ever occur!"',
    teachingAnalogy:
      'Like proving a symphony had a composer even if the composer is off-stage: you need knowledge and musical intent to arrange notes, not necessarily visible fingers touching every violin string.',
  },
  {
    id: 'arg-vasubandhu-atom-refutation',
    title: 'Vasubandhu’s Mereological Disproof of Physical Atoms',
    subfield: 'buddhist-schools',
    proponent: 'Vasubandhu',
    sourceWork: 'Viṃśatikā, Verses 11–14',
    premises: [
      'P1: Any putative mind-independent physical object must be either a single macroscopic whole, an aggregate of distinct partless atoms (paramāṇus), or an aggregate of combined atoms.',
      'P2: A macroscopic whole cannot exist over and above parts because we never apprehend a whole without apprehending parts (rejecting Nyāya avayavin).',
      'P3: If six atoms simultaneously join a central atom from six directions (north, south, east, west, top, bottom), the central atom must have six distinct spatial facets—meaning it has parts and is NOT atomic.',
      'P4: Conversely, if all six atoms occupy the exact same spatial point as the central atom (lacking parts/facets), the entire collection shrinks to one invisible point-size atom, failing to build extended macroscopic bodies.',
    ],
    bridgeRule:
      'Spatial adjacency requires distinguishable directional sides (parts); without parts, spatial combination collapses into point-coincidence.',
    conclusion:
      'Therefore, mind-independent physical atoms and macroscopic physical substances are logically incoherent; experienced objects are representations within consciousness (vijñaptimātra).',
    steelmanVersion:
      'You cannot get macroscopic extension out of genuinely dimensionless points without either smearing parts back into the points (contradicting indivisibility) or leaving finite gaps that still need explaining.',
    classicObjection:
      'Nyāya-Vaiśeṣika realists and Vaibhāṣika Buddhists reply that atoms touch without interpenetrating via empty intervals (*nirantara-saṃyoga* / spatial adjacency) or that *dyads/triads* acquire emergent magnitude from *plurality* rather than literal side-addition.',
    counterReply:
      'Vasubandhu counters that "spatial interval" or "direction of approach" between two atoms already presupposes east-side vs. west-side boundaries *on* the atom itself—re-introducing parts or shadow-casting extension.',
    seminarDebateMove:
      'Draw a central circle surrounded by six circles on the board: either the central circle touches North at a different locus from South (six parts!) or all six circles overlap into one single dot!',
    teachingAnalogy:
      'Trying to build a brick wall out of zero-width mathematical points: stack a million zero-width points together and the wall is still zero inches thick.',
  },
  {
    id: 'arg-dharmakirti-sahopalambhaniyama',
    title: 'Dharmakīrti’s Sahopalambhaniyama (Invariant Co-Apprehension)',
    subfield: 'buddhist-schools',
    proponent: 'Dharmakīrti',
    sourceWork: 'Pramāṇaviniścaya 1.54',
    premises: [
      'P1: Whenever an object-appearance such as "blue" is experienced, the awareness of blue is experienced simultaneously; neither is ever apprehended in isolation from the other (sahopalambhaniyama).',
      'P2: Distinct, mutually independent entities (like a cow and a horse, or fire and water) can in principle appear separately or fail to co-occur.',
      'P3: An unperceived external object standing outside awareness can never enter experience except as an object-aspect internal to cognition.',
    ],
    bridgeRule:
      'Necessary invariant co-apprehension entails non-difference (abheda) in ontological substrate, just as the two moons seen in diplopia are not two distinct heavenly moons.',
    conclusion:
      'Therefore, the experienced "blue" and the cognition of blue are non-different—both are aspects of one self-luminous awareness.',
    steelmanVersion:
      'Notice Dharmakīrti does not merely say "we happen not to see unperceived blue"; he challenges realists to state *any* epistemic criterion separating a putative external blue from blue-as-experienced.',
    classicObjection:
      'Nyāya and Mīmāṃsā realists (Kumārila, Udayana) reply that co-apprehension is equally predicted by *intentional correlation*: a lamp and a pot are always illuminated together when seen, yet the lamp doesn’t *become* the pot!',
    counterReply:
      'Yogācārins reply that the lamp-pot analogy fails because you *can* touch the pot in the dark or point to the lamp separately—whereas you can *never* experience an object independently of awareness.',
    seminarDebateMove:
      'Challenge a realist opponent: "Give me one example of blue-without-awareness." When they start imagining an unseen rock, point out they just *imagined/represented* it inside awareness—anticipating Berkeley’s Master Argument!',
    teachingAnalogy:
      'Two sides of a coin never separate in any toss—calling them "two completely separate coins glued by luck" multiplies entities needlessly.',
  },
  {
    id: 'arg-ramanuja-asrayanupapatti',
    title: 'Rāmānuja’s Āśrayānupapatti (Locus Dilemma Against Advaita Avidyā)',
    subfield: 'vedanta-traditions',
    proponent: 'Rāmānuja',
    sourceWork: 'Śrībhāṣya 1.1.1 (Laghu & Mahā Siddhānta — Saptavidha-anupapatti)',
    premises: [
      'P1: Advaita Vedānta explains cosmic multiplicity and bondage as products of beginningless cosmic ignorance (avidyā/māyā).',
      'P2: Every cognitive defect or ignorance must belong to some conscious locus (āśraya); there are only two possible loci in Advaita: Brahman or the individual jīva.',
      'P3: Brahman cannot be the locus of avidyā, because Brahman is defined in Advaita as pure, undivided, self-luminous knowledge (svayaṃprakāśa jñāna)—directly contradictory to ignorance.',
      'P4: Nor can the jīva be the locus of avidyā, because in Advaita the individual jīva *itself* is a product/delimitation caused by avidyā—making jīva presuppose avidyā in a vicious logical circle (anyonyāśraya).',
    ],
    bridgeRule:
      'Any explanatory posit lacking an intelligible ontological locus (āśraya) without contradiction or circularity fails rational justification.',
    conclusion:
      'Therefore, Advaita’s doctrine of cosmic avidyā collapses; plurality and souls must instead be real modes/body of Brahman (Viśiṣṭādvaita).',
    steelmanVersion:
      'Calling avidyā "beginningless" (anādi) does not escape logical dependence: even an infinite chain of chickens and eggs still requires each chicken to be distinct from its egg, whereas Nirguṇa Brahman admits zero real parts to split into jīvas prior to ignorance.',
    classicObjection:
      'Bhāmatī Advaitins defend mutual beginningless alternation (like seed and sprout), while Vivaraṇa Advaitins accept Brahman as locus of avidyā by arguing that avidyā opposes *relational empirical knowledge* (vṛtti-jñāna), not pure undifferentiated *svarūpa-jñāna* (just as darkness coexists calmly near sunlight until focused through a lens!).',
    counterReply:
      'Rāmānuja counters that pure self-luminous awareness *by definition* precludes ignorance regarding its own infinite bliss-nature—if Brahman doesn’t know itself as non-dual, Brahman isn’t pure illumination; if it does, avidyā vanishes immediately!',
    seminarDebateMove:
      'Pin the Advaitin down on the exact meaning of *locus* (āśraya): "Before the first jīva-pot appears, who gets confused?" That forces the opponent directly into the Bhāmatī vs. Vivaraṇa split!',
    teachingAnalogy:
      'Trying to explain why a pure darkroom has shadows: either the light bulb itself contains darkness (absurd) or the shadows caused the wall that casts the shadows (circular).',
  },
  {
    id: 'arg-madhusudana-falsity-of-falsity',
    title: 'Madhusūdana’s Defense of Mithyātva Against Self-Refutation',
    subfield: 'vedanta-traditions',
    proponent: 'Madhusūdana Sarasvatī',
    sourceWork: 'Advaitasiddhi (Mithyātvamithyātva Section)',
    premises: [
      'P1: Vyāsatīrtha objects: If everything other than Brahman is false (mithyā), then the *falsity* of the world (mithyātva) is itself either real (breaking non-duality by adding a second real!) or false (making the world real by double negation!).',
      'P2: Falsity (mithyātva) is indeed itself empirical/sublatable (mithyā), because it is an intelligible objectifiable feature (dṛśyatva) superimposed in relation to the world.',
      'P3: However, negating an empirical predicate ("this shell-silver’s silverness is false, and that falsity-as-a-feature-of-silver is also non-ultimate") does NOT restore the negated illusion when both are sublated *relative to the real substratum*.',
    ],
    bridgeRule:
      'Sublating a false negation in empirical discourse removes the entire pair (positive illusion and its comparative falsity) together, returning strictly to the unsublatable ground (adhiṣṭhāna) rather than re-affirming the illusion—unless the negation is an independent reality.',
    conclusion:
      'Therefore, calling the world’s falsity itself *mithyā* neither breaks non-duality nor rehabilitates the world as ultimately real.',
    steelmanVersion:
      'Double negation recovers P only inside a fixed domain where ¬P and P share the same ontological tier; when both "dream-tiger" and "absence-of-real-tiger-in-dream" vanish upon waking, waking up doesn’t resurrect the tiger!',
    classicObjection:
      'Dvaita logicians (following Vyāsatīrtha) insist that by classical Navya-Nyāya ontology (*abhāva-viraha* equivalence), the absence of an absence of a pot in a locus *simply equals the presence of the pot*—Advaita is sneaking in special-pleading logic!',
    counterReply:
      'Madhusūdana clarifies that when *pot* is merely illusory (prātibhāsika) and its falsity shares the same empirical order as the world, sublating the entire empirical order reduces both to the *svarūpa* (essential nature) of Brahman—just as realizing "the mirage lacks real water" and "that empirical non-waterness vanishes when you see pure dry sand" leaves *sand*, not water!',
    seminarDebateMove:
      'Ask the Dvaitin: "In a dream, if I realize the dream-lion is false, and then wake up so both the dream-lion and my dream-disbelief vanish, does a real lion suddenly appear in my bedroom?"',
    teachingAnalogy:
      'Erasing a wrong math equation *and* erasing the red "X" written beside it leaves a blank clean chalkboard—it doesn’t magically make the wrong equation true!',
  },
  {
    id: 'arg-candrakirti-anti-svatantra',
    title: 'Candrakīrti’s Critique of Autonomous Syllogisms (Svatantrānumāna)',
    subfield: 'buddhist-schools',
    proponent: 'Candrakīrti',
    sourceWork: 'Prasannapadā, Ch. 1 (commenting on MMK 1.1)',
    premises: [
      'P1: Bhāviveka demands that a Mādhyamika construct independent, Diṅnāga-style formal inferences (svatantrānumāna) proving phenomena do not arise intrinsically.',
      'P2: A valid svatantrānumāna requires both debaters to agree on an independently established subject (pakṣa), reason (hetu), and example (dṛṣṭānta) possessing shared intrinsic epistemic character (ubhayasiddha).',
      'P3: Yet an essentialist opponent takes the eye or sprout as possessing *svabhāva* (ultimately real), whereas the Mādhyamika regards it as purely empty and conventionally dependent—meaning they share NO common *svabhāva*-grounded subject or reason (*āśrayāsiddha* for the Mādhyamika)!',
    ],
    bridgeRule:
      'Autonomous constructive inference requires shared realist ontological commitment to the terms; without it, formal syllogizing either fails common-subject conditions or forces the Mādhyamika to smuggle in *svabhāva*.',
    conclusion:
      'Therefore, a consistent Mādhyamika must rely exclusively on prasaṅga (reductio ad absurdum from the opponent’s own accepted premises) rather than autonomous syllogisms.',
    steelmanVersion:
      'Candrakīrti isn’t anti-logical; he points out that *in a debate over whether anything has intrinsic essence*, agreeing to play by rules that require intrinsically fixed terms concedes the entire debate before step one!',
    classicObjection:
      'Svātantrika thinkers (Bhāviveka, Jñānagarbha, Śāntarakṣita) object that conventional discourse *can* establish shared nominal appearances (e.g., "the eye as appearing to ordinary awareness") without attributing ultimate *svabhāva*—otherwise a Mādhyamika could never communicate constructively.',
    counterReply:
      'Candrakīrti replies that *mundane worldly convention* (lokaprasiddha) works fine in daily life without formal philosophical *svabhāva*-certifications; once you translate terms into Diṅnāga’s technical *svalakṣaṇa* apparatus, you smuggle back an epistemic foundation.',
    seminarDebateMove:
      'Put Bhāviveka’s syllogism on the board ("Ultimately, inner sense-bases do not arise from themselves, because they exist, like consciousness") and ask: "What does ‘ultimately’ qualify, and do both sides even mean the same thing by ‘exist’?"',
    teachingAnalogy:
      'Refusing to sign a mortgage contract that assumes unicorns are legal tender just to prove unicorns don’t exist—instead, you show that *under the opponent’s own unicorn-bank rules*, the loan bankrupts itself!',
  },
  {
    id: 'arg-bhartrhari-sphota-proof',
    title: 'Bhartṛhari’s Non-Coexistence Argument for Indivisible Sphoṭa',
    subfield: 'mimamsa-language',
    proponent: 'Bhartṛhari',
    sourceWork: 'Vākyapadīya 1.44–87; Maṇḍana Miśra, Sphoṭasiddhi',
    premises: [
      'P1: Spoken phonemes (varṇas) occur strictly in temporal sequence: when you utter "g-a-u-ḥ" ("cow"), the phoneme "g" has perished before "au" is pronounced.',
      'P2: Non-simultaneous entities that never exist together at the same instant cannot physically combine or aggregate into a new unitary meaning-bearing whole.',
      'P3: Memory traces (saṃskāras) of past phonemes merely recall vanished sounds in sequence rather than uniting them into a single synchronic semantic content—and reversing order ("ra-sa" vs. "sa-ra") changes meaning completely even with identical phonemes.',
    ],
    bridgeRule:
      'Unified instantaneous semantic grasp (śābdabodha) cannot be caused by a temporally scattered series of vanished sounds unless each sound progressively reveals an already unified, partless meaning-Gestalt.',
    conclusion:
      'Therefore, meaning belongs to an indivisible, timeless linguistic unit (sphoṭa) manifested step-by-step by sequential sounds (dhvani).',
    steelmanVersion:
      'Even if you invoke short-term working memory, a static list of three remembered audio clips isn’t yet a *meaning*; something must synthesize those ordered cues into a unified semantic flash.',
    classicObjection:
      'Kumārila Bhaṭṭa (Ślokavārttika, Sphoṭavāda) and Śaṅkara (BSBh 1.3.28) object that sphoṭa multiplies unperceived mystical entities unnecessarily: memory-traces of sequential phonemes plus the final phoneme naturally trigger unified sentence comprehension—and if each sound reveals sphoṭa dimly, why doesn’t the first sound reveal it completely?',
    counterReply:
      'Bhartṛhari and Maṇḍana reply that *just like a student memorizing a long verse* or a jeweler inspecting a gem through successive glances, repeated partial manifestations sharpen mental readiness until the whole indivisible *sphoṭa* shines forth clearly on the final syllable.',
    seminarDebateMove:
      'Test the listener with two anagrams ("n-a-m-e" vs. "m-a-n-e"): same four phonemes, totally different Gestalt flashes—showing order and whole-structure cannot reduce to an unordered bag of phonetic parts!',
    teachingAnalogy:
      'Like viewing a panoramic painting through a sliding pinhole: you scan left to right over five seconds, yet the painting itself is one timeless spatial whole revealed in your mind at the end.',
  },
  {
    id: 'arg-utpaladeva-vimarsa-proof',
    title: 'Utpaladeva’s Proof of Dynamic Vimarśa Against Inert Consciousness',
    subfield: 'kashmir-shaivism',
    proponent: 'Utpaladeva & Abhinavagupta',
    sourceWork: 'Īśvarapratyabhijñākārikā 1.5.11–14; Vimarśinī',
    premises: [
      'P1: Suppose ultimate Consciousness possessed sheer pure illumination (prakāśa) without active reflexive self-awareness (vimarśa), as Advaita’s static nirguṇa Sākṣin or Sāṃkhya’s inactive Puruṣa does.',
      'P2: A thing that merely receives or reflects forms passively without self-reflexive awareness ("I shine / I know this") is indistinguishable from an insentient crystal, jewel, or mirror (jaḍa).',
      'P3: Furthermore, everyday synthesis across time (memory, unifying past experience with present perception) cannot arise from disconnected momentary flashes (against Buddhism) nor from passive reflection (against Advaita/Sāṃkhya), requiring free, self-unifying agency (svātantrya).',
    ],
    bridgeRule:
      'Genuine sentience (ajadatva) requires active reflexive self-appropriation (vimarśa), without which luminosity collapses into inert physical reflection.',
    conclusion:
      'Therefore, ultimate Consciousness is inseparably both Prakāśa and dynamic creative Vimarśa (Śiva-Śakti).',
    steelmanVersion:
      'If awareness never actively grasps itself or acts freely, calling it "conscious" becomes an empty honorific—whereas active *vimarśa* explains both first-person presence and why a vibrant universe appears at all without needing an inexplicable external *avidyā*.',
    classicObjection:
      'Advaitins object that attributing active agency, will, and creative *vimarśa* to Brahman introduces duality, change, and limitation into the Absolute—violating Upaniṣadic descriptions of Brahman as actionless (*niṣkriya*) and unchanging.',
    counterReply:
      'Abhinavagupta counters that sovereign freedom (*svātantrya*) does *not* imply physical mutation or needy deficiency like a finite carpenter; Consciousness remains undivided while freely manifesting variegated *ābhāsas* inside itself like reflections inside a pure sky.',
    seminarDebateMove:
      'Turn the table on an Advaitin: "If Brahman is pure light with zero agency, where did *avidyā* get the power to project an entire cosmos?" Watch how *vimarśa* absorbs cosmic creativity inside Consciousness rather than outsourcing it to an inexplicable shadow.',
    teachingAnalogy:
      'A spotlight shines on a stage passively (prakāśa alone); a living director shines, *knows* they are shining, and freely directs every scene within their own imagination (prakāśa + vimarśa).',
  },
  {
    id: 'arg-carvaka-vyapti-skepticism',
    title: 'Cārvāka’s Epistemic Challenge to Universal Concomitance (Vyāpti)',
    subfield: 'jain-heterodox',
    proponent: 'Cārvāka / Lokāyata School',
    sourceWork: 'Mādhavācārya, Sarvadarśanasaṃgraha, Ch. 1',
    premises: [
      'P1: Valid inference (anumāna) depends entirely on knowing an invariable, unconditional universal relation (vyāpti) between the mark (hetu, e.g., smoke) and the inferred property (sādhya, e.g., fire).',
      'P2: Sense perception (pratyakṣa) can only apprehend finite, present, particular instances—never all past, future, distant, or invisible cases of smoke and fire.',
      'P3: Nor can vyāpti be established by another inference (triggering infinite regress), verbal testimony (which presupposes reliability via inference), or mere comparison.',
      'P4: Furthermore, an unperceived vitiating condition (upādhi)—like wet fuel—might hold universally even though unobserved, rendering any putative universal rule uncertain.',
    ],
    bridgeRule:
      'Any universal generalization claiming exceptionless necessity across unobserved domains cannot be justified by finite perception alone without circularity or regress.',
    conclusion:
      'Therefore, vyāpti—and hence anumāna as an independent pramāṇa for non-perceptible realities—cannot be epistemically justified.',
    steelmanVersion:
      'Even if we observe smoke and fire co-occurring 10,000 times in kitchens, observing past coincidence never rules out a hidden third factor (upādhi) or future divergence across unperceived times and realms.',
    classicObjection:
      'Nyāya (Gaṅgeśa) replies via *sāmānyalakṣaṇa* perception of universals ("smoke-ness" and "fire-ness") stabilized by counterfactual *tarka* ("if smoke could occur without fire, causal regularity would collapse"), while Dharmakīrti invokes structural causation (*tadutpatti*) and conceptual identity (*tādātmya*).',
    counterReply:
      'Cārvākas (and later Jayarāśi) counter that *sāmānyalakṣaṇa* begs the question by assuming unperceived Platonic-style universals, and invoking *tarka* ("to avoid causal breakdown") already presupposes the very causal necessity under skeptical challenge!',
    seminarDebateMove:
      'Point out the uncanny parallel with Hume’s *Enquiry* IV.2—yet show why Cārvāka’s *upādhi* twist ("maybe fire only makes smoke *when wet fuel is present*!") makes their argument even sharper than bare constant-conjunction skepticism!',
    teachingAnalogy:
      'Every swan you’ve spotted in India is white, so you declare "All swans are white"—until a boat lands in Australia, or until you realize "all white swans here" depended on a local genetic upādhi.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-navya-nyaya-avaccheda',
    title: 'Navya-Nyāya Vyāpti & Abhāva Disambiguation Protocol',
    subfield: 'nyaya-vaisesika',
    purpose:
      'A five-step formal audit for parsing Navya-Nyāya relational expressions, diagnosing faulty inferential reasons (hetvābhāsa), and spotting hidden upādhis.',
    steps: [
      {
        phase: '1. Pakṣa-Sādhya-Hetu Extraction',
        operation:
          'Isolate the subject locus (pakṣa), target property to be proved (sādhya), and putative logical mark (hetu) along with the canonical example (dṛṣṭānta).',
        edgeCaseFailure:
          'Confusing the locus with the target property (e.g., arguing "smoke is on the hill" while treating "hill" as sādhya).',
      },
      {
        phase: '2. Fivefold Hetvābhāsa Screening',
        operation:
          'Check whether the hetu strays into counterexamples (savyabhicāra), proves the opposite (viruddha), meets a counter-inference (satpratipakṣa), lacks a real subject/concomitance (asiddha), or contradicts perception (bādhita).',
        edgeCaseFailure:
          'Labeling "fire is cold because it is a substance" merely *savyabhicāra* instead of *bādhita* (overridden by direct tactile perception).',
      },
      {
        phase: '3. Upādhi Stress Test',
        operation:
          'Hunt for an adventitious condition U that pervades the sādhya (every S has U) without pervading the hetu (some H lacks U)—especially when reversing valid cause-to-effect inferences.',
        edgeCaseFailure:
          'Missing the classic "wet fuel" (ārdrendhana) upādhi when attempting to infer smoke from fire.',
      },
      {
        phase: '4. Limitor (Avacchedaka) & Relation Indexing',
        operation:
          'When analyzing absence statements ("there is no X in Y"), specify exact pratiyogin (X), pratiyogitāvacchedaka (X-ness), locus anuyogin (Y), and limiting relation (contact vs. inherence).',
        edgeCaseFailure:
          'Declaring "there is no pot on the floor" false just because the pot sits on the shelf or exists somewhere else, ignoring *contact* (saṃyoga) as the limiting relation.',
      },
      {
        phase: '5. Kevalānvayin & Tarka Check',
        operation:
          'Verify whether the target property is universally present (like "nameable" or "knowable"), requiring Gaṅgeśa’s revised non-deviation formula rather than naive non-locus co-location.',
        edgeCaseFailure:
          'Applying early vyāpti definitions that look for "absence of sādhya" to properties like *abhidheyatva* (nameability), which have no counter-locus!',
      },
    ],
    workedCase: {
      scenario:
        'A student tests two inferences: (A) "The mountain has smoke because it has fire, like a kitchen," and (B) "There is no pot on this table by inherence (samavāya), even though a pot is physically resting on the table."',
      diagnosis:
        'Step 3 catches Inference A via the *upādhi* "contact with wet fuel": wet fuel pervades all smoke (sādhya) yet fails to pervade all fire (hetu, e.g., red-hot iron ball), making A *sopādhika* (vitiated). Step 4 confirms Statement B is *strictly true* in Navya-Nyāya: the pot rests on the table by *conjunction* (*saṃyoga*), NOT *inherence* (*samavāya*)—showing why changing the limiting relation flips truth values!',
    },
    applyInDebateOrTeaching:
      'Whenever an opponent offers a sweeping generalization ("Every intelligent design requires a mortal human body"), run Step 3 to test whether "mortal body" is just an accidental upādhi rather than a genuine pervader.',
  },
  {
    id: 'protocol-vedanta-exegesis-samanvaya',
    title: 'Vedānta Samanvaya & Bheda-Abheda Stratification Protocol',
    subfield: 'vedanta-traditions',
    purpose:
      'A five-stage textual-analytical method for pinpointing which Vedānta school a thesis belongs to by checking Upaniṣadic semantics, causation, avidyā, and liberation.',
    steps: [
      {
        phase: '1. Identify the Causation & World Status Model',
        operation:
          'Determine whether Brahman is non-different material/efficient cause via appearance (Advaita vivarta), real modification of God’s body (Viśiṣṭādvaita), pure uncorrupted manifestation (Vallabha), or strictly efficient ruler over eternal matter (Madhva).',
        edgeCaseFailure:
          'Assuming *only* Advaita accepts *satkāryavāda*—ignoring Rāmānuja’s *Brahmā-pariṇāma* and Vallabha’s *avikṛta-pariṇāma*.',
      },
      {
        phase: '2. Parse "Tat Tvam Asi" Grammar',
        operation:
          'Examine how the passage reads Mahāvākya identity: secondary exclusive-inclusive implication (Advaita bhāgatyāgalakṣaṇā), qualifier-qualified coordination (Rāmānuja samānādhikaraṇya), or metaphorical similarity/dependence (Madhva’s "sa ātmā tat tvam asi" -> *atat tvam asi*!).',
        edgeCaseFailure:
          'Forgetting Madhva’s famous exegetical split reading *ātma* + *atat* ("not that") or dependent likeness rather than ontological identity.',
      },
      {
        phase: '3. Audit the Status & Locus of Avidyā',
        operation:
          'Check whether avidyā is denied as a cosmic principle (Dvaita/Viśiṣṭādvaita/Śuddhādvaita) or placed in the jīva (Bhāmatī) vs. Brahman (Vivaraṇa).',
        edgeCaseFailure:
          'Treating Śaṅkara’s *Adhyāsabhāṣya* as settling the later Bhāmatī-Vivaraṇa dispute over *avidyā’s* exact locus.',
      },
      {
        phase: '4. Locate Internal Difference (Svagata-Bheda)',
        operation:
          'Apply the three-difference test: does Brahman allow *vijātīya* (other species), *sajātīya* (same species), or *svagata* (internal) difference?',
        edgeCaseFailure:
          'Missing that Rāmānuja denies *vijātīya* and *sajātīya* difference yet *affirms* real *svagata-bheda* (souls and matter inside God’s body), whereas Śaṅkara denies all three!',
      },
      {
        phase: '5. Check Jīvanmukti vs. Videhamukti & Gradation',
        operation:
          'Verify whether liberation completes while embodied (Advaita *jīvanmukti*) or strictly post-mortem in Vaikuṇṭha (Viśiṣṭādvaita/Dvaita), and whether liberated souls are equal or graded (*tāratamya*).',
        edgeCaseFailure:
          'Assuming all Vedānta schools endorse *jīvanmukti*—when both Rāmānuja and Madhva reject complete liberation prior to shedding the body of prakṛti.',
      },
    ],
    workedCase: {
      scenario:
        'An essay claims: "Rāmānuja agrees with Śaṅkara that Brahman has zero internal differences, and Vallabha calls the world an illusion created by Māyā just like Śaṅkara."',
      diagnosis:
        'Step 4 catches the Rāmānuja error: Viśiṣṭādvaita explicitly *affirms* internal differentiation (*svagata-bheda*) because cit and acit are real qualifying attributes (*viśeṣaṇas*) inside Brahman’s organic unity. Step 1 & 3 catch the Vallabha error: Śuddhādvaita means "pure non-dualism *unmixed with Māyā*," asserting the world (*jagat*) is real Brahman-manifestation while only egoistic *saṃsāra* is illusory!',
    },
    applyInDebateOrTeaching:
      'Use the 3-Bheda grid (*vijātīya, sajātīya, svagata*) on any whiteboard to separate Advaita (0), Viśiṣṭādvaita (1: svagata only), and Dvaita (all real differences + pañcabheda) in under 60 seconds.',
  },
  {
    id: 'protocol-buddhist-school-classifier',
    title: 'Four-School Buddhist Doctrinal Stratification Protocol',
    subfield: 'buddhist-schools',
    purpose:
      'A five-step diagnostic separating Vaibhāṣika-Sarvāstivāda, Sautrāntika, Yogācāra, and Madhyamaka across ontology, time, perception, and emptiness.',
    steps: [
      {
        phase: '1. Audit Svabhāva & Dharma Ontology',
        operation:
          'Check whether ultimate atomic dharmas retain intrinsic nature (svabhāva in Abhidharma), whether external matter reduces to representational awareness (Yogācāra), or whether *all* dharmas lack svabhāva (Madhyamaka).',
        edgeCaseFailure:
          'Equating early Buddhist/Abhidharma "no-self of persons" (*pudgala-nairātmya*) with Mahāyāna "no-essence of all phenomena" (*dharma-nairātmya*).',
      },
      {
        phase: '2. Test Temporal Persistence',
        operation:
          'Verify whether past, present, and future dharmas exist eternally (Sarvāstivāda) or only momentary present flashes exist (Sautrāntika/Yogācāra).',
        edgeCaseFailure:
          'Assuming all Buddhists are strict presentists—forgetting Sarvāstivāda literally gets its name ("everything exists") from asserting tri-temporal existence!',
      },
      {
        phase: '3. Locate External Objects & Mental Images',
        operation:
          'Distinguish direct external perception (Vaibhāṣika *bāhyārtha-pratyakṣa*), representational inference of external things via mental imprint (Sautrāntika *bāhyārthānumeya*), and denial of external matter (Yogācāra *vijñaptimātra*).',
        edgeCaseFailure:
          'Conflating Sautrāntika representationalism (which *retains* external particulars as inferred causes of mental forms!) with Yogācāra idealism.',
      },
      {
        phase: '4. Classify Epistemic Method & Reflexive Awareness',
        operation:
          'Check whether the thinker accepts Diṅnāga-Dharmakīrti’s two pramāṇas + *svasaṃvedana* (Sautrāntika/Yogācāra/Svātantrika) or dismantles foundational pramāṇas and reflexive self-awareness via *prasaṅga* (Prāsaṅgika).',
        edgeCaseFailure:
          'Attributing *svasaṃvedana* (reflexive self-awareness) to Candrakīrti and Śāntideva, when Prāsaṅgikas vigorously refute it!',
      },
      {
        phase: '5. Verify Emptiness Framing (Trisvabhāva vs. Catuṣkoṭi)',
        operation:
          'Check whether ultimate truth is framed positively as *pariniṣpanna* (dependent awareness emptied of subject-object duality) or via Madhyamaka’s fourfold negation of *svabhāva*.',
        edgeCaseFailure:
          'Reading *pariniṣpanna* as an unchanging Vedāntic eternal Brahman rather than the sheer *emptiness of duality* within momentary *paratantra*.',
      },
    ],
    workedCase: {
      scenario:
        'A textbook claims: "All Indian Buddhists hold that external physical objects don’t exist, that past and future dharmas are unreal, and that consciousness directly illuminates itself via svasaṃvedana."',
      diagnosis:
        'Step 2 & 3 catch three collapses at once: (1) Vaibhāṣika and Sautrāntika *both* affirm external physical objects (direct vs. inferred); (2) Vaibhāṣika-Sarvāstivāda explicitly asserts *past and future dharmas exist*; (3) Prāsaṅgika Madhyamaka (Candrakīrti/Śāntideva) explicitly *rejects* svasaṃvedana!',
    },
    applyInDebateOrTeaching:
      'Use the classical Tibetan four-tenet ladder (*Vaibhāṣika -> Sautrāntika -> Cittamātra -> Madhyamaka*) as an immediate sorting check before answering any Buddhist epistemology prompt.',
  },
  {
    id: 'protocol-jain-syadvada-audit',
    title: 'Jain Nayavāda & Saptabhaṅgī Parameterization Protocol',
    subfield: 'jain-heterodox',
    purpose:
      'A five-step procedure to interpret Jain metaphysical assertions accurately, distinguish valid perspectives from dogmatic fallacies (durnaya), and prevent relativist misreadings.',
    steps: [
      {
        phase: '1. Separate Dravyāstika vs. Paryāyāstika Axis',
        operation:
          'Check whether the statement addresses the enduring substantial core (dravya, e.g., gold) or shifting modal states (paryāya, e.g., necklace vs. ring).',
        edgeCaseFailure:
          'Charging Jainism with saying "the ring is both permanent and impermanent in the *exact same* respect."',
      },
      {
        phase: '2. Pinpoint the Exact Naya Among the Seven',
        operation:
          'Locate the standpoint: *naigama* (broad common-sense), *saṃgraha* (general class), *vyavahāra* (practical division), *ṛjusūtra* (strict present moment), *śabda* (grammatical synonym), *samabhirūḍha* (etymological nuance), or *evambhūta* (strict functional instant).',
        edgeCaseFailure:
          'Mistaking *evambhūta naya* (a priest is a *pūjaka* strictly while performing worship) for the entirety of Jain ontology.',
      },
      {
        phase: '3. Supply the Four Syāt Parameters',
        operation:
          'Evaluate truth relative to *sva-dravya* (own substance), *sva-kṣetra* (own place), *sva-kāla* (own time), and *sva-bhāva* (own mode), contrasted with *para-* parameters.',
        edgeCaseFailure:
          'Translating *syāt* as subjective skepticism ("maybe") rather than determinate conditional qualification ("from this specific vantage point").',
      },
      {
        phase: '4. Audit the Seven Predications (Saptabhaṅgī)',
        operation:
          'Map whether assertion is sequential (*kramārpaṇa*: is and is-not across aspects = bhaṅga 3) or simultaneous (*sahārpaṇa*: inexpressible *avaktavya* = bhaṅga 4) and combine consistently across bhaṅgas 5–7.',
        edgeCaseFailure:
          'Confusing bhaṅga 3 (*ubhaya*, sequential "is and is-not") with bhaṅga 4 (*avaktavya*, simultaneous synthesis transcending single verbal utterance).',
      },
      {
        phase: '5. Check Niścaya vs. Vyavahāra (Kundakunda Filter)',
        operation:
          'In spiritual/soteriological texts, check whether the author speaks conventionally of karma-bound behavior (*vyavahāra*) or ultimately of the pure knowing jīva (*niścaya*).',
        edgeCaseFailure:
          'Assuming Kundakunda denies ethical vows just because *niścaya-naya* views the pure soul as untouched by karmic pudgala.',
      },
    ],
    workedCase: {
      scenario:
        'A critic objects: "Jain saptabhaṅgī violates the Law of Non-Contradiction by claiming a clay jar both exists and does not exist simultaneously, which proves Jainism is irrational relativism."',
      diagnosis:
        'Steps 3 & 4 dismantle the objection cleanly: bhaṅga 1 affirms the jar *exists* as clay-substance (*sva-dravya*), while bhaṅga 2 affirms it *does not exist* as cloth-substance (*para-dravya*); bhaṅga 3 pairs both *sequentially*, and bhaṅga 4 notes that *simultaneous* linguistic expression of both distinct aspects exceeds single-term grammar (*avaktavya*). Far from irrational relativism, every predication is objectively falsifiable once parameters are fixed.',
    },
    applyInDebateOrTeaching:
      'Have a listener answer: "Are you older than your sister yet younger than your brother?" Both "older" and "younger" are objectively true once parameterized—instant intuition for *syādvāda*!',
  },
  {
    id: 'protocol-khyati-error-diagnosis',
    title: 'Fivefold Khyātivāda & Self-Luminosity Diagnostic Protocol',
    subfield: 'mimamsa-language',
    purpose:
      'A five-step analytical key for classifying every classical Indian theory of illusion ("rope-snake" / "shell-silver") and cognitive self-awareness.',
    steps: [
      {
        phase: '1. Locate the Ontological Status of the Apparent Object ("Silver")',
        operation:
          'Ask what the illusory silver *is* during misperception: real silver sitting elsewhere (Nyāya), real memory-silver confused with real shell-thisness (Prābhākara), inner mental form projected out (Yogācāra), utterly unreal (Madhyamaka), or temporary *anirvacanīya* production (Advaita).',
        edgeCaseFailure:
          'Equating Nyāya’s *anyathākhyāti* (misplaced real elsewhere) with Advaita’s *anirvacanīyakhyāti* (temporary local indeterminable object).',
      },
      {
        phase: '2. Test Whether Error Is Positive Misjudgment or Negative Non-Discrimination',
        operation:
          'Check if the school allows a genuinely false positive judgment (*anyathākhyāti* / *viparītakhyāti*) or reduces error purely to *failing to notice* the gap between perception and memory (*akhyāti*).',
        edgeCaseFailure:
          'Forgetting Prabhākara’s radical thesis that *no cognition itself ever errs*—error is strictly practical omission of distinction!',
      },
      {
        phase: '3. Audit the Mechanism of Remote Presentation',
        operation:
          'Verify how absent silver enters perceptual judgment: Nyāya invokes memory-mediated extraordinary contact (*jñānalakṣaṇa pratyāsatti*), whereas Advaita rejects remote contact and invokes local projection by *avidyā/māyā*.',
        edgeCaseFailure:
          'Missing why Advaita asks Nyāya: "How can silver sitting in a distant shop cause you to *reach out* right here in front of the oyster shell?"',
      },
      {
        phase: '4. Cross-Check the Theory of Cognitive Self-Awareness',
        operation:
          'Match the school’s error model with how it explains "I know that I see X": *tripuṭī* self-luminosity (Prābhākara), inferred *jñātatā* (Kumārila), retrospective *anuvyavasāya* (Nyāya), *svasaṃvedana* (Dharmakīrti), or *Sākṣin* witnessing *vṛtti* (Advaita).',
        edgeCaseFailure:
          'Confusing Kumārila’s *jñātatā* (inferred from an altered property in the *object*) with Nyāya’s *anuvyavasāya* (second-order mental perception of the prior *cognition*).',
      },
      {
        phase: '5. Verify the Sublating Cognition (Bādhaka-Jñāna)',
        operation:
          'Inspect what happens when correction occurs ("this is shell, not silver"): does it dissolve a temporary *prātibhāsika* object (Advaita), cancel misattribution (Nyāya), or supply the missing discriminative boundary (Prābhākara)?',
        edgeCaseFailure:
          'Conflating *satkhyāti* (Rāmānuja’s unique view that *all* cognition grasps real constituents, e.g., tiny silver particles mixed in shell via pañcīkaraṇa!) with Prabhākara’s *akhyāti*.',
      },
    ],
    workedCase: {
      scenario:
        'A comparative paper writes: "Prabhākara and Śaṅkara share the exact same theory of illusion because both uphold svataḥ-prāmāṇya, while Rāmānuja agrees with Nyāya that illusory silver is completely unreal right there on the beach."',
      diagnosis:
        'Steps 1, 2, & 5 reveal double errors: (1) Despite sharing *svataḥ-prāmāṇya*, Prabhākara explains shell-silver as *akhyāti* (two true acts—perception + memory—without noticing their gap), whereas Śaṅkara posits a newly produced *anirvacanīya* appearance neither sat nor asat; (2) Rāmānuja uniquely defends *satkhyāti* (*yathārthakhyāti*), arguing real silver-elements exist everywhere via fivefold elemental mixing (*pañcīkaraṇa*), and error is purely pragmatic insufficiency rather than apprehending an absent thing!',
    },
    applyInDebateOrTeaching:
      'Always ask the Rāmānuja *satkhyāti* question last: "Wait—what if even optical illusions are grasping a tiny real feature right in front of you?" That opens the entire *khyātivāda* spectrum cleanly.',
  },
];

export const addedWisdom: string[] = [
  'Nyāya’s sixteen padārthas form a courtroom epistemology and logic manual; Vaiśeṣika’s seven padārthas map the furniture of external reality.',
  'Vaiśeṣika magnitude arises from *plurality* at the triad (tryaṇuka), and fire transforms clay down to individual atoms (pīlupāka) rather than whole-baking (Nyāya piṭharapāka).',
  'Navya-Nyāya prevents vague paradox by indexing every absence with counterpositive (pratiyogin), locus (anuyogin), limitor (avacchedaka), and limiting relation.',
  'An upādhi ("wet fuel" in "fire -> smoke") destroys an inference by pervading what you want to prove (sādhya) while failing to pervade your reason (hetu).',
  'Udayana’s Īśvara is a bodiless cosmic organizer of eternal atoms and karma—never a creator ex nihilo.',
  'In Sāṃkhya, intellect (buddhi), ego (ahaṃkāra), and mind (manas) belong to material Prakṛti; Puruṣa is silent, plural, non-acting awareness.',
  'Patañjali’s Īśvara (Yoga Sūtra 1.24) is an eternally unbound guru-Puruṣa, not an active world-creator or distributor of karma.',
  'Pūrva Mīmāṃsā defends authorless Vedas (apauruṣeyatva) specifically to protect Vedic commands from both human error and anthropomorphic divine whim.',
  'Mīmāṃsā’s *svataḥ-prāmāṇya* treats cognitions as valid by default and explains falsity extrinsically; Nyāya’s *parataḥ-prāmāṇya* demands external verification for both.',
  'Prabhākara links words inside action-sentences (*anvitābhidhāna*), self-luminosity (*tripuṭī*), and non-discrimination (*akhyāti*); Kumārila champions word-atoms (*abhihitānvaya*), inferred knownness (*jñātatā*), and *viparītakhyāti*.',
  'Bhartṛhari’s *sphoṭa* insists a unified sentence flash (*pratibhā*) precedes and grounds sequential sound—making all cognition implicitly language-infused.',
  'Advaita’s *mithyā* means sublatable dependent appearance (between *sat* and *asat*), never sheer non-existence like a sky-flower.',
  'Post-Śaṅkara Advaitins split on avidyā’s locus: Bhāmatī places it in pot-limited *jīvas* (*avacchedavāda*), Vivaraṇa in *Brahman* (*pratibimbavāda*).',
  'Rāmānuja’s *Saptavidha-anupapatti* presses the circularity of avidyā’s locus and replaces māyā with organic *śarīra-śarīrī* dependence (*apṛthak-siddhi*).',
  'Madhva’s *viśeṣa* distinguishes attributes within indivisible God without multiplying parts, while *Sākṣī* anchors infallible direct awareness.',
  'Madhusūdana answers Vyāsatīrtha’s *Nyāyāmṛta* by showing that negating an empirical illusion’s falsity returns cleanly to the unsublatable substratum Brahman.',
  'Sarvāstivāda holds past, present, and future dharmas exist (*svabhāva* vs. *kāritra*); Sautrāntika restricts reality to momentary present flashes carrying *bīja* seeds.',
  'Svātantrika allows autonomous conventional syllogisms (Bhāviveka); Prāsaṅgika restricts debate to internal *prasaṅga* reductio using only the opponent’s premises (Candrakīrti).',
  'Dharmakīrti tightens concomitance to three strict marks (*svabhāva, kārya, anupalabdhi*) and proves mind-only from invariant co-apprehension (*sahopalambhaniyama*).',
  'Jain *saptabhaṅgī* pairs conditional truth parameters (*sva/para dravya-kṣetra-kāla-bhāva*) with *avaktavya*—achieving non-dogmatic realism rather than skepticism; Jayarāśi and Abhinavagupta mark India’s skeptic and dynamic-non-dualist poles.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'teach-navya-nyaya-upadhi',
    topic: 'Navya-Nyāya Formalism: Upādhi, Avacchedaka & Absence Logic',
    subfield: 'nyaya-vaisesika',
    noviceExplanation:
      'Think of Navya-Nyāya as precision engineering for human reasoning. Everyday speech says "there’s no elephant here" or "smoke proves fire," which hides traps. Reverse it—"wherever there’s fire, there’s smoke"—and you fail on a glowing iron bar! Navya-Nyāya pins down exactly *how* something is absent (by physical contact vs. inherence) and screens every inference for hidden conditions (upādhis) like wet fuel.',
    expertDefense:
      'Gaṅgeśa’s *Tattvacintāmaṇi* elevates logic beyond Aristotelian term-inclusion into an intensional relational calculus. By separating the counterpositive (*pratiyogin*), its defining property-limitor (*avacchedaka*), and its limiting relation (*sambandha*), Navya-Nyāya solves problems posed by universally present properties (*kevalānvayin*) and defeats Śrīharṣa’s skeptical *vitaṇḍā* without assuming Platonic abstracta.',
    socraticSequence: [
      'If someone argues "Everything on fire produces smoke, just like our campfire," what counterexample breaks that rule immediately?',
      'Since red-hot iron has fire without smoke, what hidden third ingredient accompanies *all* smoky fires yet fails to accompany *all* fires?',
      'And if a mug sits on your desk right now, is the statement "There is no mug on this desk *by inherence* (samavāya)" true or false?',
    ],
    memorableAnalogy:
      'Limitors (*avacchedaka*) work like GPS coordinates plus altitude plus time: saying "Meet at Main Street" is fuzzy, whereas pinning street, floor, and time zone prevents every ambiguity.',
    commonAudienceTrap:
      'Believing Nyāya absence (*abhāva*) is mystical "nothingness" or assuming "wherever fire, smoke" works symmetrically with "wherever smoke, fire."',
  },
  {
    id: 'teach-samkhya-purusa-prakrti',
    topic: 'Sāṃkhya-Yoga Dualism: Why Mind Belongs to Matter (Prakṛti)',
    subfield: 'samkhya-yoga',
    noviceExplanation:
      'In Western philosophy, Descartes puts thoughts and feelings inside an immaterial soul and puts rocks in matter. Sāṃkhya draws the line in a totally surprising place: your intellect, ego, thoughts, and emotions are ALL made of subtle dynamic nature (*Prakṛti*)! Your true Self (*Puruṣa*) is purely the silent, unchanging Witness watching the movie—mistakenly identifying with the movie screen until Yoga calms the ripples.',
    expertDefense:
      'By assigning *buddhi*, *ahaṃkāra*, and *manas* to the triguṇa evolution of Prakṛti (SK 22–24), Sāṃkhya avoids Descartes’s causal interaction problem: mental states causally interact with bodily states seamlessly because *both* are physical-subtle *guṇa* modifications! Meanwhile, Puruṣa’s plurality (SK 18) and non-agency preserve witness-intentionality without attributing physical mutation to pure consciousness.',
    socraticSequence: [
      'When your mood shifts from sluggish (tamas) to restless (rajas) to calm clarity (sattva), does your *awareness* itself change, or is it watching changing mental weather?',
      'If thoughts and emotions undergo cause-and-effect modification just like digestion, why must Sāṃkhya place *buddhi* and *ego* inside Prakṛti rather than inside Puruṣa?',
      'And if Puruṣa never acts or transforms, why does Sāṃkhya Kārikā 62 conclude that Puruṣa was never genuinely bound in the first place?',
    ],
    memorableAnalogy:
      'A clear glass crystal sitting beside a bright red rose turns crimson in appearance while remaining chemically clear; stilling the turbulent mind simply removes the false dye.',
    commonAudienceTrap:
      'Conflating Sāṃkhya’s *Puruṣa* with Descartes’s thinking ego (*ahaṃkāra*/*buddhi*), or assuming Patañjali’s *Īśvara* created the universe.',
  },
  {
    id: 'teach-mimamsa-svatah-pramanya',
    topic: 'Mīmāṃsā’s Svataḥ-Prāmāṇya & Language Semantics',
    subfield: 'mimamsa-language',
    noviceExplanation:
      'How do you know you aren’t dreaming right now? If you say "I’ll check with a second test," a skeptic asks "How do you trust *that* test?"—forcing an endless regress! Mīmāṃsā solves this like a good legal system: every cognition is *innocent until proven guilty* (*svataḥ-prāmāṇya*). We trust perception by default until a defect (like poor lighting) or contradiction exposes an error.',
    expertDefense:
      'Kumārila Bhaṭṭa and Prabhākara demonstrate in *Ślokavārttika* and *Bṛhatī* that epistemic justification cannot wait upon extrinsic verification (*parataḥ-prāmāṇya*) without falling into *anavasthā* (infinite regress). Truth arises intrinsically from the normal cognitive apparatus (*utpattau*) and presents itself as reliable (*jñaptau*), while error requires extrinsic causal defects (*doṣa*) or sublating defeaters (*bādhaka*).',
    socraticSequence: [
      'Suppose Nyāya is right that you only know your perception of water is true *after* drinking it quenches your thirst—how do you verify that your *feeling of quenched thirst* isn’t an illusion too?',
      'If requiring external checks on every check creates infinite regress, what happens if we flip the default presumption to *innocent until refuted*?',
      'Does trusting cognition by default force us into dogmatism, or do causal defects and empirical contradictions still catch illusions cleanly?',
    ],
    memorableAnalogy:
      'A courtroom presumption of innocence: you don’t need a court trial to prove every passerby innocent before walking down the street—you only investigate when counter-evidence triggers doubt.',
    commonAudienceTrap:
      'Confusing Mīmāṃsā’s *svataḥ-prāmāṇya* (default presumptive reliability) with naive infallibility (claiming humans never make mistakes).',
  },
  {
    id: 'teach-vedanta-mithyatva-satta',
    topic: 'Advaita Mithyātva vs. Rāmānuja & Madhva Realism',
    subfield: 'vedanta-traditions',
    noviceExplanation:
      'When Advaita Vedānta calls the world *mithyā*, people often hear "tables and morality don’t exist!" Actually, Śaṅkara has three buckets: sheer impossibilities like a square circle (*asat*), dream or mirage errors (*prātibhāsika*), everyday empirical science and ethics (*vyāvahārika*), and unsublatable ultimate reality (*pāramārthika*). *Mithyā* means dependent and sublatable—like a convincing movie on a screen—not sheer zero.',
    expertDefense:
      'Across *Brahmasūtrabhāṣya* 2.1.14 and Madhusūdana’s *Advaitasiddhi*, *mithyātva* is rigorously defined as neither absolute *sat* (unsublatable across all three times) nor *asat* (incapable of practical appearance), anchored via *bhāgatyāgalakṣaṇā* on "Tat tvam asi." Rāmānuja’s *Saptavidha-anupapatti* and Madhva’s *Nyāyāmṛta* counter by insisting that relational dependence does not diminish ontological reality.',
    socraticSequence: [
      'In a dream, if a tiger chases you, can dream-water calm your dream-thirst, even though both vanish when you wake up?',
      'So how does Advaita distinguish the dream-tiger (*prātibhāsika*) from a waking Bengal tiger (*vyāvahārika*), and both from pure non-dual consciousness (*pāramārthika*)?',
      'Now play Rāmānuja: if pure Brahman never makes mistakes and souls only exist *after* cosmic ignorance, *who* got ignorant first?',
    ],
    memorableAnalogy:
      'Gold jewelry vs. gold metal (Chāndogya 6.1): a necklace is real enough to wear and sell, yet its "necklace-ness" exists wholly dependently on the gold—never as a second independent substance.',
    commonAudienceTrap:
      'Equating *mithyā* with *asat* (non-existence) or assuming Rāmānuja and Madhva agree with Advaita on *nirguṇa* identity and *jīvanmukti*.',
  },
  {
    id: 'teach-nagarjuna-sunyata-catuṣkoti',
    topic: 'Nāgārjuna’s Emptiness, Dependent Origination & Two Truths',
    subfield: 'buddhist-schools',
    noviceExplanation:
      'Hearing "all things are empty" sounds bleak—as if nothing exists! Nāgārjuna means the exact *opposite*: "empty" means empty of *standalone, frozen self-existence* (*svabhāva*). If a seed had a frozen, self-sufficient essence, it could *never* change into a sprout! Precisely *because* things are empty of fixed independent essences, causes, sprouts, friendships, and compassion work dynamically.',
    expertDefense:
      'In *Mūlamadhyamakakārikā* 24.18–19 and *Vigrahavyāvartanī* 29, Nāgārjuna establishes the strict equivalence of *śūnyatā* and *pratītyasamutpāda*: independent *svabhāva* makes causal dependence logically contradictory across all four horns of the *catuṣkoṭi* (MMK 1.1). Candrakīrti’s *Prāsaṅgika* reading shows that conventional truth (*saṃvṛti*) needs no realist foundation (*svatantrānumāna*), dismantling essentialism via internal *prasaṅga* alone.',
    socraticSequence: [
      'If a seed possessed an utterly independent, unchanging "seed-essence" (*svabhāva*), could sun, water, and soil ever alter it into an oak tree?',
      'Wait—if things only exist in dependence on causes and parts, does calling them "empty of self-essence" destroy everyday tables and chairs, or *explain* how they arise?',
      'And if someone accuses Nāgārjuna of contradicting himself ("Is emptiness itself empty?"), how does *Vigrahavyāvartanī* turn that boomerang back on the realist?',
    ],
    memorableAnalogy:
      'Value in currency: a dollar bill has zero intrinsic essence as mere paper-fiber, yet precisely *because* it lacks isolated physical essence, it exchanges flexibly across an entire economy!',
    commonAudienceTrap:
      'Reading *śūnyatā* as nihilistic annihilation (*ucchedavāda*) or assuming Candrakīrti and Bhāviveka agree on using autonomous formal syllogisms.',
  },
  {
    id: 'teach-jain-anekanta-carvaka',
    topic: 'Jain Saptabhaṅgī Logic vs. Cārvāka Skepticism',
    subfield: 'jain-heterodox',
    noviceExplanation:
      'Most debates assume two sides can’t both be right: either the universe is permanent or it’s always changing. Jainism asks: "From *which angle*?" As gold atoms, your gold ring has endured for centuries; as a new ring melted yesterday, it’s brand new! Prefixing *syāt* ("in a specific respect") replaces dogmatic shouting wars with seven precise truth-lenses—turning logical humility into non-violence (*ahiṃsā*).',
    expertDefense:
      'Unlike Protagorean relativism or Jayarāśi’s total *tattvopaplava* skepticism, Jain *anekāntavāda* and *saptabhaṅgī* (Umāsvāti, Samantabhadra, Malliṣeṇa) model reality as an objective multi-faceted structure (*utpāda-vyaya-dhrauvya*). By indexing every proposition explicitly to *sva/para* substance, place, time, and mode, sevenfold predication captures sequential combination (*asti-nāsti*) and simultaneous irreducibility (*avaktavya*) without contradiction.',
    socraticSequence: [
      'Think of a clay mug reshaped from wet clay yesterday: is it permanent or newly produced?',
      'Why does adding "relative to its clay-matter vs. relative to its mug-shape" eliminate the contradiction instead of collapsing into "anything goes"?',
      'And why does Jainism treat *ekāntavāda* (forcing one perspective as the whole truth) as intellectual violence against *ahiṃsā*?',
    ],
    memorableAnalogy:
      'Six blindfolded observers touching an elephant (ear, trunk, leg, tail): each describes a real facet accurately—the *only* error is adding "and nothing else!"',
    commonAudienceTrap:
      'Translating *syāt* as uncertain guesswork ("maybe") or confusing Jain *dharma/adharma* cosmic motion-substances with moral virtue and vice.',
  },
  {
    id: 'teach-kashmir-prakasa-vimarsa',
    topic: 'Kashmir Śaivism: Why Vimarśa Upgrades Static Advaita',
    subfield: 'kashmir-shaivism',
    noviceExplanation:
      'Advaita Vedānta often treats the colorful world like a snake mistaken for a rope—something caused by cosmic ignorance (*māyā*) that you transcend. Kashmir Śaivism offers a vibrant alternative: what if ultimate Consciousness isn’t a passive blank movie screen, but an active filmmaker? Supreme Śiva-consciousness shines (*prakāśa*) *and* playfully knows and expresses itself (*vimarśa*)—so art, beauty, and the world are real expressions of freedom, not errors!',
    expertDefense:
      'Utpaladeva’s *Īśvarapratyabhijñākārikā* (1.5.11–14) and Abhinavagupta’s *Vimarśinī* refute both Buddhist momentariness (which cannot explain cross-temporal synthesis) and Advaita’s inert *nirguṇa* witness (which renders consciousness indistinguishable from a *jaḍa* crystal and outsources world-projection to inexplicable *avidyā*). Through *svātantryavāda* and 36-tattva *ābhāsavāda*, dynamic *vimarśa* grounds aesthetics (*rasāsvāda*) and recognition (*pratyabhijñā*).',
    socraticSequence: [
      'A polished mirror reflects a mountain accurately, yet doesn’t *know* it is shining or create anything new—what separates living consciousness from a cold crystal mirror?',
      'If Advaita holds Brahman is pure motionless light with zero activity, where does *avidyā* get the power to build galaxies?',
      'Once we treat cosmos as free creative expression (*ābhāsa*) rather than ignorance (*vivarta*), how does that change how we value poetry, music, and sensory experience?',
    ],
    memorableAnalogy:
      'A crystal reflects light passively (*prakāśa*); an artist’s living imagination shines *and* consciously paints worlds inside its own awareness (*prakāśa + vimarśa*).',
    commonAudienceTrap:
      'Conflating non-dual *Kashmir Śaivism* (Trika/Pratyabhijñā) with pluralist-dualist southern *Śaiva Siddhānta*, or thinking *ābhāsa* means illusion.',
  },
];
