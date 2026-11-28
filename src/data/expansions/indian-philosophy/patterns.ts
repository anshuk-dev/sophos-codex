import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Regress-Blocking via Self-Luminosity vs. Second-Order Awareness',
    subfield: 'mimamsa-language',
    mechanics:
      'Whenever an Indian school tries to avoid an infinite regress of "knowing that I know that I know...", it splits into either self-reflexive immediacy (Advaita Sākṣin, Prabhākara tripuṭī, Dharmakīrti svasaṃvedana) or stopping at pragmatic exhaustion / object-knownness (Nyāya anuvyavasāya, Kumārila jñātatā).',
    canonicalExamples: [
      'Prabhākara’s lamp metaphor (tripuṭī illuminates self, object, and subject simultaneously)',
      'Dharmakīrti’s svasaṃvedana (non-conceptual reflexive self-awareness of every mental state)',
      'Kumārila’s jñātatā (inferring cognition only from altered "knownness" in the object)',
      'Śāntideva’s anti-svasaṃvedana counter ("a sword blade cannot cut itself")',
    ],
    recognitionCue:
      'Notice the opponent raising anavasthā (infinite regress) against second-order meta-cognition.',
    teachingHook:
      'Ask students: "Do you need a flashlight to see another flashlight, or does a lit lamp reveal itself while lighting the room?"',
    linkedConceptIds: [
      'prabhakara-triputi-akhyati',
      'dharmakirti-trairupya-svasamvedana',
      'svatah-paratah-pramanya-debate',
    ],
  },
  {
    name: 'Epistemic Default Shift: Innocent Until Disproved vs. Guilty Until Proven',
    subfield: 'mimamsa-language',
    mechanics:
      'Schools divide cleanly over whether normal cognition enjoys default warrant (svataḥ-prāmāṇya) needing external evidence only for falsification (Mīmāṃsā, Advaita, Madhva), or requires external corroboration (parataḥ-prāmāṇya) to earn truth-status (Nyāya, Buddhism).',
    canonicalExamples: [
      'Kumārila’s Ślokavārttika Codanā 47–53 (regress argument against Nyāya verification)',
      'Gaṅgeśa’s Tattvacintāmaṇi Prāmāṇyavāda (abhyāsadaśā familiarity exception)',
      'Madhva’s Sākṣī self-certifying perceptual bedrock',
    ],
    recognitionCue:
      'Look for the words *svataḥ* vs. *parataḥ*, *utpattau* vs. *jñaptau*, and *saṃvādi-pravṛtti* (successful practical action).',
    teachingHook:
      'Compare epistemic entitlement to criminal vs. civil burdens of proof: Mīmāṃsā sets the baseline at "valid unless defeated."',
    linkedConceptIds: ['svatah-paratah-pramanya-debate', 'prabhakara-triputi-akhyati'],
  },
  {
    name: 'Anti-Mereological Atom Collapse (Six-Sided Point Dilemma)',
    subfield: 'buddhist-schools',
    mechanics:
      'Anti-realist traditions attack external matter by trapping partless atoms in a spatial dilemma: six surrounding atoms either force six spatial facets onto the central atom (giving it parts) or coincide at one dimensionless point (eliminating bulk).',
    canonicalExamples: [
      'Vasubandhu’s Viṃśatikā 12–14 (ṣaṭkena yugapad yogāt)',
      'Śāntarakṣita’s Madhyamakālaṃkāra ("neither one nor many" hetu)',
      'Nyāya-Vaiśeṣika reply invoking emergent triad magnitude (tryanuka) from plurality',
    ],
    recognitionCue:
      'Spot spatial contact between purportedly indivisible *paramāṇus* generating parts or collapsing extension.',
    teachingHook:
      'Draw one center coin surrounded by six coins: if East-contact differs from West-contact, the coin isn’t a dimensionless point!',
    linkedConceptIds: ['vaisesika-atomism-pilupaka', 'santarakṣita-madhyamakalamkara', 'yogacara-alayavijnana-trisvabhava'],
  },
  {
    name: 'Causal Efficacy as the Criterion of Reality (Arthakriyā Test)',
    subfield: 'buddhist-schools',
    mechanics:
      'Buddhist logicians equate real existence strictly with causal power (*sat = arthakriyākāritva*): anything causally idle or unchanging across instants collapses into fiction, driving both momentariness and anti-substance ontology.',
    canonicalExamples: [
      'Dharmakīrti’s Kṣaṇabhaṅga proof (an unchanging cause cannot wait for auxiliaries)',
      'Vasubandhu’s Ch. 9 critique of Pudgalavāda (neither distinct nor causally efficacious)',
      'Nāgārjuna’s challenge that *śūnya* things succeed causally precisely because they lack frozen *svabhāva*',
    ],
    recognitionCue:
      'Whenever an argument asks "what difference does it make at t2 vs. t1?" to demolish permanence, *arthakriyā* is driving the proof.',
    teachingHook:
      'Think of reality as live voltage rather than dead paint: if something does zero causal work at t1 and waits unchanged until t2, it wasn’t really active at t1!',
    linkedConceptIds: ['dinnaga-dharmakirti-pramana', 'buddhist-abhidharma-time', 'abhidharma-pudgalavada-critique'],
  },
  {
    name: 'Exclusion Semantics Replacing Realist Universals (Apoha vs. Jāti)',
    subfield: 'buddhist-schools',
    mechanics:
      'To explain general language without reifying eternal Platonic-Nyāya universals (*sāmānya/jāti*), Buddhist nominalists treat concepts as negative boundary-drawers (*anyāpoha*) separating targets from everything else.',
    canonicalExamples: [
      'Diṅnāga’s Pramāṇasamuccaya Ch. 5 ("cow" = exclusion of non-cow)',
      'Kumārila’s and Uddyotakara’s circularity rebuttal ("what is a *non-cow* unless you already know *cow*?")',
      'Śāntarakṣita and Ratnakīrti’s positive-negative synthesis (*apohasiddhi*)',
    ],
    recognitionCue:
      'Double negation in linguistics ("not non-X") paired with strict separation between perception (*svalakṣaṇa*) and concepts (*kalpanā*).',
    teachingHook:
      'Contrast carving out a silhouette by cutting away background paper (apoha) versus stamping pre-existing cookie cutters (jāti).',
    linkedConceptIds: ['dinnaga-dharmakirti-pramana', 'prabhakara-kumarila-semantics'],
  },
  {
    name: 'Substratum-vs.-Adjunct Identity Resolution (Lakṣaṇā Hermeneutics)',
    subfield: 'vedanta-traditions',
    mechanics:
      'When sacred identity claims ("Thou art That") clash with empirical inequality (finite human vs. omniscient creator), exegetes either strip incompatible qualifiers (*bhāgatyāgalakṣaṇā*), subordinate attributes inside organic unity (*samānādhikaraṇya*), or re-parse syntax.',
    canonicalExamples: [
      'Advaita’s "This is that Devadatta" (*jahad-ajahal-lakṣaṇā*)',
      'Rāmānuja’s "blue lotus" co-referential qualification (*śarīra-śarīrī*)',
      'Madhva’s *sa ātmā tat tvam asi* re-segmentation (*atat tvam asi*)',
    ],
    recognitionCue:
      'Debates centering on grammatical apposition (*samānādhikaraṇya*) and secondary implication (*lakṣaṇā*).',
    teachingHook:
      'One three-word Sanskrit sentence (*tat tvam asi*) spawns three giant metaphysical empires strictly via different grammatical readings!',
    linkedConceptIds: ['advaita-sattatraya-laksana', 'vedanta-triad', 'madhva-bheda-visesa-taratamya'],
  },
  {
    name: 'Locus Dilemma Against Cosmic Ignorance (Avidyā-Āśraya Trap)',
    subfield: 'vedanta-traditions',
    mechanics:
      'Realist opponents pin non-dualists between two horns regarding ignorance: pure Absolute consciousness cannot hold ignorance without contradiction, while finite souls cannot hold ignorance if ignorance itself generated finite souls.',
    canonicalExamples: [
      'Rāmānuja’s *Āśrayānupapatti* (first of the Seven Objections in Śrībhāṣya 1.1.1)',
      'Bhāmatī’s *jīva*-locus defense invoking beginningless mutual succession (*anādi*)',
      'Vivaraṇa’s *Brahman*-locus defense distinguishing *svarūpa-jñāna* from *vṛtti-jñāna*',
    ],
    recognitionCue:
      'Any argument asking "Who is deluded *before* the delusion creates individuals?"',
    teachingHook:
      'Show students how one single question by Rāmānuja splits post-Śaṅkara Advaita right down the middle into Bhāmatī and Vivaraṇa.',
    linkedConceptIds: ['ramanuja-saptavidha-anupapatti', 'advaita-vivarana-bhamati'],
  },
  {
    name: 'Limitor-Indexed Double Negation (Navya-Nyāya vs. Advaitasiddhi)',
    subfield: 'vedanta-traditions',
    mechanics:
      'Late scholastic polemics convert informal philosophical paradoxes into formal absence equations, testing whether "non-existence of non-existence" restores reality or collapses together into the substratum.',
    canonicalExamples: [
      'Vyāsatīrtha’s five tests of *mithyātva* in *Nyāyāmṛta*',
      'Madhusūdana Sarasvatī’s *Advaitasiddhi* defense via distinct limitors (*avacchedaka-bheda*)',
      'Gaṅgeśa’s *kevalānvayin* revision of *vyāpti* formulas',
    ],
    recognitionCue:
      'Technical disputes hinging on *mithyātva-mithyātva*, *pratiyogitāvacchedaka*, and whether ¬¬P = P across distinct ontological tiers.',
    teachingHook:
      'Ask: "If a dream illusion is exposed as false, does calling the dream-illusion *itself* non-ultimate resurrect the dream monster?"',
    linkedConceptIds: ['madhusudana-vyasatirtha', 'navya-nyaya-formalism'],
  },
  {
    name: 'External Relation Regress vs. Intrinsic Essence-Difference',
    subfield: 'nyaya-vaisesika',
    mechanics:
      'Positing a separate ontological "glue" (like Nyāya *samavāya*) to bind substance and quality invites Bradley-like infinite regress ("what glues the glue to the substance?"), prompting rivals to absorb distinction into self-differentiating potency (*viśeṣa*) or non-duality.',
    canonicalExamples: [
      'Śaṅkara’s infinite-regress critique of *samavāya* in Brahmasūtrabhāṣya 2.2.13',
      'Nyāya’s defense that *samavāya* relates itself via *svarūpa-sambandha* without another glue',
      'Madhva’s *svabhāva-bheda* and *viśeṣa* replacing external inherence',
    ],
    recognitionCue:
      'Arguments questioning what links a relation to its own relata without generating an endless third term.',
    teachingHook:
      'Think of superglue: why doesn’t superglue need a second glue to stick to the wooden table? Nyāya stops at *svarūpa-sambandha*; Advaita dissolves the whole dualism!',
    linkedConceptIds: ['nyaya-avayavin-mereology', 'madhva-bheda-visesa-taratamya', 'sriharsa-khandana'],
  },
  {
    name: 'Vitaṇḍā Dialectic Without Positive Counter-Thesis',
    subfield: 'vedanta-traditions',
    mechanics:
      'Master dialecticians defeat realist systems purely by adopting the opponent’s own definitions and rules to derive internal absurdity—explicitly refusing to offer a rival positive definition.',
    canonicalExamples: [
      'Nāgārjuna’s *Vigrahavyāvartanī* 29 ("I have no thesis/pratijñā")',
      'Candrakīrti’s *Prāsaṅgika* rejection of Bhāviveka’s autonomous syllogisms',
      'Śrīharṣa’s *Khaṇḍanakhaṇḍakhādya* dismantling Nyāya definitions of *pramā*',
      'Jayarāśi’s *Tattvopaplavasiṃha* collapsing all pramāṇas from within',
    ],
    recognitionCue:
      'Debaters declining to state positive metaphysical criteria while shredding every rival definition via dilemma.',
    teachingHook:
      'Compare four great Indian anti-realist "lockpickers": Nāgārjuna, Candrakīrti, Śrīharṣa, and Jayarāśi—same *vitaṇḍā* scalpel, four distinct destinations!',
    linkedConceptIds: ['sriharsa-khandana', 'prasangika-svatantrika', 'jayarasi-tattvopaplavasimha'],
  },
  {
    name: 'Mind-As-Matter Stratification (Inside Prakṛti vs. Outside)',
    subfield: 'samkhya-yoga',
    mechanics:
      'Unlike Cartesian dualism, Sāṃkhya and Yoga classify intellect, ego, memory, and mind as subtle unconscious transformations of *Prakṛti*, reserving pure Witnessing (*Puruṣa*) strictly for non-acting contentless awareness.',
    canonicalExamples: [
      'Sāṃkhya Kārikā 22–24 (Mahat, Ahaṃkāra, Manas evolving from Prakṛti)',
      'Vyāsa’s Yoga Bhāṣya 1.2–4 (citta as subtle guṇa-field illuminated by Puruṣa)',
      'Advaita parallel separating *antaḥkaraṇa* (internal organ) from *Sākṣin*',
    ],
    recognitionCue:
      'Mental faculties like *buddhi* and *manas* described as *jaḍa* (insentient/material) illuminated by a separate Witness.',
    teachingHook:
      'Remind learners: in Sāṃkhya, your brilliant brain-calculator (*buddhi*) is still sophisticated hardware—only the silent Viewer watching the monitor is *Puruṣa*!',
    linkedConceptIds: ['samkhya-25-tattvas', 'samkhya-pratibimba-kaivalya', 'patanjali-klesa-samadhi'],
  },
  {
    name: 'De-Substantializing Continuity via Causal Stream & Seeds',
    subfield: 'buddhist-schools',
    mechanics:
      'To preserve moral karma, memory, and rebirth without an eternal soul (*ātman*), Buddhist traditions replace static substance with dynamic causal sequences carrying dispositional imprints (*bīja / vāsanā*).',
    canonicalExamples: [
      'Milindapañha flame-across-three-watches simile',
      'Sautrāntika *saṃtāna* (mental continuum) with karmic *bījas*',
      'Yogācāra *ālayavijñāna* storing ripening *vāsanās*',
    ],
    recognitionCue:
      'Analogies of flowing rivers, ripening seeds, or candle flames passed across wicks solving personal continuity without identity.',
    teachingHook:
      'Ask: "Does the flame at 3 a.m. equal the flame at 9 p.m.?" Neither identical nor unrelated—pure causal inheritance!',
    linkedConceptIds: ['buddhist-abhidharma-time', 'yogacara-alayavijnana-trisvabhava', 'kasmira-anattavada-dependent-origination'],
  },
  {
    name: 'Parameterization Resolving Apparent Contradiction (Syāt & Naya)',
    subfield: 'jain-heterodox',
    mechanics:
      'Whenever rival schools argue "Being is eternal" (Vedānta) vs. "Being is momentary" (Buddhism), Jainism diagnoses both as one-sided *ekānta* abstractions, reconciling permanence-in-substance with flux-in-modes by indexing assertions.',
    canonicalExamples: [
      'Golden crown melted into earrings (*utpāda-vyaya-dhrauvya*)',
      'Sevenfold *saptabhaṅgī* conditioned by *sva/para dravya-kṣetra-kāla-bhāva*',
      'Kundakunda’s *niścaya* vs. *vyavahāra* standpoints on soul purity',
    ],
    recognitionCue:
      'Statements prefixed with *syāt* ("in a certain respect") or split into *dravyāstika* vs. *paryāyāstika* viewpoints.',
    teachingHook:
      'Use the melted gold bracelet example: permanence and change coexist effortlessly once you separate gold-stuff from bracelet-shape!',
    linkedConceptIds: ['jain-tattvas-dravya-pudgala', 'jain-nayavada-saptabhangi', 'kundakunda-niscaya-vyavahara'],
  },
  {
    name: 'Unseen Moral Ledger Mechanics (Adṛṣṭa, Apūrva & Pudgala)',
    subfield: 'mimamsa-language',
    mechanics:
      'Indian schools rejecting a micromanaging divine scorekeeper (or restricting Īśvara’s role) invent impersonal law-like carriers to bridge transient ethical/ritual deeds with delayed future consequences.',
    canonicalExamples: [
      'Pūrva Mīmāṃsā *apūrva* bridging perished Vedic ritual to future heaven',
      'Nyāya-Vaiśeṣika *adṛṣṭa* inhering in individual *ātmans* (supervised by Īśvara)',
      'Jain *pudgala* karmic micro-particles magnetically bound by passions',
      'Buddhist *cetanā* planting *bījas* in *saṃtāna / ālayavijñāna*',
    ],
    recognitionCue:
      'Technical terms explaining temporal action-at-a-distance between deed at t1 and karmic fruit at t2.',
    teachingHook:
      'Compare four rival "karmic batteries": Mīmāṃsā *apūrva*, Nyāya *adṛṣṭa*, Jain *pudgala*, and Buddhist *bījas*!',
    linkedConceptIds: ['mimamsa-apurva-nityanaimittika', 'jain-tattvas-dravya-pudgala', 'buddhist-abhidharma-time'],
  },
  {
    name: 'Active Creative Consciousness vs. Inert Passive Mirror (Vimarśa Upgrade)',
    subfield: 'kashmir-shaivism',
    mechanics:
      'Post-Śaṅkara non-dual Śaivism criticizes both Advaita and Sāṃkhya for draining consciousness of autonomous self-reflection and creative freedom, re-integrating dynamic *Śakti/Vimarśa* directly into ultimate *Śiva*.',
    canonicalExamples: [
      'Utpaladeva’s contrast between crystal mirror (*prakāśa*) and self-aware consciousness (*vimarśa*)',
      'Abhinavagupta’s 36-tattva *ābhāsavāda* replacing Advaita’s *avidyā-vivarta*',
      'Kṣemarāja’s *Pratyabhijñāhṛdaya* treating *citta* as contracted *Citi*',
    ],
    recognitionCue:
      'Arguments showing pure passive luminosity (*prakāśa* alone) collapses into insentient *jaḍa* materiality without *vimarśa*.',
    teachingHook:
      'Contrast "dreaming freely as an artist" (*svātantrya*) with "being tricked by cosmic amnesia" (*avidyā*)!',
    linkedConceptIds: ['pratyabhijna-prakasa-vimarsa', 'shaiva-abhasavada-36-tattvas', 'kashmir-pratyabhijna-recognition'],
  },
  {
    name: 'Aesthetic Detachment as Metaphysical Proof (Rasa-Camatkāra)',
    subfield: 'kashmir-shaivism',
    mechanics:
      'Sanskrit aesthetics uses universalized poetic emotion (*sādhāraṇīkaraṇa*)—where tragic grief becomes joyful wonder (*camatkāra*)—to demonstrate experimentally that stripping ego-boundaries reveals joyful unobstructed consciousness.',
    canonicalExamples: [
      'Abhinavagupta’s *Abhinavabhāratī* critique of Lollaṭa and Śaṅkuka on *rasāsvāda*',
      'Ānandavardhana’s *dhvani* / *vyañjanā* transcending literal *abhidhā* and *lakṣaṇā*',
      'Kallaṭa’s *spanda* (subtle rhythmic vibration witnessed in emotional intensity)',
    ],
    recognitionCue:
      'Discussion of *sahṛdaya*, *sādhāraṇīkaraṇa*, and why tragic drama produces bliss rather than personal misery.',
    teachingHook:
      'Ask why audiences weep happily during *King Lear*: art temporarily turns off egoistic survival worry, letting pure consciousness taste itself!',
    linkedConceptIds: ['abhinavagupta-rasa-spanda', 'pratyabhijna-prakasa-vimarsa'],
  },
  {
    name: 'Linguistic Holism vs. Atomistic Compositionality',
    subfield: 'mimamsa-language',
    mechanics:
      'Philosophy of language splits over whether sentence meaning builds bottom-up from independent word-atoms (*abhihitānvaya*, Nyāya/Kumārila) or unfolds top-down from whole sentence-gestalts (*sphoṭa*, Bhartṛhari) and action-contexts (*anvitābhidhāna*, Prabhākara).',
    canonicalExamples: [
      'Bhartṛhari’s *Vākyapadīya* argument against sequential vanished phonemes',
      'Prabhākara’s *anvitābhidhāna* ("words signify only in syntactic relation")',
      'Kumārila’s *abhihitānvaya* (word-denotation first, then *ākāṅkṣā-yogyatā-āsatti* synthesis)',
    ],
    recognitionCue:
      'Debates over how "Bring the cow" gets understood as one unified thought despite spoken word-by-word.',
    teachingHook:
      'Compare Lego blocks snapping together (Kumārila) vs. carving whole sentences into fragments only afterward for grammar textbooks (Bhartṛhari).',
    linkedConceptIds: ['bhartrhari-sphota-sabda', 'prabhakara-kumarila-semantics', 'panini-sabda-nirukta-nyaya'],
  },
  {
    name: 'Theistic Non-Absolutism via Body-Soul & Śakti Ontologies',
    subfield: 'vedanta-traditions',
    mechanics:
      'Devotional Vedānta schools preserve *both* Upaniṣadic unity ("all this is Brahman") and real distinction between worshipper and God by modeling the universe as God’s inseparable body (*śarīra*) or real emanated *śaktis*.',
    canonicalExamples: [
      'Rāmānuja’s *apṛthak-siddhi* & *śarīra-śarīrī* organic unity',
      'Bhāskara & Nimbārka’s *Bhedābheda* (ocean/waves, sun/rays)',
      'Jīva Gosvāmin’s three divine *śaktis* (*svarūpa, taṭastha, māyā*)',
      'Vallabha’s *avikṛta-pariṇāma* (pure gold molded without corruption)',
    ],
    recognitionCue:
      'Organic, energetic, or sunbeam analogies preserving worshipful *bhakti* without splitting reality into unrelated islands.',
    teachingHook:
      'Show how *bhakti* philosophers solved a delicate logical puzzle: you can’t love or worship yourself identically (pure Advaita), yet God cannot be excluded from creation!',
    linkedConceptIds: ['bhedabheda-traditions', 'vallabha-suddhadvaita', 'gaudiya-acintya-shaiva-siddhanta', 'ramanuja-saptavidha-anupapatti'],
  },
  {
    name: 'Naturalizing Epistemology Without Prior Scripture (Śramaṇa Inversion)',
    subfield: 'jain-heterodox',
    mechanics:
      'Non-Vedic śramaṇa and materialist traditions invert Vedic hierarchy by demoting inherited ritual status (*varṇa*, Vedic *śabda*) and grounding knowledge either in disciplined empirical observation, radical skepticism, or karmic-psychological self-mastery.',
    canonicalExamples: [
      'Cārvāka *bhūtacaitanyavāda* reducing consciousness to four elements',
      'Purandara’s separation of *laukika* (observable) vs. *alaukika* inference',
      'Jayarāśi’s total dismantling of all *pramāṇa* definitions in *Tattvopaplavasiṃha*',
      'Early Buddhist/Jain critique of hereditary status vs. ethical *kamma/cāritra*',
    ],
    recognitionCue:
      'Rejection of *apauruṣeya* Vedic testimony paired with emergentist, skeptical, or moral-psychological naturalism.',
    teachingHook:
      'Remind students that India’s ancient materialists and skeptics wrote razor-sharp critiques of metaphysics centuries before the European Enlightenment!',
    linkedConceptIds: ['carvaka-bhutacaitanya-purandara', 'jayarasi-tattvopaplavasimha', 'carvaka-nyaya-inference-debate'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ethics',
    targetSuiteTitle: 'Ethics & Metaethics',
    bridgeConcept: 'Niṣkāma Karma, Prabhākara Niyoga & Śramaṇa Ahiṃsā',
    structuralParallel:
      'Bhagavad Gītā’s detached duty (*niṣkāma karma*) and Prabhākara Mīmāṃsā’s rewardless categorical obligation (*kāryatā-jñāna*) parallel Kantian deontology, while Buddhist/Jain karma-ethics anchor intention-centered virtue and radical *ahiṃsā*.',
    keyContrast:
      'Mīmāṃsā grounds duty in authorless Vedic commands (*codanā*), whereas Kant grounds moral law in autonomous practical reason.',
    teachingBridge:
      'Use Prabhākara vs. Kumārila on ritual motive to bring the Kantian "acting from duty vs. acting for inclination" distinction alive across cultures.',
  },
  {
    targetSuiteId: 'axiology',
    targetSuiteTitle: 'Axiology',
    bridgeConcept: 'Puruṣārthas, Apavarga vs. Ānanda & Mokṣa Value Theory',
    structuralParallel:
      'Classical Indian value theory debates whether the supreme good (*niḥśreyasa*) consists in blissful self-realization (Advaita *ānanda*, Jain *ananta-catuṣṭaya*) or total elimination of pain *including* hedonic pleasure (Nyāya *apavarga*).',
    keyContrast:
      'Epicureanism makes *aponia + ataraxia* the summit of pleasure, whereas Nyāya classifies even worldly pleasure as inherently pain-tainted (*duḥkha-miśra*).',
    teachingBridge:
      'Ask ethics students whether "absence of all suffering AND all pleasure" (Nyāya *apavarga*) qualifies as desirable—instant entry into Indian axiology!',
  },
  {
    targetSuiteId: 'western-philosophy',
    targetSuiteTitle: 'Western Philosophy',
    bridgeConcept: 'Parmenides/Zeno vs. Nāgārjuna; Hume vs. Cārvāka; Berkeley vs. Vasubandhu',
    structuralParallel:
      'Cārvāka anticipates Hume on causal induction (*vyāpti*); Vasubandhu and Dharmakīrti anticipate Berkeley on dismantling primary-matter substrata; Śaṅkara and Nāgārjuna invite structural dialogue with Kant, Bradley, and Hegel.',
    keyContrast:
      'Berkeley anchors ideas in a permanent omnipotent Creator God, whereas Vasubandhu dissolves even the subject-mind into momentary, selfless *ālayavijñāna* overturned at awakening.',
    teachingBridge:
      'Never call Vasubandhu "the Indian Berkeley" without immediately noting his rejection of permanent spiritual substance and Creator God!',
  },
  {
    targetSuiteId: 'philosophical-schools',
    targetSuiteTitle: 'Philosophical Schools',
    bridgeConcept: 'Pyrrhonian Epochē vs. Jayarāśi & Prāsaṅgika Vitaṇḍā',
    structuralParallel:
      'Jayarāśi Bhaṭṭa’s *Tattvopaplavasiṃha* and Nāgārjuna’s *Vigrahavyāvartanī* mirror Sextus Empiricus’s Agrippan critique of criteria while preserving everyday practical life (*lokavyavahāra / saṃvṛti*).',
    keyContrast:
      'Pyrrhonian suspension seeks tranquil *ataraxia* amid equipollence, whereas Nāgārjuna’s emptiness aims at dismantling *svabhāva*-clinging for liberating compassion (*karuṇā*).',
    teachingBridge:
      'Pair Sextus Empiricus with Jayarāśi and Candrakīrti as a global trilogy on living smoothly without dogmatic epistemic foundations.',
  },
  {
    targetSuiteId: 'philosophy-of-mind',
    targetSuiteTitle: 'Philosophy of Mind',
    bridgeConcept: 'Sāṃkhya Prakṛti-Mind, Cārvāka Emergence & Yogācāra Intentionality',
    structuralParallel:
      'Sāṃkhya separates mechanical cognitive processing (*buddhi/manas*) from bare phenomenal witnessing (*Puruṣa*), while Cārvāka *bhūtacaitanyavāda* models conscious properties emerging from physical element configurations.',
    keyContrast:
      'Western Cartesian dualism bundles intentional thought and phenomenal awareness inside one immaterial *res cogitans*, whereas Sāṃkhya places thought inside subtle material *Prakṛti*.',
    teachingBridge:
      'Use Sāṃkhya’s *buddhi* vs. *Puruṣa* split to help philosophy-of-mind students separate functional information processing (Easy Problem) from bare witnessing (Hard Problem).',
  },
  {
    targetSuiteId: 'consciousness-studies',
    targetSuiteTitle: 'Consciousness Studies',
    bridgeConcept: 'Sākṣin, Svasaṃvedana & Prakāśa-Vimarśa Luminosity',
    structuralParallel:
      'Indian theories of *svaprakāśa* (Advaita, Prabhākara, Yogācāra *svasaṃvedana*) vs. *paraprakāśa* (Nyāya *anuvyavasāya*) directly anticipate contemporary first-order phenomenal self-awareness vs. Higher-Order Thought (HOT) debates.',
    keyContrast:
      'Advaita *Sākṣin* is an unchanging non-dual witness behind mental states, whereas Dharmakīrti’s *svasaṃvedana* is an intrinsically self-aware momentary flash lacking any enduring self.',
    teachingBridge:
      'Map Nyāya *anuvyavasāya* directly onto Rosenthal’s HOT theory and Dharmakīrti’s *svasaṃvedana* onto Zahavi’s pre-reflective self-awareness.',
  },
  {
    targetSuiteId: 'phenomenology',
    targetSuiteTitle: 'Phenomenology',
    bridgeConcept: 'Sahopalambhaniyama, Māṇḍūkya States & Intentional Correlation',
    structuralParallel:
      'Dharmakīrti’s *sahopalambhaniyama* ("object and awareness are always given together") parallels Husserl’s noesis-noema correlation, while Kashmir Śaivism’s *vimarśa* and Yoga’s *citta-vṛtti* map lived pre-reflective intentionality.',
    keyContrast:
      'Husserl brackets natural existence claims (*epoché*) to study constitutive structures neutrally, whereas Yogācāra uses co-apprehension specifically to deny mind-independent physical matter.',
    teachingBridge:
      'Use Husserl’s noesis-noema structure alongside Dharmakīrti’s *sākāra* analysis of blue-and-awareness-of-blue.',
  },
  {
    targetSuiteId: 'political-philosophy',
    targetSuiteTitle: 'Political Philosophy',
    bridgeConcept: 'Lokasaṃgraha, Rājadharma & Śramaṇa Anti-Caste Egalitarianism',
    structuralParallel:
      'Bhagavad Gītā’s *lokasaṃgraha* (upholding social cohesion without egoistic greed), Buddhist/Jain egalitarian critiques of birth-based *varṇa*, and Jain *ahiṃsā* / *anekānta* pluralism ground rich Indian political and civic ethics.',
    keyContrast:
      'Classical Dharmaśāstra/Arthaśāstra balances hierarchical *svadharma* and pragmatic statecraft, whereas Buddhist/Jain/Cārvāka movements contest hereditary sacral hierarchy.',
    teachingBridge:
      'Connect *anekāntavāda* directly to deliberative civic toleration: recognizing partial perspectives curbs ideological dogmatism.',
  },
  {
    targetSuiteId: 'recent-philosophy',
    targetSuiteTitle: 'Recent Philosophy',
    bridgeConcept: 'Bhartṛhari/Prabhākara Context Principle, Apoha & Parfitian Reductionism',
    structuralParallel:
      'Vasubandhu’s *Abhidharmakośa* Ch. 9 chariot reduction of persons parallels Derek Parfit’s Reductionism; Prabhākara’s *anvitābhidhāna* and Bhartṛhari’s *sphoṭa* anticipate Frege’s Context Principle and Quinean semantic holism.',
    keyContrast:
      'Parfit stops at naturalistic brain-body psychological continuity, whereas Vasubandhu ties causal *saṃtāna* reduction directly to eliminating clinging (*upādāna*) and realizing *nirvāṇa*.',
    teachingBridge:
      'Pair Nāgasena’s chariot + Vasubandhu Ch. 9 with Parfit’s *Reasons and Persons* Part III in any contemporary personal-identity seminar.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-nyaya-vaisesika-padartha-swap',
    trapName: 'Conflating Nyāya’s 16 Padārthas with Vaiśeṣika’s 7 Padārthas',
    subfield: 'nyaya-vaisesika',
    severity: 'Classic',
    confusedPair:
      'Nyāya’s 16 epistemic/dialectical topics (pramāṇa, vāda, hetvābhāsa...) vs. Vaiśeṣika’s 7 ontological categories (dravya, guṇa, karma...)',
    whySmartLearnersFallForIt:
      'Both schools use the identical Sanskrit word *padārtha* and later merge into the syncretic Nyāya-Vaiśeṣika tradition.',
    exactDistinction:
      'Vaiśeṣika *padārthas* classify what *exists in external reality* (6 positive + abhāva); Nyāya Sūtra 1.1.1 *padārthas* classify *methods and pitfalls of rational inquiry and debate* (16 topics from pramāṇa to nigrahasthāna).',
    primarySourceDisproof: 'Gautama, Nyāya Sūtra 1.1.1 vs. Kaṇāda, Vaiśeṣika Sūtra 1.1.4.',
    quickDiagnosticTest:
      'Ask: Does the list contain *vāda, jalpa, vitaṇḍā, chala*? If yes, it’s Nyāya’s 16 debate topics, NOT Vaiśeṣika ontology.',
    argueToExposeIt:
      'Point out that *padārtha* literally means "meaning of a word / topic of discourse"—early Nyāya indexed topics of *logic*, while Vaiśeṣika indexed categories of *being*.',
  },
  {
    id: 'dist-nyaya-isvara-ex-nihilo',
    trapName: 'Turning Nyāya’s Īśvara into an Ex Nihilo Creator',
    subfield: 'nyaya-vaisesika',
    severity: 'Subtle',
    confusedPair:
      'Nyāya’s cosmic organizer of eternal atoms (nimitta-kāraṇa) vs. Abrahamic creation out of nothing',
    whySmartLearnersFallForIt:
      'Udayana’s *Nyāyakusumāñjali* presents classic cosmological and teleological arguments for God (*Īśvara*) resembling Western natural theology.',
    exactDistinction:
      'In Nyāya-Vaiśeṣika, atoms (*paramāṇus*), space, time, ether, souls (*ātmans*), and unseen karmic merit (*adṛṣṭa*) are all *co-eternal* with Īśvara; Īśvara is strictly the *efficient* organizer (*nimitta*), never the *material* source nor creator *ex nihilo*.',
    primarySourceDisproof: 'Udayana, Nyāyakusumāñjali 5.1; Vaiśeṣika/Nyāya Bhāṣya 4.1.21.',
    quickDiagnosticTest:
      'Check if the claim says Īśvara *created atoms or souls from nothing*—if so, it immediately violates Nyāya pluralism.',
    argueToExposeIt:
      'Contrast Udayana’s Īśvara (a potter shaping eternal clay-atoms) with Śaṅkara’s Brahman (*abhinna-nimittopādāna*, both clay and potter).',
  },
  {
    id: 'dist-yoga-isvara-creator',
    trapName: 'Confusing Patañjali’s Īśvara with Nyāya’s Cosmic Creator',
    subfield: 'samkhya-yoga',
    severity: 'Lethal',
    confusedPair:
      'Yoga Sūtra’s untouched Guru-Puruṣa (Īśvara) vs. creator/legislator Īśvara of Nyāya or Vedānta',
    whySmartLearnersFallForIt:
      'Textbooks loosely call Yoga "Seśvara Sāṃkhya" (theistic Sāṃkhya), leading students to assume Patañjali added a Creator God to Sāṃkhya.',
    exactDistinction:
      'In Yoga Sūtra 1.24–26, Īśvara is simply a *distinct special Puruṣa* (*puruṣa-viśeṣa*) untouched by afflictions, karma, and ripening—serving as primordial teacher and object of contemplative devotion (*īśvarapraṇidhāna*), NOT as creator of Prakṛti or judge of karma.',
    primarySourceDisproof: 'Patañjali, Yoga Sūtra 1.24–26 & Vyāsa’s Yoga Bhāṣya 1.24.',
    quickDiagnosticTest:
      'Check whether Īśvara acts on Prakṛti to start evolution or bestow heaven: Patañjali’s *puruṣa-viśeṣa* remains free of karmic agency.',
    argueToExposeIt:
      'Cite YS 1.24 word-for-word: *kleśa-karma-vipākāśayair aparāmṛṣṭaḥ puruṣa-viśeṣa īśvaraḥ*—He is defined purely as an untouched Puruṣa!',
  },
  {
    id: 'dist-mimamsa-theism',
    trapName: 'Assuming Vedic Orthodoxy = Belief in God (Mīmāṃsā Irony)',
    subfield: 'mimamsa-language',
    severity: 'Classic',
    confusedPair:
      'Pūrva Mīmāṃsā’s fierce Vedic hyper-orthodoxy vs. belief in a divine author of the Vedas',
    whySmartLearnersFallForIt:
      'Readers naturally suppose the champions of sacred scripture and ritual must believe in an omniscient Creator God who composed the Vedas.',
    exactDistinction:
      'Early and classical Pūrva Mīmāṃsā (Jaimini, Śabara, Kumārila, Prabhākara) *aggressively rejects* a personal creator God (*Īśvara*) and argues the Vedas are *apauruṣeya* (authorless and eternal) precisely so no divine or human author’s whim can taint eternal Vedic dharma!',
    primarySourceDisproof: 'Kumārila, Ślokavārttika (Sambandhākṣepaparihāra); Jaimini, Mīmāṃsā Sūtra 1.1.5.',
    quickDiagnosticTest:
      'Ask: Does this school use *apauruṣeyatva* to *defeat* Nyāya’s divine authorship of the Veda? If yes, that’s Pūrva Mīmāṃsā!',
    argueToExposeIt:
      'Show that Nyāya accepts *Īśvara* as Veda-author (*pauruṣeya*), whereas Mīmāṃsā rejects *Īśvara* to keep the Veda strictly *apauruṣeya*!',
  },
  {
    id: 'dist-svatah-infallibility',
    trapName: 'Equating Svataḥ-Prāmāṇya with Infallibility',
    subfield: 'mimamsa-language',
    severity: 'Subtle',
    confusedPair:
      'Intrinsic presumptive validity (svataḥ-prāmāṇya) vs. claiming perception can never err',
    whySmartLearnersFallForIt:
      'Calling cognition "intrinsically valid" sounds like saying every apparent perception is automatically infallible.',
    exactDistinction:
      'Mīmāṃsā and Advaita explicitly explain illusions via *parataḥ-aprāmāṇya*: cognitions arise presumptively trustworthy and hold until defeated by causal defects (*doṣa*, like jaundice) or sublating cognitions (*bādhaka*, noticing shell instead of silver).',
    primarySourceDisproof: 'Kumārila, Ślokavārttika (Codanā 47–60); Vedāntaparibhāṣā Ch. 6.',
    quickDiagnosticTest:
      'Check whether the statement denies perceptual error occurs—Mīmāṃsā fully admits error, attributing falsity to *extrinsic* defects.',
    argueToExposeIt:
      'Use the courtroom analogy: "presumed innocent until proven guilty" doesn’t mean "no one ever commits a crime"!',
  },
  {
    id: 'dist-prabhakara-vs-kumarila-khyati',
    trapName: 'Conflating Prabhākara and Kumārila on Error & Self-Awareness',
    subfield: 'mimamsa-language',
    severity: 'Lethal',
    confusedPair:
      'Prabhākara’s tripuṭī + akhyāti + anvitābhidhāna vs. Kumārila’s jñātatā + viparītakhyāti + abhihitānvaya',
    whySmartLearnersFallForIt:
      'Both belong to Pūrva Mīmāṃsā and both defend *svataḥ-prāmāṇya* and *apauruṣeyatva*.',
    exactDistinction:
      'Prabhākara affirms self-luminous cognition (*tripuṭī*), denies positive error (*akhyāti* = non-discrimination), and holds contextual sentence-meaning (*anvitābhidhāna*). Kumārila denies self-luminosity (inferring cognition via *jñātatā* in the object), affirms positive misrelation error (*viparītakhyāti*), and holds word-first compositionality (*abhihitānvaya*).',
    primarySourceDisproof: 'Śālikanātha, Prakaraṇapañcikā vs. Kumārila, Ślokavārttika (Śūnyavāda & Vākyādhikaraṇa).',
    quickDiagnosticTest:
      'Look for the signature pairs: *tripuṭī / akhyāti / anvitābhidhāna* = Prabhākara; *jñātatā / viparīta / abhihitānvaya* = Kumārila.',
    argueToExposeIt:
      'Show that Kumārila’s *jñātatā* puts the epistemological clue *in the external object*, whereas Prabhākara puts self-revelation *inside every awareness*.',
  },
  {
    id: 'dist-bhartrhari-dinnaga-nirvikalpaka',
    trapName: 'Assuming Bhartṛhari Agrees with Diṅnāga on Concept-Free Perception',
    subfield: 'mimamsa-language',
    severity: 'Subtle',
    confusedPair:
      'Bhartṛhari’s word-infused cognition (śabdānuviddha) vs. Diṅnāga’s concept-free perception (kalpanāpoḍha)',
    whySmartLearnersFallForIt:
      'Both thinkers are foundational giants in Sanskrit semantics and epistemology around the 5th–6th century CE.',
    exactDistinction:
      'They hold diametrically opposed theses: Diṅnāga insists pure perception is strictly free of words and concepts (*kalpanāpoḍha*), whereas Bhartṛhari explicitly argues (VP 1.123) that *no* cognition in the world occurs free from verbal penetration (*śabdānuvedha*).',
    primarySourceDisproof: 'Bhartṛhari, Vākyapadīya 1.123–124 vs. Diṅnāga, Pramāṇasamuccaya 1.3.',
    quickDiagnosticTest:
      'Ask: Does the thinker admit wordless sensory contact with bare particulars? Diṅnāga: yes; Bhartṛhari: no!',
    argueToExposeIt:
      'Quote VP 1.123 (*na so ’sti pratyayo loke yaḥ śabdānugamād ṛte*) directly against Diṅnāga’s *kalpanāpoḍham pratyakṣam*.',
  },
  {
    id: 'dist-advaita-gaudapada-waking-dream',
    trapName: 'Treating Śaṅkara and Gauḍapāda as Identical on Waking vs. Dream',
    subfield: 'vedanta-traditions',
    severity: 'Subtle',
    confusedPair:
      'Gauḍapāda’s strong waking-dream equivalence vs. Śaṅkara’s graded distinction (vyāvahārika vs. prātibhāsika)',
    whySmartLearnersFallForIt:
      'Śaṅkara reveres Gauḍapāda as paramaguru and comments on his *Māṇḍūkya Kārikā*.',
    exactDistinction:
      'Gauḍapāda (MK 2.1–15) stresses the parity of waking and dreaming as dualistic appearances (*vaitathya*), whereas Śaṅkara (BSBh 2.2.29) sharply defends waking coherence (*vyāvahārika*, unsublated until Brahman-knowledge) against Yogācāra subjective dreaming (*prātibhāsika*, sublated upon waking).',
    primarySourceDisproof: 'Gauḍapāda, Māṇḍūkya Kārikā 2.4–15 vs. Śaṅkara, Brahmasūtrabhāṣya 2.2.28–29.',
    quickDiagnosticTest:
      'Check if waking perception is explicitly defended against dream-equivalence in an anti-Yogācāra polemic—that’s Śaṅkara’s BSBh 2.2.28–29!',
    argueToExposeIt:
      'Cite BSBh 2.2.29 where Śaṅkara insists waking objects aren’t falsified by daily waking checks the way dream-chariots are.',
  },
  {
    id: 'dist-bhamati-vivarana-inversion',
    trapName: 'Swapping Bhāmatī and Vivaraṇa on Avidyā’s Locus & Metaphor',
    subfield: 'vedanta-traditions',
    severity: 'Lethal',
    confusedPair:
      'Bhāmatī (Vācaspati: jīva-locus, avacchedavāda) vs. Vivaraṇa (Prakāśātman: Brahman-locus, pratibimbavāda)',
    whySmartLearnersFallForIt:
      'Both are post-Śaṅkara Advaita sub-schools, and students easily reverse which assigns avidyā to *jīva* vs. *Brahman*.',
    exactDistinction:
      'Vācaspati Miśra’s *Bhāmatī* places avidyā in the *jīva* (*āśraya*) to shield pure Brahman, treats jīva as pot-delimited space (*avacchedavāda*), and emphasizes *nididhyāsana*; Prakāśātman’s *Vivaraṇa* places avidyā in *Brahman* itself (avoiding circular jīva dependence), treats jīva as reflection (*pratibimbavāda*), and holds *śravaṇa* yields direct intuition.',
    primarySourceDisproof: 'Vācaspati, Bhāmatī 1.1.1 vs. Prakāśātman, Pañcapādikāvivaraṇa.',
    quickDiagnosticTest:
      'Mnemonic: **B**hāmatī = **B**ounded pot (*avaccheda*) in **jīva**; **V**ivaraṇa = **V**irtual reflection (*pratibimba*) on **Brahman**.',
    argueToExposeIt:
      'Remember Rāmānuja’s dilemma: whichever side picks *jīva* faces circularity (Bhāmatī); whichever picks *Brahman* must explain how light hosts darkness (Vivaraṇa).',
  },
  {
    id: 'dist-ramanuja-nirguna-satkhyati',
    trapName: 'Assuming Rāmānuja Accepts Advaita Illusory Objects or Denies Svagata-Bheda',
    subfield: 'vedanta-traditions',
    severity: 'Subtle',
    confusedPair:
      'Rāmānuja’s Satkhyāti & Svagata-Bheda vs. Advaita Anirvacanīyakhyāti & Nirbheda Brahman',
    whySmartLearnersFallForIt:
      'Viśiṣṭādvaita has "advaita" in its name, tempting learners to think Rāmānuja minimizes internal plurality or treats illusions like Advaita.',
    exactDistinction:
      'Rāmānuja insists Brahman possesses real internal distinctions (*svagata-bheda*—souls and matter as real attributes/body), rejects *anirvacanīya* utterly, and holds *satkhyāti* (even shell-silver reflects real microscopic silver-particles mixed via *pañcīkaraṇa*).',
    primarySourceDisproof: 'Rāmānuja, Śrībhāṣya 1.1.1 (Mahāsiddhānta & Satkhyāti section).',
    quickDiagnosticTest:
      'Ask: Does Brahman have *svagata-bheda*? Śaṅkara: NO (zero differences); Rāmānuja: YES (internal differentiation only)!',
    argueToExposeIt:
      'Explain *Viśiṣṭādvaita* literally: "Non-duality *of the Qualified Whole*"—where the qualifiers (*cit* and *acit*) are permanently real inside God.',
  },
  {
    id: 'dist-vallabha-suddhadvaita-maya',
    trapName: 'Misreading Vallabha’s "Śuddhādvaita" as Extreme Māyā-Illusionism',
    subfield: 'vedanta-traditions',
    severity: 'Classic',
    confusedPair:
      'Śuddhādvaita ("non-duality purged of māyā") vs. Śaṅkara’s Kevalādvaita ("non-duality via māyā")',
    whySmartLearnersFallForIt:
      '"Pure Non-Dualism" sounds even more anti-world than regular Advaita.',
    exactDistinction:
      'Vallabha uses *śuddha* ("pure") specifically to reject Śaṅkara’s *māyā* as an impure dualistic contaminant: the world (*jagat*) is literally real *avikṛta-pariṇāma* of Brahman, while only deluded ego-possessiveness (*saṃsāra*) is unreal.',
    primarySourceDisproof: 'Vallabha, Aṇubhāṣya 1.1.1 & Tattvārthadīpanibandha 1.24–38.',
    quickDiagnosticTest:
      'In Vallabha, distinguish *jagat* (real cosmic creation of Kṛṣṇa) from *saṃsāra* (false "I-and-mine" attachment).',
    argueToExposeIt:
      'Translate *śuddha* accurately: "Advaita *unmixed with Māyā*," not "hyper-illusionism."',
  },
  {
    id: 'dist-vedanta-jivanmukti-universal',
    trapName: 'Assuming All Vedānta Schools Endorse Jīvanmukti',
    subfield: 'vedanta-traditions',
    severity: 'Subtle',
    confusedPair:
      'Advaita/Sāṃkhya embodied liberation (jīvanmukti) vs. Viśiṣṭādvaita/Dvaita post-mortem liberation (videhamukti)',
    whySmartLearnersFallForIt:
      'Advaita’s dramatic concept of the living liberated sage (*jīvanmukta*) dominates modern introductions to Vedānta.',
    exactDistinction:
      'Śaṅkara and Sāṃkhya affirm full *jīvanmukti* while *prārabdha-karma* sustains the body; Rāmānuja and Madhva reject complete *jīvanmukti* because genuine embodiment in *prakṛti* entails karmic limitation until bodily death (*videhamukti* in Vaikuṇṭha).',
    primarySourceDisproof: 'Śrībhāṣya 4.4 & 1.1.4 vs. Brahmasūtrabhāṣya 4.1.15.',
    quickDiagnosticTest:
      'Check if the school holds embodied existence incompatible with full liberation: Viśiṣṭādvaita, Dvaita, and Nyāya all require shedding the body (*videhamukti*).',
    argueToExposeIt:
      'Ask Rāmānuja: "If the material body itself is bound up with *prārabdha-karma*, how can *mukti* be complete before stepping free of *prakṛti*?"',
  },
  {
    id: 'dist-sarvastivada-presentism',
    trapName: 'Assuming All Buddhist Schools Reject Past & Future Existence',
    subfield: 'buddhist-schools',
    severity: 'Lethal',
    confusedPair:
      'Sautrāntika/Yogācāra strict momentary presentism vs. Sarvāstivāda tri-temporal eternal dharmas',
    whySmartLearnersFallForIt:
      'Buddhist impermanence (*anitya*) and Dharmakīrti’s momentariness (*kṣaṇikatva*) make learners assume every Buddhist restricts reality to the fleeting present instant.',
    exactDistinction:
      'Vaibhāṣika-Sarvāstivāda derives its very name (*sarvam asti*) from defending the *eternal svabhāva existence* of past, present, and future dharmas—limiting temporal change strictly to causal function (*kāritra*).',
    primarySourceDisproof: 'Vasubandhu, Abhidharmakośabhāṣya 5.25–27.',
    quickDiagnosticTest:
      'Spot the distinction between a dharma’s eternal *svabhāva* and its present *kāritra*: that is unmistakably Sarvāstivāda, attacked by Sautrāntika.',
    argueToExposeIt:
      'Remind students why Vasubandhu spent Kośa Ch. 5 demolishing *sarvam asti*: even inside Abhidharma, presentism was a fierce battle, not a default consensus!',
  },
  {
    id: 'dist-sautrantika-yogacara-collapse',
    trapName: 'Conflating Sautrāntika Representationalism with Yogācāra Idealism',
    subfield: 'buddhist-schools',
    severity: 'Subtle',
    confusedPair:
      'Sautrāntika bāhyārthānumeyavāda (external particulars inferred) vs. Yogācāra vijñaptimātra (no external matter)',
    whySmartLearnersFallForIt:
      'Diṅnāga and Dharmakīrti write from both Sautrāntika and Yogācāra ascending perspectives (*sākāra* mental images), blurring the boundary.',
    exactDistinction:
      'Sautrāntika remains *realist* about mind-independent physical particulars (*bāhya-svalakṣaṇa*), holding we infer them indirectly from mental impressions (*ākāra*) they cause; Yogācāra eliminates external physical matter altogether (*vijñaptimātra*).',
    primarySourceDisproof: 'Mādhavācārya, Sarvadarśanasaṃgraha (Bauddha Darśana); Dharmakīrti, Pramāṇavārttika 3.',
    quickDiagnosticTest:
      'Ask: Are external physical particles accepted as inferred causes (*anumeya*)? Sautrāntika: YES; Yogācāra: NO!',
    argueToExposeIt:
      'Compare Sautrāntika directly with John Locke (external material causes inferred behind mental ideas) vs. Yogācāra (no material substratum behind ideas).',
  },
  {
    id: 'dist-yogacara-berkeley-monism',
    trapName: 'Equating Yogācāra Mind-Only with Permanent Brahman or Berkeley’s God',
    subfield: 'buddhist-schools',
    severity: 'Classic',
    confusedPair:
      'Yogācāra Ālayavijñāna (momentary selfless stream) vs. Advaita Ātman or Berkeley’s permanent Creator Mind',
    whySmartLearnersFallForIt:
      'Both deny mind-independent physical matter and speak of consciousness as foundational.',
    exactDistinction:
      'In Vasubandhu’s *Triṃśikā*, *ālayavijñāna* is strictly momentary, causally conditioned like a torrential river (*srotasāṃ oghavat*), utterly devoid of an enduring *ātman*, and *overturned* (*āśraya-parāvṛtti*) at awakening—never an eternal creator substance.',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā 4–5 & 29–30.',
    quickDiagnosticTest:
      'Check if the awareness-ground is eternal, unchanging, or a personal Creator God: if yes, it’s Advaita or Berkeley, NEVER Vasubandhu!',
    argueToExposeIt:
      'Cite Triṃśikā 4 (*tac ca vartate srotasaughavat*): Vasubandhu explicitly compares *ālaya* to a turbulent changing flood specifically to deny permanence!',
  },
  {
    id: 'dist-prasangika-svasamvedana',
    trapName: 'Attributing Svasaṃvedana or Svatantrānumāna to Candrakīrti',
    subfield: 'buddhist-schools',
    severity: 'Lethal',
    confusedPair:
      'Dharmakīrti/Bhāviveka/Śāntarakṣita epistemology vs. Candrakīrti/Śāntideva Prāsaṅgika critique',
    whySmartLearnersFallForIt:
      'Because Diṅnāga, Dharmakīrti, and Śāntarakṣita are famous Mahāyāna logicians, readers project their *svasaṃvedana* and *svatantrānumāna* onto all Mahāyāna Buddhism.',
    exactDistinction:
      'Candrakīrti (*Prasannapadā* 1, *Madhyamakāvatāra* 6.72–76) and Śāntideva (*Bodhicaryāvatāra* 9.18–25) forcefully *reject* both autonomous formal syllogisms (*svatantrānumāna*) and reflexive self-awareness (*svasaṃvedana*) as covert *svabhāva* posits.',
    primarySourceDisproof: 'Candrakīrti, Prasannapadā 1; Śāntideva, Bodhicaryāvatāra 9.18–25.',
    quickDiagnosticTest:
      'Spot the knife-cannot-cut-itself analogy or rejection of *svabhāva*-grounded syllogisms: that marks Prāsaṅgika refuting Yogācāra/Svātantrika!',
    argueToExposeIt:
      'Remind learners of the famous Tibetan/Indian split: Dharmakīrti & Śāntarakṣita champion *svasaṃvedana*; Candrakīrti & Śāntideva dismantle it!',
  },
  {
    id: 'dist-dharmakirti-anupalabdhi-pramana',
    trapName: 'Counting Anupalabdhi as a Third Pramāṇa in Dharmakīrti',
    subfield: 'buddhist-schools',
    severity: 'Subtle',
    confusedPair:
      'Bhāṭṭa/Advaita’s separate 6th pramāṇa (anupalabdhi) vs. Dharmakīrti’s anupalabdhi-hetu inside anumāna',
    whySmartLearnersFallForIt:
      'Both Bhāṭṭas and Dharmakīrti analyze non-perception (*anupalabdhi*) as the epistemic route to knowing absences.',
    exactDistinction:
      'Diṅnāga and Dharmakīrti strictly limit pramāṇas to *two* (perception and inference) and classify *anupalabdhi* solely as the *third kind of inferential reason (hetu)* inside *anumāna*—never an independent pramāṇa!',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 2.11–18 vs. Vedāntaparibhāṣā Ch. 5.',
    quickDiagnosticTest:
      'Count the pramāṇas: Dharmakīrti = 2 (folding *anupalabdhi* into inference); Kumārila/Advaita = 6 (*anupalabdhi* stands alone).',
    argueToExposeIt:
      'Ask: "How many pramāṇas does Dharmakīrti admit?" Strictly TWO—so *anupalabdhi* MUST sit under inference (*svabhāva, kārya, anupalabdhi* hetus)!',
  },
  {
    id: 'dist-jain-dharma-adharma-false-friend',
    trapName: 'Misreading Jain Dharma & Adharma Dravyas as Morality and Sin',
    subfield: 'jain-heterodox',
    severity: 'Classic',
    confusedPair:
      'Jain cosmological substances *dharma* (medium of motion) & *adharma* (medium of rest) vs. ethical righteousness & unrighteousness',
    whySmartLearnersFallForIt:
      'Across almost all other Sanskrit philosophy, *dharma* means moral/cosmic duty or Buddhist element, and *adharma* means vice.',
    exactDistinction:
      'In Jain metaphysics (*Tattvārtha Sūtra* 5.1, 5.17), *dharma* and *adharma* are inanimate, all-pervading *ajīva* physical substances acting as passive auxiliary conditions for motion (like water for swimming fish) and rest (like earth-shade for travelers), whereas karmic ethics uses *puṇya/pāpa* and *āsrava/saṃvara*.',
    primarySourceDisproof: 'Umāsvāti, Tattvārtha Sūtra 5.1–2, 5.17–18.',
    quickDiagnosticTest:
      'Check if *dharma/adharma* appear alongside *pudgala, ākāśa, kāla*: in that 6-dravya list, they mean cosmic motion-and-rest media!',
    argueToExposeIt:
      'Cite the classic Jain simile: *dharma* is like water allowing a swimming fish to move, *adharma* like cool shade allowing a tired traveler to stop!',
  },
  {
    id: 'dist-carvaka-jayarasi-equivalence',
    trapName: 'Collapsing Classical Cārvāka Empiricism into Jayarāśi’s Radical Skepticism',
    subfield: 'jain-heterodox',
    severity: 'Lethal',
    confusedPair:
      'Classical Cārvāka foundationalism (pratyakṣa + 4 elements) vs. Jayarāśi Bhaṭṭa’s Tattvopaplavasiṃha (no valid pramāṇas)',
    whySmartLearnersFallForIt:
      'Doxographers group Jayarāśi under the Cārvāka/Lokāyata label because he rejects Vedas, souls, and afterlife.',
    exactDistinction:
      'Classical Cārvāka dogmatically affirms *pratyakṣa* as valid pramāṇa and four physical elements as real; Jayarāśi’s *Tattvopaplavasiṃha* systematically *refutes even perception and the four elements*, embracing radical anti-foundational skepticism while honoring *lokavyavahāra*.',
    primarySourceDisproof: 'Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha (Opening & Pratyakṣakhaṇḍana).',
    quickDiagnosticTest:
      'Ask: Does the text validate *pratyakṣa* as a formal *pramāṇa*? Standard Cārvāka: YES; Jayarāśi: NO—he destroys every *pramāṇa* definition!',
    argueToExposeIt:
      'Point out the title itself: *Tattvopaplavasiṃha* means "The Lion of the Collapse of *ALL* Categories"—including materialist ones!',
  },
  {
    id: 'dist-ajivika-buddhist-karma',
    trapName: 'Confusing Ājīvika Niyativāda with Buddhist Karma',
    subfield: 'jain-heterodox',
    severity: 'Classic',
    confusedPair:
      'Ājīvika fatalism (niyati eliminates moral agency) vs. Buddhist/Jain karma (volitional/intentional agency shapes rebirth)',
    whySmartLearnersFallForIt:
      'Both Ājīvikas, Buddhists, and Jains were non-Vedic śramaṇa ascetics living in 5th-century BCE Magadha and practicing severe austerities.',
    exactDistinction:
      'Buddhism and Jainism teach that *volitional moral effort* alters future karma and leads to liberation; Makkhali Gosāla’s Ājīvika *niyativāda* explicitly denies that moral vows, gifts, or effort (*puruṣakāra*) can accelerate or divert the fixed 8.4-million-aeon wheel of *niyati*.',
    primarySourceDisproof: 'Dīgha Nikāya 2 (Sāmaññaphala Sutta); Aṅguttara Nikāya 3.135 (Buddha calling Gosāla’s doctrine the worst trap).',
    quickDiagnosticTest:
      'Look for the unspooling ball-of-thread simile and denial of *vīrya/puruṣakāra*: always Ājīvika, fiercely opposed by both Buddha and Mahāvīra.',
    argueToExposeIt:
      'Ask why an Ājīvika practiced extreme asceticism if effort changes nothing: Gosāla held *even asceticism itself* was predetermined by *niyati*!',
  },
  {
    id: 'dist-kashmir-shaivism-vs-siddhanta',
    trapName: 'Conflating Non-Dual Kashmir Śaivism with Dualist Śaiva Siddhānta',
    subfield: 'kashmir-shaivism',
    severity: 'Lethal',
    confusedPair:
      'Trika/Pratyabhijñā non-dualism (Abhinavagupta: jīva = Śiva) vs. Southern Śaiva Siddhānta pluralism (Meykaṇṭār: Pati ≠ Paśu)',
    whySmartLearnersFallForIt:
      'Both traditions share the exact 36-tattva cosmology, worship Śiva, and analyze the three *malas* (*āṇava, māyīya, kārma*).',
    exactDistinction:
      'Kashmir Trika/Pratyabhijñā is strictly *non-dual*: finite *paśu* recognizes it *is* Śiva (*pratyabhijñā*), and *māyā/malas* are Śiva’s self-contraction (*svātantrya*). Southern Śaiva Siddhānta (*Śivajñānabodham*) is *pluralist-realist*: *Pati* (God), *Paśu* (plural souls), and *Pāśa* (real material bonds) remain eternally distinct realities even in liberation.',
    primarySourceDisproof: 'Abhinavagupta, Tantrāloka 1 vs. Meykaṇṭār, Śivajñānabodham 1–11.',
    quickDiagnosticTest:
      'Check what happens to the liberated soul: merges in identity with Śiva (Kashmir Trika) vs. remains eternally distinct servant enjoying Śiva-bliss (Śaiva Siddhānta).',
    argueToExposeIt:
      'Warn against matching terminology blindly: identical 36 *tattvas* and 3 *malas* mask an Advaita-vs-Dvaita-scale metaphysical divide!',
  },
  {
    id: 'dist-shaiva-abhasa-vs-advaita-vivarta',
    trapName: 'Equating Kashmir Śaiva Ābhāsavāda with Advaita Vivartavāda',
    subfield: 'kashmir-shaivism',
    severity: 'Subtle',
    confusedPair:
      'Pratyabhijñā *ābhāsavāda* (world as real manifest vibration of Śiva) vs. Advaita *vivartavāda* (world as sublatable avidyā-overlay)',
    whySmartLearnersFallForIt:
      'Both traditions are strictly non-dual (*advaita*) and use mirror/city metaphors for consciousness containing the cosmos.',
    exactDistinction:
      'For Śaṅkara, world-multiplicity is *mithyā* grounded in inexplicable *avidyā* that vanishes upon realization; for Utpaladeva and Abhinavagupta, *ābhāsas* are *real* manifestations of Śiva’s joyful sovereign freedom (*svātantrya/vimarśa*)—recognition transforms how you perceive the world rather than exposing the world as a false superimposition.',
    primarySourceDisproof: 'Utpaladeva, Īśvarapratyabhijñākārikā 1.5.11, 2.4; Abhinavagupta, Paramārthasāra.',
    quickDiagnosticTest:
      'Ask: Does enlightenment expose cosmic variety as ignorance-born *mithyā*, or reclaim cosmic variety as Śiva’s own vibrant *vimarśa*?',
    argueToExposeIt:
      'Compare Śaṅkara’s rope-snake (the snake vanishes!) with Abhinavagupta’s royal city reflected in a clear mirror (the reflections are real displays of the mirror-mind’s sovereign *śakti*).',
  },
];
