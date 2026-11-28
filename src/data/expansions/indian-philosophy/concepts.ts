import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Uddyotakara — Nyāyavārttika; Udayana — Nyāyakusumāñjali & Ātmatattvaviveka',
  'Raghunātha Śiromaṇi — Padārthatattvanirūpaṇa; Annambhaṭṭa — Tarkasaṃgraha',
  'Vācaspati Miśra — Sāṃkhyatattvakaumudī & Bhāmatī',
  'Śabara — Śābarabhāṣya; Prabhākara — Bṛhatī; Śālikanātha — Prakaraṇapañcikā',
  'Bhartṛhari — Vākyapadīya; Maṇḍana Miśra — Brahmasiddhi & Sphoṭasiddhi',
  'Gauḍapāda — Māṇḍūkya Kārikā; Sureśvara — Naiṣkarmyasiddhi',
  'Prakāśātman — Pañcapādikāvivaraṇa; Dharmarāja Adhvarīndra — Vedāntaparibhāṣā',
  'Vyāsatīrtha — Nyāyāmṛta; Madhusūdana Sarasvatī — Advaitasiddhi',
  'Bhāskara, Nimbārka & Vallabha — Brahmasūtrabhāṣyas (Bhedābheda & Śuddhādvaita)',
  'Vasubandhu — Abhidharmakośabhāṣya & Trisvabhāvanirdeśa',
  'Candrakīrti — Prasannapadā & Madhyamakāvatāra; Bhāviveka — Tarkajvālā',
  'Śāntarakṣita — Tattvasaṃgraha; Ratnakīrti — Kṣaṇabhaṅgasiddhi',
  'Kundakunda — Samayasāra; Jayarāśi Bhaṭṭa — Tattvopaplavasiṃha',
  'Utpaladeva — Īśvarapratyabhijñākārikā; Abhinavagupta — Tantrāloka & Vimarsinī; Kṣemarāja — Pratyabhijñāhṛdaya',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'nyaya-vaisesika',
    name: 'Nyāya-Vaiśeṣika & Navya-Nyāya',
    summary:
      'Atomistic substance-attribute realism, sixteen-category dialectical method, five-membered inference, and Navya-Nyāya intensional formalisms of vyāpti, avacchedaka, and abhāva.',
    coreTension:
      'Preserving mind-independent composite wholes (avayavin), real universals (sāmānya), and eternal inherence (samavāya) against infinite-regress critiques from Buddhists and Vedāntins.',
    whyOftenOverlooked:
      'Introductory surveys reduce Nyāya to a five-line syllogism, bypassing Navya-Nyāya’s extraordinarily precise relational logic of limitors (avacchedaka) and counterpositives (pratiyogin).',
  },
  {
    id: 'samkhya-yoga',
    name: 'Sāṃkhya & Classical Yoga',
    summary:
      'Dualist evolution of triguṇa Prakṛti across twenty-five tattvas for the sake of multiple pure conscious witnesses (Puruṣas), integrated with Patañjali’s cognitive-meditative psychology of citta-vṛtti-nirodha.',
    coreTension:
      'Explaining how contentless, inactive Puruṣa seems bound to dynamic insentient Prakṛti—and how liberation (kaivalya) occurs—without collapsing dualism or attributing real change to consciousness.',
    whyOftenOverlooked:
      'Modern reception flattens Yoga into physical posture practice, obscuring its rigorous anti-idealist realism, satkāryavāda proofs, and subtle account of buddhi-reflection.',
  },
  {
    id: 'mimamsa-language',
    name: 'Pūrva Mīmāṃsā & Philosophy of Language',
    summary:
      'Vedic injunctive hermeneutics, intrinsic cognitive validity (svataḥ-prāmāṇya), Kumārila vs. Prabhākara theories of meaning and perceptual error, and Bhartṛhari’s holistic sphoṭa semantics.',
    coreTension:
      'Whether sentence meaning builds atomistically from independent word-denotations (abhihitānvaya) or emerges only inside action-oriented syntactic relations (anvitābhidhāna) and indivisible sphoṭa.',
    whyOftenOverlooked:
      'Often dismissed as archaic ritualism despite inventing default epistemic entitlement, sophisticated philosophies of absence (anupalabdhi), and linguistic holism.',
  },
  {
    id: 'vedanta-traditions',
    name: 'Vedānta Schools (Advaita, Viśiṣṭādvaita, Dvaita, Bhedābheda)',
    summary:
      'Competing scriptural-rational architectures of Brahman, jīva, and world—spanning Gauḍapāda and Śaṅkara, Bhāmatī vs. Vivaraṇa schisms, Rāmānuja, Madhva, Vyāsatīrtha–Madhusūdana polemics, and Bhedābheda.',
    coreTension:
      'Reconciling Upaniṣadic identity declarations ("Tat tvam asi") with genuine moral responsibility, bhakti devotion, world coherence, and the ontological locus of avidyā.',
    whyOftenOverlooked:
      'Popular overviews conflate all Vedānta with Advaita or caricature māyā as pure non-existence, overlooking Bhedābheda mediation and Madhva’s rigorous Navya-Nyāya-style realism.',
  },
  {
    id: 'buddhist-schools',
    name: 'Buddhist Abhidharma, Madhyamaka, Yogācāra & Pramāṇavāda',
    summary:
      'Systematic non-self ontologies and epistemologies spanning Sarvāstivāda vs. Sautrāntika Abhidharma, Prāsaṅgika vs. Svātantrika Madhyamaka, Yogācāra ālayavijñāna and trisvabhāva, and Dharmakīrti’s logic.',
    coreTension:
      'Explaining causal regularity, memory, karmic inheritance, and intersubjective objectivity once enduring substance (ātman) and intrinsic nature (svabhāva) are rejected.',
    whyOftenOverlooked:
      'Textbook summaries treat Buddhism as a monolith, erasing sharp internal clashes over tri-temporal dharmas, mental forms (sākāra vs. nirākāra), and autonomous syllogisms.',
  },
  {
    id: 'jain-heterodox',
    name: 'Jain Anekāntavāda, Cārvāka & Ājīvika',
    summary:
      'Non-Vedic nāstika systems comprising Jain perspectival logic (nayavāda and saptabhaṅgī), subtle material karma (pudgala), Cārvāka materialism and Jayarāśi’s total skepticism, and Ājīvika determinism.',
    coreTension:
      'Sustaining determinate objective knowledge and ethical agency amid perspectival pluralism (Jainism), ungrounded inductive regularities (Cārvāka), or ironclad cosmic necessity (niyati).',
    whyOftenOverlooked:
      'Relegated to minor foils even though Jayarāśi Bhaṭṭa’s Tattvopaplavasiṃha rivals Pyrrhonism and Jain saptabhaṅgī develops a seven-valued non-classical logic.',
  },
  {
    id: 'kashmir-shaivism',
    name: 'Kashmir Śaivism (Pratyabhijñā) & Bhakti Metaphysics',
    summary:
      'Non-dual Trika/Pratyabhijñā of Utpaladeva and Abhinavagupta (prakāśa-vimarśa, svātantryavāda, ābhāsavāda, thirty-six tattvas), contrasted with Śaiva Siddhānta dualism and Gauḍīya Acintyabhedābheda.',
    coreTension:
      'Preserving strict non-duality while affirming the cosmos as vibrant, dynamic, real self-manifestation (vimarśa) of sovereign Consciousness rather than an inexplicable superimposition of avidyā.',
    whyOftenOverlooked:
      'Left outside the classical six-darśana canon despite profoundly shaping Indian aesthetics (rasa/dhvani), non-dual theology, and post-Śaṅkara epistemology.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Vyāpti',
    transliteration: 'व्याप्ति',
    tradition: 'Nyāya & Buddhist Logic',
    meaning:
      'Invariable concomitance or pervasion between the inferential mark (hetu, e.g., smoke) and the target property (sādhya, e.g., fire), strictly free of vitiating upādhis.',
    source: 'Gaṅgeśa, Tattvacintāmaṇi (Vyāptipañcaka); Dharmakīrti, Nyāyabindu 2',
    contrastTerm: 'Upādhi (vitiating adventitious condition breaking concomitance)',
    teachingCue:
      'Think of vyāpti as a one-way umbrella: wherever smoke sits, fire covers it—never the reverse!',
  },
  {
    term: 'Avacchedaka',
    transliteration: 'अवच्छेदक',
    tradition: 'Navya-Nyāya',
    meaning:
      'A conceptual "limitor" or determiner that specifies the exact property or mode under which a term functions in a relation (e.g., potness limiting counterpositiveness in "absence of pot").',
    source: 'Gaṅgeśa, Tattvacintāmaṇi; Viśvanātha, Siddhāntamuktāvalī',
    contrastTerm: 'Pratiyogin (counterpositive whose absence is delimited)',
    teachingCue:
      'Call it a precision lens: it stops vague talk of "no pot" by pinning down whether you mean any pot anywhere or a pot via physical contact.',
  },
  {
    term: 'Abhāva',
    transliteration: 'अभाव',
    tradition: 'Vaiśeṣika & Bhāṭṭa Mīmāṃsā',
    meaning:
      'Real negative fact or absence—the seventh Vaiśeṣika padārtha—divided into prior (prāgabhāva), posterior/destructional (pradhvaṃsa), absolute (atyanta), and mutual difference (anyonyābhāva).',
    source: 'Śivāditya, Saptapadārthī; Annambhaṭṭa, Tarkasaṃgraha',
    contrastTerm: 'Bhāva (the six positive categories of reality)',
    teachingCue:
      'Absence is not "nothing"—"no coffee in the cup" is a real, time-stamped fact you can locate right at the cup.',
  },
  {
    term: 'Tarka',
    transliteration: 'तर्क',
    tradition: 'Nyāya',
    meaning:
      'Counterfactual suppositional reasoning (reductio ad absurdum) that removes doubt about a universal rule by showing its denial entails absurd consequences; not itself an independent pramāṇa.',
    source: 'Nyāya Sūtra 1.1.40; Udayana, Nyāyakusumāñjali 3.8',
    contrastTerm: 'Pramāṇa (direct truth-yielding instrument supported by tarka)',
    teachingCue:
      'Tarka is an epistemic bouncer, not the judge: it clears away skeptical doubt so inference can do its work.',
  },
  {
    term: 'Sāṃkhya Guṇas',
    transliteration: 'सत्त्व-रजस्-तमस्',
    tradition: 'Sāṃkhya & Yoga',
    meaning:
      'The three real, constitutive strands of Prakṛti—sattva (luminosity/buoyancy), rajas (activity/passion), and tamas (inertia/obscuration)—that weave every physical and mental phenomenon.',
    source: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 12–13',
    contrastTerm: 'Nirguṇa Puruṣa (witness beyond all three guṇas)',
    teachingCue:
      'Guṇas are not mere "qualities" sitting on matter; they are the braided ropes out of which matter-mind itself is woven.',
  },
  {
    term: 'Citta-vṛtti-nirodha',
    transliteration: 'चित्तवृत्तिनिरोध',
    tradition: 'Classical Yoga',
    meaning:
      'Cessation or stilling of the fluctuating cognitive-affective modifications (vṛttis) of the mind-complex (citta), allowing the seer (draṣṭṛ) to abide in its own true nature.',
    source: 'Patañjali, Yoga Sūtra 1.2–1.3',
    contrastTerm: 'Vṛtti-sārūpya (mistaken identification of Puruṣa with mental ripples)',
    teachingCue:
      'Calm water shows the bottom clearly; stilling mental ripples reveals the Witness was never the wave.',
  },
  {
    term: 'Svataḥ-prāmāṇya',
    transliteration: 'स्वतःप्रामाण्य',
    tradition: 'Pūrva Mīmāṃsā & Advaita',
    meaning:
      'Intrinsic validity: a cognition arises together with its own truth-worthiness and needs external inquiry only when defeated or falsified (parataḥ-aprāmāṇya).',
    source: 'Kumārila Bhaṭṭa, Ślokavārttika (Codanā 47); Vedāntaparibhāṣā 6',
    contrastTerm: 'Parataḥ-prāmāṇya (Nyāya extrinsic verification of truth)',
    teachingCue:
      'Innocent until proven guilty: Mīmāṃsā trusts cognition by default so verification avoids infinite regress.',
  },
  {
    term: 'Apauruṣeyatva',
    transliteration: 'अपौरुषेयत्व',
    tradition: 'Pūrva Mīmāṃsā',
    meaning:
      'Authorlessness: the doctrine that Vedic injunctions have neither human nor divine composer, rendering their moral-ritual commands (dharma) immune to authorial error or bias.',
    source: 'Jaimini, Mīmāṃsā Sūtra 1.1.5, 1.1.27–32; Śābarabhāṣya',
    contrastTerm: 'Pauruṣeya (human or divine compositions accepted as fallible or authored in Nyāya)',
    teachingCue:
      'Ironically, Mīmāṃsā rejects a divine author of the Vedas specifically to protect Vedic authority from anthropomorphic flaw!',
  },
  {
    term: 'Sphoṭa',
    transliteration: 'स्फोट',
    tradition: 'Vyākaraṇa (Bhartṛhari)',
    meaning:
      'The timeless, indivisible linguistic meaning-unit that "bursts forth" in consciousness as a unitary flash, merely manifested sequentially by fleeting acoustic sounds (dhvani).',
    source: 'Bhartṛhari, Vākyapadīya 1.44–96',
    contrastTerm: 'Varṇa-vāda (Mīmāṃsā/Nyāya view that meaning arises from sequential phonemes)',
    teachingCue:
      'You hear phonemes one at a time, yet understand the sentence in one flash—that whole Gestalt flash is sphoṭa.',
  },
  {
    term: 'Mithyātva',
    transliteration: 'मिथ्यात्व',
    tradition: 'Advaita Vedānta',
    meaning:
      'Ontological status of empirical phenomena as neither absolutely real (sat, unsublatable across all times) nor utterly non-existent (asat, like a hare’s horn), being dependent and sublatable by Brahman-knowledge.',
    source: 'Śaṅkara, Brahmasūtrabhāṣya 2.1.14; Madhusūdana Sarasvatī, Advaitasiddhi',
    contrastTerm: 'Tuccha / Asat (utterly non-existent fiction incapable of appearing)',
    teachingCue:
      'Never translate mithyā as "imaginary nothing"—a mirage wets no sand yet visibly shimmers until you get closer.',
  },
  {
    term: 'Apṛthak-siddhi',
    transliteration: 'अपृथक्सिद्धि',
    tradition: 'Viśiṣṭādvaita Vedānta',
    meaning:
      'Inseparable dependence relation binding modes/attributes (cit and acit as śarīra) to their substance/soul (Īśvara as śarīrin), replacing both Advaita identity and Nyāya external samavāya.',
    source: 'Rāmānuja, Śrībhāṣya 1.1.1 & 2.2.12',
    contrastTerm: 'Samavāya (Nyāya external inherence linking distinct categories)',
    teachingCue:
      'Like brightness to a flame or body to an embodied self: distinct, real, yet incapable of separate existence.',
  },
  {
    term: 'Viśeṣa (Dvaita)',
    transliteration: 'विशेष',
    tradition: 'Dvaita Vedānta (Madhva)',
    meaning:
      'Self-differentiating particularity inside an indivisible substance (especially God) enabling distinct predications ("God’s knowledge," "God’s bliss") without introducing real ontological parts or regress.',
    source: 'Madhva, Brahmasūtrabhāṣya 3.2.29; Jayatīrtha, Nyāyasudhā',
    contrastTerm: 'Bheda (real numerical difference between distinct substances)',
    teachingCue:
      'Madhva uses viśeṣa to explain how a seamless diamond has multiple facets without breaking into pieces.',
  },
  {
    term: 'Kṣaṇikatva',
    transliteration: 'क्षणिकत्व',
    tradition: 'Sautrāntika & Pramāṇavāda Buddhism',
    meaning:
      'Radical momentariness: every causally efficacious existent arises and ceases within a single irreducible instant, leaving no enduring substance across two moments.',
    source: 'Dharmakīrti, Pramāṇavārttika 1; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    contrastTerm: 'Sthāyitva (Nyāya permanence of substances across change)',
    teachingCue:
      'Motion pictures feel continuous even though each frame flashes and dies—reality runs frame-by-frame.',
  },
  {
    term: 'Ālayavijñāna',
    transliteration: 'आलयविज्ञान',
    tradition: 'Yogācāra Buddhism',
    meaning:
      'The subterranean "storehouse consciousness" holding latent karmic impressions (vāsanās/bījas) that ripen into shared perceptual experience and explain continuity across sleep or rebirth without an ātman.',
    source: 'Vasubandhu, Triṃśikā 2–4; Asaṅga, Mahāyānasaṃgraha 1',
    contrastTerm: 'Kūṭastha Ātman (unchanging eternal Self of Vedānta/Sāṃkhya)',
    teachingCue:
      'Think of a flowing river carrying seeds downstream—continuous enough for karma, changing enough to stay selfless.',
  },
  {
    term: 'Trisvabhāva',
    transliteration: 'त्रिस्वभाव',
    tradition: 'Yogācāra Buddhism',
    meaning:
      'Three Natures of experience: imagined/constructed duality (parikalpita), dependent causal stream of consciousness (paratantra), and perfected non-dual realization (pariniṣpanna, emptiness of duality in the dependent stream).',
    source: 'Vasubandhu, Triṃśikā 20–25 & Trisvabhāvanirdeśa',
    contrastTerm: 'Satyadvaya (Madhyamaka two-truths framework)',
    teachingCue:
      'The magic elephant is imaginary; the conjurer’s wood-stick causal display is dependent; seeing no real elephant in the wood is perfected!',
  },
  {
    term: 'Apoha',
    transliteration: 'अपोर / अन्यपोह',
    tradition: 'Buddhist Epistemology (Diṅnāga & Dharmakīrti)',
    meaning:
      'Exclusion of the other (anyāpoha): words and concepts do not name real positive universals, but carve out equivalence classes by double negation ("not non-cow").',
    source: 'Diṅnāga, Pramāṇasamuccaya 5; Śāntarakṣita, Tattvasaṃgraha 16',
    contrastTerm: 'Jāti / Sāmānya (Nyāya mind-independent eternal universals)',
    teachingCue:
      'A fence doesn’t create a positive "cow-essence" in every cow; it just excludes everything that isn’t one.',
  },
  {
    term: 'Catuṣkoṭi',
    transliteration: 'चतुष्कोटि',
    tradition: 'Madhyamaka Buddhism',
    meaning:
      'The fourfold logical frame (tetralemma) testing whether an entity exists, does not exist, both exists and does not exist, or neither exists nor does not exist—systematically negated of svabhāva.',
    source: 'Nāgārjuna, Mūlamadhyamakakārikā 18.8, 22.11',
    contrastTerm: 'Saptabhaṅgī (Jain sevenfold affirmative-qualified conditional predication)',
    teachingCue:
      'Madhyamaka uses the tetralemma like a broom to sweep away every possible essentialist landing pad.',
  },
  {
    term: 'Nayavāda',
    transliteration: 'नयवाद',
    tradition: 'Jainism',
    meaning:
      'Theory of partial epistemic standpoints (seven classical nayas from broad synthetic naigama to strict instant-verb evambhūta), each capturing a real aspect yet erring when mistaken for the whole truth.',
    source: 'Umāsvāti, Tattvārtha Sūtra 1.33; Siddhasena Divākara, Nyāyāvatāra 29',
    contrastTerm: 'Ekāntavāda (dogmatic one-sided absolutism)',
    teachingCue:
      'Each naya is one valid camera angle on a statue—mistaking one angle for the whole statue turns truth into durnaya (fallacy).',
  },
  {
    term: 'Prakāśa & Vimarśa',
    transliteration: 'प्रकाश-विमर्श',
    tradition: 'Kashmir Śaivism (Pratyabhijñā)',
    meaning:
      'The twin inseparable poles of ultimate Śiva-consciousness: pure luminous manifestation (prakāśa) and dynamic, self-reflexive, creative awareness (vimarśa), distinguishing Śaiva non-dualism from inert mirror-like Advaita.',
    source: 'Utpaladeva, Īśvarapratyabhijñākārikā 1.5.11; Abhinavagupta, Vimarśinī',
    contrastTerm: 'Niṣkriya Nirguṇa Brahman (Advaita static witness lacking active self-reflection)',
    teachingCue:
      'A crystal reflects light passively (prakāśa), whereas living consciousness knows that it shines and freely creates (vimarśa).',
  },
  {
    term: 'Svātantryavāda',
    transliteration: 'स्वातन्त्र्यवाद',
    tradition: 'Kashmir Śaivism',
    meaning:
      'Doctrine of absolute sovereign freedom: consciousness freely projects, sustains, and dissolves the manifold universe within itself via ābhāsa (real appearance) rather than suffering external avidyā.',
    source: 'Abhinavagupta, Tantrāloka 1–3; Kṣemarāja, Pratyabhijñāhṛdaya 1–2',
    contrastTerm: 'Vivartavāda / Māyāvāda (Advaita projection rooted in beginningless ignorance)',
    teachingCue:
      'Advaita blames cosmic appearance on a veil of ignorance; Kashmir Śaivism celebrates it as the Artist’s free play.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // --- NYAYA-VAISESIKA & NAVYA-NYAYA (6 concepts) ---
  {
    id: 'nyaya-sixteen-padarthas',
    name: 'Nyāya’s Sixteen Padārthas & Vāda-Jalpa-Vitaṇḍā Taxonomy',
    tier: 'Basic',
    subfield: 'nyaya-vaisesika',
    definition:
      'Gautama’s opening enumeration of sixteen epistemic and dialectical topics—distinct from Vaiśeṣika’s ontological categories—classifying valid argument (vāda), partisan debate (jalpa), and destructive refutation (vitaṇḍā).',
    intuitiveAnalogy:
      'Like a courtroom rulebook separating truth-seeking inquiry (vāda), competitive trial advocacy (jalpa), and cross-examination solely aimed at dismantling the opponent’s case (vitaṇḍā).',
    mechanism:
      'Liberation follows eliminating false cognition through mastery of pramāṇa, prameya, doubt, exemplars, five-step inference, counterfactual tarka, and the five classes of fallacies (hetvābhāsa), quibbles (chala), futile rejoinders (jāti), and defeat-situations (nigrahasthāna).',
    nuanceAndEdgeCases:
      'Śrīharṣa later weaponizes vitaṇḍā—defeating realists without adopting any counter-thesis—sparking Gaṅgeśa’s defense of positive epistemic commitment.',
    argueAndTeachPlaybook:
      'Explain that Nyāya is not merely abstract logic: vāda serves truth among teacher and pupil, whereas vitaṇḍā famously becomes Nāgārjuna’s and Śrīharṣa’s dialectical scalpel.',
    linkedConceptIds: ['astika-nastika-pramana', 'navya-nyaya-formalism', 'sriharsa-khandana'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Gautama, Nyāya Sūtra 1.1.1 & 1.2.1–3',
    recallAnchor: 'Nyāya 16 padārthas = toolkit for debate (vāda/jalpa/vitaṇḍā), not Vaiśeṣika ontology.',
  },
  {
    id: 'vaisesika-atomism-pilupaka',
    name: 'Vaiśeṣika Atomism, Dyads & Pīlupāka vs. Piṭharapāka',
    tier: 'Advanced',
    subfield: 'nyaya-vaisesika',
    definition:
      'The realist defense of eternal, partless, spherical atoms (paramāṇus) combining into dyads (dvyaṇuka) and triads (tryanuka), alongside rival explanations of how fire transforms a clay pot’s color.',
    intuitiveAnalogy:
      'To bake a brick red, do you disintegrate the brick down to individual clay pixels, cook each pixel, and reassemble them (Vaiśeṣika pīlupāka), or bake the whole brick intact (Nyāya piṭharapāka)?',
    mechanism:
      'Infinite divisibility would make a mountain equal to a mustard seed in having infinitely many parts; hence division halts at infinitesimal paramāṇus. Two atoms form an invisible dyad (dvyaṇuka) possessing minute size (aṇutva); three dyads form the first perceptible mote (trasareṇu) with magnitude (mahattva) derived from plurality (bahutva).',
    nuanceAndEdgeCases:
      'Vaiśeṣika holds fire destroys the pot down to individual atoms (pīlupāka) to account for qualitative baking changes instantaneously, whereas Nyāya holds heat penetrates porous parts without destroying the composite whole (piṭharapāka).',
    argueAndTeachPlaybook:
      'Contrast Vaiśeṣika’s bold mereological thesis (three dyads create perceptual size from plurality, not by adding infinitesimal sizes) with Democritus’s unqualitied mechanical atoms.',
    linkedConceptIds: ['causation-debates', 'nyaya-avayavin-mereology'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Praśastapāda, Padārthadharmasaṃgraha; Viśvanātha, Siddhāntamuktāvalī 37, 108',
    recallAnchor: 'Paramāṇu -> Dvyaṇuka -> Tryaṇuka (magnitude from plurality); Vaiśeṣika pīlupāka vs. Nyāya piṭharapāka.',
  },
  {
    id: 'nyaya-avayavin-mereology',
    name: 'Avayavin (Composite Whole) & Fourfold Abhāva',
    tier: 'Intermediate',
    subfield: 'nyaya-vaisesika',
    definition:
      'Nyāya-Vaiśeṣika’s twin realist commitments that a composite whole (avayavin) is a genuinely new entity over and above its parts, and that absences (abhāva) are mind-independent features of reality.',
    intuitiveAnalogy:
      'A woven shirt is not merely cotton threads arranged spatially: you can weigh and wear the shirt as one object, and "no tear in the sleeve" is a real checkable fact about that shirt.',
    mechanism:
      'The whole inheres (samavāya) in its parts as an emergent substance (justifying asatkāryavāda). Meanwhile, abhāva splits into three relational absences—prior (prāgabhāva, before the pot is made), posterior (pradhvaṃsa, after it is smashed), absolute (atyanta, no fire in ice)—plus mutual difference (anyonyābhāva: a pot is not a cloth).',
    nuanceAndEdgeCases:
      'Destructional absence (pradhvaṃsābhāva) has a beginning but no end, whereas prior absence (prāgabhāva) is beginningless yet ends when the pot is created!',
    argueAndTeachPlaybook:
      'Draw the asymmetry matrix of the four absences on a board: Buddhists reduce wholes and absences to mental constructions; Nyāya places both squarely in external reality.',
    linkedConceptIds: ['causation-debates', 'navya-nyaya-formalism'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Nyāya Sūtra 2.1.33–36; Annambhaṭṭa, Tarkasaṃgraha 75–79',
    recallAnchor: 'Whole (avayavin) ≠ sum of parts; 4 absences: prior, posterior, absolute, mutual.',
  },
  {
    id: 'nyaya-alaukika-pratyaksa',
    name: 'Nyāya Nirvikalpaka/Savikalpaka & Alaukika Pratyakṣa',
    tier: 'Intermediate',
    subfield: 'nyaya-vaisesika',
    definition:
      'The Nyāya two-stage model of ordinary perception (bare indeterminate intake followed by determinate structured judgment) plus three extraordinary sensory contacts solving induction, cross-modal perception, and yogic insight.',
    intuitiveAnalogy:
      'Seeing a rose first registers raw patches and redness unlabelled (nirvikalpaka), then binds them into "this is a red rose" (savikalpaka); looking at ice and "seeing" coldness uses memory-linked extraordinary contact (jñānalakṣaṇa).',
    mechanism:
      'Unlike Diṅnāga, Nyāya counts *both* nirvikalpaka and savikalpaka as genuine perception. To explain how we grasp universal concomitance (vyāpti) without checking every future smoke-fire pair, Gaṅgeśa and Viśvanātha invoke sāmānyalakṣaṇa pratyāsatti: perceiving "smoke-ness" in one smoke gives perceptual contact with *all* smokes as smokes.',
    nuanceAndEdgeCases:
      'In Nyāya, nirvikalpaka itself cannot be introspected directly (it is inferred as the prerequisite input for savikalpaka, atīndriya), whereas Buddhist nirvikalpaka is directly self-aware.',
    argueAndTeachPlaybook:
      'Compare Nyāya’s sāmānyalakṣaṇa pratyāsatti with Western solutions to Hume’s problem of induction—it relies directly on realist universals.',
    linkedConceptIds: ['dinnaga-dharmakirti-pramana', 'navya-nyaya-formalism'],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Gaṅgeśa, Tattvacintāmaṇi (Pratyakṣakhaṇḍa); Siddhāntamuktāvalī 58–65',
    recallAnchor: 'Laukika (2 stages) + Alaukika (3 contacts: sāmānya, jñāna, yogaja).',
  },
  {
    id: 'navya-nyaya-formalism',
    name: 'Navya-Nyāya Formalism: Avacchedaka, Pratiyogin & Upādhi',
    tier: 'Expert',
    subfield: 'nyaya-vaisesika',
    definition:
      'Gaṅgeśa and Raghunātha’s technical apparatus analyzing relational facts, universal concomitance (vyāpti), and vitiating conditions (upādhi) using counterpositives, loci, and limitors.',
    intuitiveAnalogy:
      'Think of it as a strict type-system for Sanskrit philosophy: you never just say "there is no pot"; you specify *what* is absent (counterpositive), *under what defining property* (limitor), *by what relation* (contact vs. inherence), and *where* (locus).',
    mechanism:
      'In "there is no pot on the floor," pot is pratiyogin, floor is anuyogin, potness (ghaṭatva) is pratiyogitāvacchedaka, and contact (saṃyoga) is the limiting relation (pratiyogitāvacchedaka-sambandha). For vyāpti ("wherever H, S"), Gaṅgeśa rejects five flawed definitions (vyāptipañcaka) due to universally present properties (kevalānvayin) and defines an upādhi as whatever pervades the sādhya without pervading the hetu ("wet fuel" in "wherever fire, smoke").',
    nuanceAndEdgeCases:
      'Raghunātha Śiromaṇi’s Padārthatattvanirūpaṇa boldly revises classical Vaiśeṣika by pruning space/time as distinct substances (reducing them to God) while elevating relational properties like momentariness or potency.',
    argueAndTeachPlaybook:
      'Run the classic fire-to-smoke counterexample ("mountain has smoke because it has fire"): show how "wet fuel" pervades all smoky things yet fails to pervade all fiery things (red-hot iron), exposing the upādhi.',
    linkedConceptIds: ['nyaya-avayavin-mereology', 'udayana-isvara-nyayakusumanjali'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Gaṅgeśa, Tattvacintāmaṇi (Vyāptipañcaka & Upādhivāda); Raghunātha, Padārthatattvanirūpaṇa',
    recallAnchor: 'Pratiyogin (absent item) + Anuyogin (locus) + Avacchedaka (limitor); Upādhi = pervades sādhya, not hetu.',
  },
  {
    id: 'udayana-isvara-nyayakusumanjali',
    name: 'Udayana’s Cosmological-Teleological Proofs for Īśvara',
    tier: 'Advanced',
    subfield: 'nyaya-vaisesika',
    definition:
      'Nyāya’s culminating rational theology (Nyāyakusumāñjali) arguing from the composite, effect-like structure of the cosmos (kāryāt) and atom-combination (āyojanāt) to an omniscient, bodiless Architect (Īśvara).',
    intuitiveAnalogy:
      'Unconscious atoms and unconscious karmic residues (adṛṣṭa) are like bricks and blueprints lying in a yard—they still require a conscious Master Builder to initiate dyad-assembly.',
    mechanism:
      'Udayana defends eight/nine inferential pillars—chief among them kāryāt (the earth/sprouts are effects, hence produced by an intelligent agent aware of material causes, like a pot), āyojanāt (initial atomic motion at cosmic dawn needs conscious volition), and dhṛtyādeḥ (cosmic sustenance). Unlike Judeo-Christian creation ex nihilo, Nyāya’s Īśvara is a cosmic organizer shaping co-eternal atoms, souls, and karma.',
    nuanceAndEdgeCases:
      'Udayana explicitly rejects Sāṃkhya and Mīmāṃsā non-theism and anticipates the Buddhist critique that every observed maker has a physical body, replying that bodyhood is an irrelevant upādhi—only knowledge, desire, and volition (jñāna-cikīrṣā-prayatna) are strictly required for agency.',
    argueAndTeachPlaybook:
      'Contrast Udayana’s efficient-cause Architect of eternal atoms with Śaṅkara’s Brahman (both material and efficient cause, abhinna-nimittopādāna-kāraṇa).',
    linkedConceptIds: ['vaisesika-atomism-pilupaka', 'navya-nyaya-formalism'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Udayana, Nyāyakusumāñjali, Ch. 5',
    recallAnchor: 'Udayana’s Īśvara arranges eternal atoms (not ex nihilo); "body" is dismissed as an irrelevant upādhi.',
  },

  // --- SAMKHYA & CLASSICAL YOGA (5 concepts) ---
  {
    id: 'samkhya-25-tattvas',
    name: 'Sāṃkhya’s 25-Tattva Evolutionary Cosmology',
    tier: 'Basic',
    subfield: 'samkhya-yoga',
    definition:
      'The complete structural map of reality from transcendent Puruṣa and unmanifest Mūla-Prakṛti down through twenty-three manifest evolutes (vikṛtis) spanning cognition, ego, senses, subtle essences, and gross elements.',
    intuitiveAnalogy:
      'Think of Prakṛti as an uncarved block of cosmic clay splitting first into software (intellect/ego/mind) and hardware (subtle sense-potentials and gross physical elements) for the silent Spectator (Puruṣa).',
    mechanism:
      'Proximity of Puruṣa perturbs guṇa equilibrium: Prakṛti evolves Mahat/Buddhi (cosmic intellect), then Ahaṃkāra (individuation/ego-sense). From sāttvika Ahaṃkāra (assisted by rajas) emerge Manas, five sense-capacities (jñānendriyas), and five action-capacities (karmendriyas); from tāmasa Ahaṃkāra emerge five subtle elements (tanmātras), generating five gross elements (mahābhūtas).',
    nuanceAndEdgeCases:
      'Notice Sāṃkhya’s subtle realism: both *mind* (buddhi, ahaṃkāra, manas) and *matter* belong to Prakṛti—the Cartesian mind-body split sits *inside* unconscious nature, not between Puruṣa and body.',
    argueAndTeachPlaybook:
      'Count the 25 aloud cleanly: 1 Puruṣa + 1 Prakṛti + 1 Buddhi + 1 Ahaṃkāra + 1 Manas + 10 Indriyas + 5 Tanmātras + 5 Mahābhūtas = 25.',
    linkedConceptIds: ['samkhya-purusa-plurality', 'causation-debates'],
    linkedSuiteIds: ['metaphysics', 'consciousness-studies'],
    primarySource: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 3, 22–25',
    recallAnchor: '25 Tattvas: Puruṣa (neither cause nor effect) + Prakṛti (root cause) + 23 Evolutes.',
  },
  {
    id: 'samkhya-purusa-plurality',
    name: 'Sāṃkhya Proof of Puruṣa Plurality (Puruṣa-Bahutva)',
    tier: 'Intermediate',
    subfield: 'samkhya-yoga',
    definition:
      'Classical Sāṃkhya’s explicit break with Advaita monism: affirming numerically distinct Puruṣas rather than a single universal Self.',
    intuitiveAnalogy:
      'If everyone shared a single audience member in the cosmic theater, everyone would laugh, leave the theater, and die simultaneously.',
    mechanism:
      'Sāṃkhya Kārikā 18 presents three empirical arguments for plural Puruṣas: (1) individual allotment of birth, death, and sensory organs (janma-maraṇa-karaṇānāṃ pratiniyamāt); (2) non-simultaneity of activity (ayugapat-pravṛtteḥ); and (3) differential predominance of the three guṇas across beings (traiguṇya-viparyayāt).',
    nuanceAndEdgeCases:
      'Advaitins object that differences of birth and guṇas pertain strictly to the empirical antaḥkaraṇa (mind-body), leaving pure contentless Puruṣas qualitatively indistinguishable—a Leibnizian challenge Sāṃkhya struggles to answer.',
    argueAndTeachPlaybook:
      'Ask students: "If every Puruṣa is pure contentless consciousness without qualities, what differentiates Puruṣa-A from Puruṣa-B?" That exposes the sharpest bridge from Sāṃkhya to Advaita.',
    linkedConceptIds: ['samkhya-25-tattvas', 'advaita-vivarana-bhamati'],
    linkedSuiteIds: ['metaphysics', 'consciousness-studies'],
    primarySource: 'Īśvarakṛṣṇa, Sāṃkhya Kārikā 18; Vācaspati Miśra, Sāṃkhyatattvakaumudī',
    recallAnchor: 'SK 18: Distinct birth/death, non-simultaneous action, and unequal guṇas -> many Puruṣas.',
  },
  {
    id: 'samkhya-pratibimba-kaivalya',
    name: 'Buddhi-Puruṣa Reflection & Teleological Liberation (Kaivalya)',
    tier: 'Advanced',
    subfield: 'samkhya-yoga',
    definition:
      'How non-interacting Puruṣa and Prakṛti appear to share consciousness and suffering, and how Prakṛti withdraws like a dancer once discriminative discernment (viveka) dawns.',
    intuitiveAnalogy:
      'A red hibiscus beside a clear crystal makes the crystal look red without staining it; similarly, pure Puruṣa illuminates translucent sāttvic buddhi, creating the illusion that consciousness acts or suffers.',
    mechanism:
      'Vācaspati Miśra’s proximity/single-reflection view and Vijñānabhikṣu’s mutual-reflection (anyonyapratibimba) explain cognitive entanglement without violating Puruṣa’s immutability. Once buddhi generates discriminative knowledge ("I am not Prakṛti"), Prakṛti ceases performing for that Puruṣa (SK 59–66), leaving Puruṣa isolated in kaivalya while Prakṛti continues evolving for unliberated Puruṣas.',
    nuanceAndEdgeCases:
      'Notice the paradox in SK 62: strictly speaking, "no Puruṣa is ever bound, liberated, or transmigrates"—it is Prakṛti alone that binds and liberates herself in relation to Puruṣa!',
    argueAndTeachPlaybook:
      'Highlight SK 62 as an astonishingly nuanced twist: Sāṃkhya calls liberation *kaivalya* ("isolation" of Puruṣa from misidentification), yet insists Puruṣa was never literally trapped.',
    linkedConceptIds: ['samkhya-25-tattvas', 'patanjali-klesa-samadhi'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Sāṃkhya Kārikā 19–21, 59–68; Vijñānabhikṣu, Sāṃkhyapravacanabhāṣya 1.99',
    recallAnchor: 'Crystal-hibiscus illusion -> Viveka-khyāti -> Prakṛti withdraws -> Kaivalya.',
  },
  {
    id: 'patanjali-klesa-samadhi',
    name: 'Patañjali’s Five Kleśas, Samprajñāta/Asamprajñāta & Dharmamegha Samādhi',
    tier: 'Intermediate',
    subfield: 'samkhya-yoga',
    definition:
      'Yoga’s diagnostic map of psychological afflictions (kleśas) and the graded ascent from object-supported meditation (samprajñāta) to seedless cessation (nirbīja / asamprajñāta samādhi).',
    intuitiveAnalogy:
      'Weeding a garden requires not only trimming visible leaves (active vṛttis) but roasting dormant roots underground (latent karmic saṃskāras in asamprajñāta samādhi).',
    mechanism:
      'Avidyā (mistaking impermanent/non-self for eternal/Self) breeds asmitā (ego-conflation), rāga (craving), dveṣa (aversion), and abhiniveśa (clinging to bodily survival). Through kriyā-yoga and the eight limbs (aṣṭāṅga), cognitive fluctuations progress from vitarka/vicāra/ānanda/asmitā-focused samprajñāta samādhi to ṛtambharā prajñā (truth-bearing insight) and dharmamegha-samādhi, burning away karmic seeds.',
    nuanceAndEdgeCases:
      'Even samprajñāta samādhi still relies on an object-seed (sabīja) and subtle mental imprints; complete liberation (kaivalya) requires asamprajñāta/nirbīja samādhi where even the subliminal saṃskāras of meditation dissolve.',
    argueAndTeachPlaybook:
      'Distinguish the five vṛttis of YS 1.5–11 (epistemic/cognitive modes, both afflicted and unafflicted) from the five kleśas of YS 2.3 (specifically affective-existential root afflictions).',
    linkedConceptIds: ['samkhya-pratibimba-kaivalya', 'yoga-isvara-parinama'],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology'],
    primarySource: 'Patañjali, Yoga Sūtra 1.17–18, 1.41–51, 2.3–9, 4.29',
    recallAnchor: '5 Kleśas (avidyā root) -> Samprajñāta (sabīja) -> Dharmamegha -> Nirbīja Kaivalya.',
  },
  {
    id: 'yoga-isvara-parinama',
    name: 'Patañjali’s Īśvara & Vyāsa’s Threefold Pariṇāma Theory of Time',
    tier: 'Expert',
    subfield: 'samkhya-yoga',
    definition:
      'Yoga’s non-creator Īśvara (a special untouched Puruṣa) paired with Vyāsa’s sophisticated satkāryavāda analysis of temporal change across characteristic, temporal-mark, and intensity states.',
    intuitiveAnalogy:
      'Gold doesn’t cease existing when reshaped from a ring into a necklace: only its surface form (dharma), present/past/future timestamp (lakṣaṇa), and wear-intensity (avasthā) shift.',
    mechanism:
      'Unlike Nyāya’s cosmic creator, Yoga’s Īśvara (YS 1.24–26) is an eternally unbound Puruṣa untouched by kleśas and karma, serving as prime guru and contemplative anchor (īśvarapraṇidhāna). Meanwhile, YS 3.13–15 explains physical and mental change via three transformations of an enduring substratum (dharmin): dharma-pariṇāma (clay -> pot), lakṣaṇa-pariṇāma (future -> present -> past), and avasthā-pariṇāma (new -> old).',
    nuanceAndEdgeCases:
      'Notice how Vyāsa’s Yoga Bhāṣya 3.13–14 deploys a striking B-theory-like realism about past and future potentialities (like Sarvāstivāda, yet anchored in an enduring Prakṛti-substratum rather than discrete dharmas!).',
    argueAndTeachPlaybook:
      'Use YS 1.24 to shatter the cliché that "Yoga is just Sāṃkhya plus a creator God": Patañjali’s Īśvara does *not* create Prakṛti or distribute karma!',
    linkedConceptIds: ['patanjali-klesa-samadhi', 'buddhist-abhidharma-time'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'Patañjali, Yoga Sūtra 1.24–26, 3.9–15; Vyāsa, Yoga Bhāṣya 3.13–14',
    recallAnchor: 'Yoga Īśvara = untouched Guru-Puruṣa (non-creator); Pariṇāma = dharma, lakṣaṇa, avasthā.',
  },

  // --- PURVA MIMAMSA & PHILOSOPHY OF LANGUAGE (6 concepts) ---
  {
    id: 'mimamsa-bhavana-vidhi',
    name: 'Mīmāṃsā Dharma, Vidhi-Arthavāda Split & Bhāvanā',
    tier: 'Intermediate',
    subfield: 'mimamsa-language',
    definition:
      'Jaimini and Kumārila’s deontic hermeneutics centering Vedic meaning on action-injunctions (vidhi) and productive efficient-force (bhāvanā), treating descriptive narrative statements (arthavāda) as subordinate praises.',
    intuitiveAnalogy:
      'A recipe book’s true core is the imperative verb ("bake at 350°F"); flattering stories about how delicious the pie tastes ("arthavāda") only exist to motivate you to follow the imperative.',
    mechanism:
      'Defining dharma strictly as "that desirable purpose characterized by Vedic injunction" (codanālakṣaṇo ’rtho dharmaḥ), Mīmāṃsā divides texts into vidhi (commands), mantra (liturgical utterances), nāmadheya (proper ritual names), niṣedha (prohibitions), and arthavāda (eulogistic/persuasive prose). Every injunction centers on the verbal optative suffix (-ta/-et), encoding śābdī-bhāvanā (verbal urging) and ārthī-bhāvanā (human purposeful realization).',
    nuanceAndEdgeCases:
      'Vedāntins fiercely contest Mīmāṃsā’s subordination of purely descriptive Upaniṣadic passages ("satyam jñānam anantam brahma") to ritual action—the central hermeneutical battle of Brahmasūtrabhāṣya 1.1.4!',
    argueAndTeachPlaybook:
      'Show why Śaṅkara has to defeat Mīmāṃsā at the start of Brahma Sūtra commentary: if only action-commands are primary, non-dual Brahman-realization cannot be a self-standing truth.',
    linkedConceptIds: ['mimamsa-apurva-nityanaimittika', 'prabhakara-kumarila-semantics'],
    linkedSuiteIds: ['ethics', 'epistemology'],
    primarySource: 'Jaimini, Mīmāṃsā Sūtra 1.1.2, 1.2.1–7; Āpadeva, Mīmāṃsānyāyaprakāśa',
    recallAnchor: 'Mīmāṃsā primacy of verb-command (vidhi/bhāvanā); Upaniṣads downgraded to arthavāda unless Vedānta wins.',
  },
  {
    id: 'mimamsa-apurva-nityanaimittika',
    name: 'Apūrva (Unseen Potency) & Prabhākara vs. Kumārila on Duty',
    tier: 'Advanced',
    subfield: 'mimamsa-language',
    definition:
      'Mīmāṃsā’s non-theistic mechanism linking transient ritual acts to delayed cosmic fruits (apūrva), alongside Prabhākara’s Kant-like categorical "duty for duty’s sake" versus Kumārila’s teleological reward view.',
    intuitiveAnalogy:
      'Like an escrow ledger or deferred credit that survives after a physical transaction closes, apūrva bridges today’s sacrificial act with heaven decades later—without needing a deity watching.',
    mechanism:
      'Because a sacrifice perishes immediately upon completion while heaven comes only after death, Jaimini and Śabara posit apūrva ("unprecedented potency") generated by the act. Prabhākara radicalizes obligatory rituals (nitya-naimittika) into categorical imperatives obeyed purely because they are commanded (kāryatā-jñāna) without desire for personal reward—whereas Kumārila insists human rational action always requires a desired end (prayojana).',
    nuanceAndEdgeCases:
      'Prabhākara’s intrinsic categorical normativity ("do it simply because it is niyoga/duty") presents a striking classical Indian anticipation of Kantian deontology, centuries before Kant.',
    argueAndTeachPlaybook:
      'Pit Prabhākara against Kumārila in seminar: can an action even be initiated psychologically without an envisaged benefit (Kumārila), or does pure normative authority suffice (Prabhākara)?',
    linkedConceptIds: ['mimamsa-bhavana-vidhi', 'prabhakara-triputi-akhyati'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Śabara, Śābarabhāṣya 2.1.5; Śālikanātha, Prakaraṇapañcikā; Kumārila, Tantravārttika',
    recallAnchor: 'Apūrva bridges perished act -> future fruit; Prabhākara = categorical duty, Kumārila = end-directed.',
  },
  {
    id: 'prabhakara-kumarila-semantics',
    name: 'Anvitābhidhānavāda vs. Abhihitānvayavāda & Sentence Conditions',
    tier: 'Advanced',
    subfield: 'mimamsa-language',
    definition:
      'The classic Indian philosophy-of-language debate between sentence-contextualism (Prabhākara) and word-compositionality (Kumārila), bounded by syntactic expectancy, semantic fitness, and proximity.',
    intuitiveAnalogy:
      'Do chess pieces carry fixed meanings first and then join on a board (Kumārila), or does a word like "bring" only acquire concrete meaning inside an action-sentence like "bring the cow" (Prabhākara)?',
    mechanism:
      'For Prabhākara (anvitābhidhānavāda), words denote meanings *already related* to other words in a sentence-act (learned by children watching elders obey commands). For Kumārila (abhihitānvayavāda), words first denote isolated universal concepts independently; those recalled word-meanings then combine via syntactic expectancy (ākāṅkṣā), semantic fitness (yogyatā—blocking "moisten with fire"), and contiguity (āsatti) to yield sentence sense.',
    nuanceAndEdgeCases:
      'Nyāya and Advaita largely side with Kumārila’s compositional abhihitānvayavāda (adding speaker’s/textual purport *tātparya*), while Prabhākara anticipates Wittgensteinian/Fregean context principles.',
    argueAndTeachPlaybook:
      'Use "moisten with fire" (yogyatā failure) and "cow-horse-man-elephant" (ākāṅkṣā failure) to illustrate how all Indian semanticists block nonsense strings.',
    linkedConceptIds: ['bhartrhari-sphota-sabda', 'mimamsa-bhavana-vidhi'],
    linkedSuiteIds: ['logic', 'recent-philosophy'],
    primarySource: 'Śālikanātha, Prakaraṇapañcikā (Vākyārthamātṛkā); Kumārila, Ślokavārttika (Vākyādhikaraṇa)',
    recallAnchor: 'Prabhākara: Anvitābhidhāna (context-first); Kumārila: Abhihitānvaya (words first, then combine via ākāṅkṣā/yogyatā/āsatti).',
  },
  {
    id: 'prabhakara-triputi-akhyati',
    name: 'Prabhākara’s Tripuṭī-Pratyakṣa vs. Kumārila’s Jñātatā (Knownness)',
    tier: 'Expert',
    subfield: 'mimamsa-language',
    definition:
      'Two sharply opposed realist theories of how cognition itself becomes known—and why Prabhākara denies that genuine false cognition ("positive error") even exists.',
    intuitiveAnalogy:
      'When you light a lamp, does the lamp show the pot, the wall, *and* itself simultaneously (Prabhākara’s tripuṭī), or do you only deduce the lamp’s presence by noticing a fresh glow ("knownness") painted onto the pot (Kumārila’s jñātatā)?',
    mechanism:
      'In Prabhākara’s tripuṭī-pratyakṣa, every cognition illuminates three items at once: the object (jñeya), the self-knower (jñātṛ), and itself (jñāna). Consequently, *no* cognition can misrepresent: "this is silver" in front of shell is two unconfused acts (perceiving "this" + remembering "silver") whose *difference* isn’t noticed (akhyāti). Kumārila rejects self-illumination: cognition is an imperceptible act inferred from a relational property produced in the object called "knownness" (jñātatā), while error is misconnecting two real elements (viparītakhyāti).',
    nuanceAndEdgeCases:
      'Notice Kumārila’s cleverness: by locating "knownness" in the external object rather than a second introspection (Nyāya anuvyavasāya), he blocks infinite regress while remaining a strict direct realist!',
    argueAndTeachPlaybook:
      'Contrast the three realist accounts of knowing-that-one-knows: Prabhākara (immediate self-luminosity), Kumārila (inferred from object’s jñātatā), and Nyāya (second-order mental perception anuvyavasāya).',
    linkedConceptIds: ['khyativada-illusion', 'mimamsa-apurva-nityanaimittika'],
    linkedSuiteIds: ['epistemology', 'consciousness-studies'],
    primarySource: 'Kumārila, Ślokavārttika (Śūnyavāda); Prabhākara, Bṛhatī; Prakaraṇapañcikā',
    recallAnchor: 'Prabhākara: tripuṭī (self-luminous) + akhyāti; Kumārila: inferred via jñātatā + viparītakhyāti.',
  },
  {
    id: 'bhartrhari-sphota-sabda',
    name: 'Bhartṛhari’s Śabda-Advaita, Sphoṭa & Three Levels of Speech',
    tier: 'Advanced',
    subfield: 'mimamsa-language',
    definition:
      'The Grammarian-philosopher Bhartṛhari’s linguistic monism identifying ultimate reality with Śabdabrahman and explaining sentence comprehension via the indivisible sphoṭa manifested across progressive cognitive stages.',
    intuitiveAnalogy:
      'A peacock’s variegated plumage lies folded in one potential drop inside the egg yolk (paśyantī), unfolds mentally as structured intention (madhyamā), and bursts into sequential spoken syllables (vaikharī).',
    mechanism:
      'Rejecting the view that a sequence of vanished phonemes can sum into a thought, Bhartṛhari argues that both speaker and hearer possess a timeless holistic meaning-unit (sphoṭa). Sequential sounds (dhvani) merely peel away obscurations until the whole sentence-sphoṭa illuminates awareness in an intuitive flash (pratibhā). Even perception is always language-infused: there is no cognition utterly free of verbal potentiality.',
    nuanceAndEdgeCases:
      'Bhartṛhari’s claim that *all* cognition is penetrated by śabda directly contradicts Diṅnāga’s non-conceptual perception (kalpanāpoḍha)—making them sharp classical adversaries on concept-free awareness.',
    argueAndTeachPlaybook:
      'Highlight Bhartṛhari’s bold anti-empiricist punchline from Vākyapadīya 1.123: "There is no cognition in the world that does not follow language; all knowledge shines as though pierced by word."',
    linkedConceptIds: ['prabhakara-kumarila-semantics', 'dinnaga-dharmakirti-pramana'],
    linkedSuiteIds: ['epistemology', 'aesthetics'],
    primarySource: 'Bhartṛhari, Vākyapadīya 1.1, 1.44–56, 1.123–142',
    recallAnchor: 'Śabdabrahman -> Paśyantī -> Madhyamā -> Vaikharī; Sphoṭa grasped in flash (pratibhā).',
  },
  {
    id: 'kumarila-anupalabdhi-arthapatti',
    name: 'Arthāpatti (Postulation) & Anupalabdhi (Non-Apprehension) Mechanics',
    tier: 'Intermediate',
    subfield: 'mimamsa-language',
    definition:
      'The fifth and sixth Mīmāṃsā/Advaita pramāṇas: explanatory postulation resolving an apparent contradiction between two well-established facts (arthāpatti) and cognitive grasp of absence via appropriate non-perception (anupalabdhi).',
    intuitiveAnalogy:
      '"Devadatta is plump yet never eats by day" forces the hypothesis "he eats at night" (arthāpatti); looking straight at a well-lit bare table and seeing no jar uses capable non-apprehension (yogyānupalabdhi).',
    mechanism:
      'Arthāpatti requires an *epistemic clash* (anupapatti) resolved uniquely by postulating an unseen fact—Bhāṭṭas and Advaitins insist it isn’t deductive inference because there is no smoke-like middle term (liṅga) observed before the conflict. Anupalabdhi yields immediate knowledge of absence provided the absent object *would have been perceived* had it been present (hence failing to see ghosts in pitch dark doesn’t prove absence!).',
    nuanceAndEdgeCases:
      'Nyāya fiercely reduces arthāpatti to disjunctive/negative-concomitance inference (vyatirekyanumāna) and reduces anupalabdhi to direct perception aided by sense-locus contact (viśeṣaṇa-viśeṣya-bhāva).',
    argueAndTeachPlaybook:
      'Test students with "Devadatta is alive and not at home -> Devadatta is outside": show why Mīmāṃsā considers the psychological path (reconciling a conflict) structurally distinct from citing a universal vyāpti.',
    linkedConceptIds: ['astika-nastika-pramana', 'nyaya-avayavin-mereology'],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Kumārila, Ślokavārttika (Arthāpatti & Abhāva); Dharmarāja, Vedāntaparibhāṣā 4–5',
    recallAnchor: 'Arthāpatti = conflict-resolving postulation; Anupalabdhi = yogyānupalabdhi (capable non-perception).',
  },

  // --- VEDANTA TRADITIONS (9 concepts) ---
  {
    id: 'gaudapada-ajativada',
    name: 'Gauḍapāda’s Ajātivāda (Non-Origination) & Dream-Waking Equivalence',
    tier: 'Advanced',
    subfield: 'vedanta-traditions',
    definition:
      'The radical pre-Śaṅkara Advaita doctrine (Māṇḍūkya Kārikā) arguing that nothing is ever truly born or destroyed—empirical waking objects share the same dependent status as dream appearances.',
    intuitiveAnalogy:
      'A whirling firebrand (alātacakra) draws glowing circles in the dark night, yet no circle was ever born, moved, or destroyed outside the single spinning point of fire.',
    mechanism:
      'Analyzing the three states (waking, dream, deep sleep) plus non-dual Turīya, Gauḍapāda turns causal dilemmas (nothing eternal can arise from nothing, nor can non-dual Being truly become many) into Ajātivāda: absolute non-origination. Unlike Śaṅkara, Gauḍapāda explicitly dialogues with Buddhist Yogācāra/Madhyamaka idioms while preserving an eternal non-dual Ātman.',
    nuanceAndEdgeCases:
      'Crucial divergence: Śaṅkara carefully preserves pragmatic distinction between waking (vyāvahārika) and dream (prātibhāsika) based on sublation stability, whereas Gauḍapāda stresses their metaphysical parity as imagined constructions.',
    argueAndTeachPlaybook:
      'Use the firebrand (alātacakra) simile from Book 4 to show how Gauḍapāda preserves non-duality without needing a complicated creation story.',
    linkedConceptIds: ['vedanta-triad', 'advaita-sattatraya-laksana'],
    linkedSuiteIds: ['metaphysics', 'consciousness-studies'],
    primarySource: 'Gauḍapāda, Māṇḍūkya Kārikā 2.1–15, 3.48, 4.47–52',
    recallAnchor: 'Ajātivāda = zero real origination; Alātacakra (firebrand circle) appears without real birth.',
  },
  {
    id: 'advaita-sattatraya-laksana',
    name: 'Advaita Three Tiers of Reality & Bhāgatyāgalakṣaṇā on "Tat Tvam Asi"',
    tier: 'Intermediate',
    subfield: 'vedanta-traditions',
    definition:
      'Śaṅkara’s tri-level sublation hierarchy (prātibhāsika, vyāvahārika, pāramārthika) combined with secondary inclusive-exclusive implication (bhāgatyāgalakṣaṇā) for interpreting identity statements.',
    intuitiveAnalogy:
      'In "This is that Devadatta" (seen today in Boston vs. ten years ago in Delhi), you drop the conflicting spacetime qualifiers ("Boston-today" and "Delhi-then") to affirm the single shared person.',
    mechanism:
      'Phenomena rank by sublating resilience: illusory rope-snakes (prātibhāsika) are sublated by ordinary perception; empirical trees and scriptures (vyāvahārika) govern daily life until sublated by Brahman-knowledge (pāramārthika). To interpret "That thou art" (Tat tvam asi) without literal contradiction (omniscient Īśvara ≠ ignorant jīva), Advaita applies jahad-ajahal-lakṣaṇā (bhāgatyāgalakṣaṇā): discarding contradictory limiting adjuncts (omniscience vs. finitude) to reveal pure undivided Consciousness.',
    nuanceAndEdgeCases:
      'Rāmānuja attacks bhāgatyāgalakṣaṇā as gratuitous, claiming "Tat tvam asi" works via primary grammatical co-ordination (samānādhikaraṇya): God *as indwelling soul of the jīva* is identical with God *as cosmic Creator*.',
    argueAndTeachPlaybook:
      'Compare "This is that Devadatta" (Advaita) vs. "Blue lotus" (Viśiṣṭādvaita samānādhikaraṇya) to show how an entire metaphysical war hinges on Sanskrit grammatical semantics!',
    linkedConceptIds: ['vedanta-triad', 'ramanuja-saptavidha-anupapatti'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Śaṅkara, Upadeśasāhasrī 18; Sadānanda, Vedāntasāra 148–160; Rāmānuja, Śrībhāṣya 1.1.1',
    recallAnchor: 'Sattā-traya (prātibhāsika < vyāvahārika < pāramārthika); "Tat tvam asi" via bhāgatyāgalakṣaṇā.',
  },
  {
    id: 'advaita-vivarana-bhamati',
    name: 'Post-Śaṅkara Advaita Split: Bhāmatī vs. Vivaraṇa (plus Dṛṣṭi-Sṛṣṭi)',
    tier: 'Expert',
    subfield: 'vedanta-traditions',
    definition:
      'The fierce internal Advaita debate over the locus of cosmic ignorance (avidyā), the individuation of jīvas, and whether perception or meditation liberates.',
    intuitiveAnalogy:
      'Are individual souls like sky bounded inside clay pots (Bhāmatī’s avacchedavāda—pots create division, pots hold the fog), or reflections of one sun in wavy ponds (Vivaraṇa’s pratibimbavāda—the sun itself anchors the reflection)?',
    mechanism:
      'Vācaspati Miśra’s Bhāmatī school holds that the *jīva* is the locus (āśraya) of avidyā (avoiding tainting pure Brahman), Brahman is its object (viṣaya), jīvas are plural via limiting mind-adjuncts (avacchedavāda), and meditative reflection (nididhyāsana) converts verbal scriptural insight into direct intuition. Prakāśātman’s Vivaraṇa school argues Brahman itself is both āśraya and viṣaya of avidyā (since jīva presupposes avidyā!), jīva is a reflection (pratibimbavāda), and Upaniṣadic hearing (śravaṇa) alone can trigger immediate non-dual realization (śābdāparokṣa). Later Prakāśānanda radicalized Vivaraṇa into dṛṣṭi-sṛṣṭi-vāda ("seeing *is* creating").',
    nuanceAndEdgeCases:
      'To avoid Rāmānuja’s circularity charge ("if jīva holds avidyā, what created jīva?"), Bhāmatī appeals to beginningless (anādi) mutual alternation like seed and sprout—a move Vivaraṇa regards as logically weaker than grounding avidyā in Brahman without tainting Brahman.',
    argueAndTeachPlaybook:
      'Map the 3 axes of Bhāmatī vs. Vivaraṇa cleanly: (1) locus of avidyā (jīva vs. Brahman), (2) model of jīva (space-in-jar vs. reflection), (3) direct cause of realization (mind/meditation vs. śabda-hearing).',
    linkedConceptIds: ['ramanuja-saptavidha-anupapatti', 'madhusudana-vyasatirtha'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Vācaspati Miśra, Bhāmatī 1.1.1–4; Prakāśātman, Pañcapādikāvivaraṇa; Prakāśānanda, Vedāntasiddhāntamuktāvalī',
    recallAnchor: 'Bhāmatī = jīva-locus, pot-limitation (avaccheda), meditation; Vivaraṇa = Brahman-locus, reflection (pratibimba), śravaṇa.',
  },
  {
    id: 'ramanuja-saptavidha-anupapatti',
    name: 'Rāmānuja’s Seven Objections (Saptavidha-Anupapatti) & Śarīra-Śarīrī',
    tier: 'Advanced',
    subfield: 'vedanta-traditions',
    definition:
      'Rāmānuja’s systematic seven-pronged refutation of Advaita avidyā/māyā paired with his organic metaphysics of conscious souls (cit) and insentient matter (acit) as the real body of Nārāyaṇa-Brahman.',
    intuitiveAnalogy:
      'Calling cosmic ignorance "neither real nor unreal" is like trying to hide an unpayable debt off both sides of the ledger—either pure Brahman suffers ignorance (impossible!) or individual souls suffer it before souls even exist (circular!).',
    mechanism:
      'In the Mahāpūrvapakṣa/Mahāsiddhānta of Śrībhāṣya 1.1.1, Rāmānuja presents seven fatal flaws (saptavidha-anupapatti): (1) Āśraya (no valid locus—neither Brahman nor jīva), (2) Tirodhāna (impossible concealment of self-luminous light), (3) Svarūpa (unintelligible nature neither real nor unreal), (4) Anirvacanīyatva (all cognized things are determinate as real or unreal), (5) Pramāṇa (neither perception, inference, nor scripture establishes positive ignorance), (6) Nivartaka (abstract nirguṇa knowledge cannot dispel concrete avidyā), and (7) Nivṛtti (if jīva stops avidyā, non-dualism fails). He replaces māyā with the śarīra-śarīrī relation: whatever is wholly controlled, supported, and exists for the sake of a supreme conscious principle is its real body.',
    nuanceAndEdgeCases:
      'Critically, Rāmānuja *is* a satkāryavādin (Brahmā-pariṇāma-vādin): acit transforms genuinely as God’s body, yet Brahman’s essential nature (svarūpa) remains changeless and untouched by imperfections!',
    argueAndTeachPlaybook:
      'Walk through the two-horned Locus Dilemma (Āśrayānupapatti) first—it is one of the sharpest analytical refutations in world philosophy.',
    linkedConceptIds: ['advaita-vivarana-bhamati', 'vedanta-triad'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Rāmānuja, Śrībhāṣya 1.1.1 (Saptavidha-anupapatti & Śarīra-bhāva); Vedārthasaṃgraha',
    recallAnchor: '7 Anupapattis (Locus, Concealment, Nature, Indescribability, Proof, Remover, Cessation) -> Śarīra-Śarīrī.',
  },
  {
    id: 'madhva-bheda-visesa-taratamya',
    name: 'Madhva’s Sākṣī, Viśeṣa, Svabhāva-Bheda & Tāratamya',
    tier: 'Advanced',
    subfield: 'vedanta-traditions',
    definition:
      'Dvaita Vedānta’s radical pluralist realism grounding infallible experiential certainty in Sākṣī, internal attributes in viśeṣa, ontological differences in the very essence of things, and intrinsic hierarchy even among liberated souls.',
    intuitiveAnalogy:
      'Why doesn’t "the pot differs from the cloth" need an endless chain of extra relations? Because difference *just is* the essence of the pot itself (dharmi-svarūpa), grasped immediately alongside the pot!',
    mechanism:
      'Rejecting Nyāya’s external relations and Advaita’s illusionism, Madhva holds that difference (bheda) is constitutive of each object (svabhāva-bheda). Inside indivisible Viṣṇu, distinct attributes (knowledge, bliss, power) are distinguished functionally without ontological division via *viśeṣa* (self-differentiating potency). Epistemically, Sākṣī is the intrinsic cognitive witness of the jīva that validates perception, space, time, and even itself infallibly (svataḥ-prāmāṇya). Even in mokṣa, souls retain intrinsic gradation of capacity and bliss (tāratamya) and eternal dependence (asvatantra) on independent (svatantra) Viṣṇu.',
    nuanceAndEdgeCases:
      'Madhva splits reality cleanly into *Svatantra* (independent: Viṣṇu alone) and *Paratantra/Asvatantra* (dependent: Lakṣmī, souls, matter, space-time)—teaching *only* God is ontologically independent while souls remain eternally distinct.',
    argueAndTeachPlaybook:
      'Dispel the confusion that Madhva’s dualism makes souls equal to God: Dvaita means *independent* vs. *dependent* (five eternal differences), never two equal cosmic creators!',
    linkedConceptIds: ['vedanta-triad', 'madhusudana-vyasatirtha'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Madhva, Tattvasaṃkhyāna, Viṣṇutattvanirṇaya; Jayatīrtha, Nyāyasudhā',
    recallAnchor: 'Svatantra vs. Asvatantra; Sākṣī = infallible witness; Viśeṣa = non-divisive attribute distinction; Tāratamya in mokṣa.',
  },
  {
    id: 'madhusudana-vyasatirtha',
    name: 'Vyāsatīrtha’s Nyāyāmṛta vs. Madhusūdana’s Advaitasiddhi',
    tier: 'Expert',
    subfield: 'vedanta-traditions',
    definition:
      'The sixteenth-century summit of Sanskrit dialectical rigor: Dvaita thinker Vyāsatīrtha weaponizing Navya-Nyāya formalism against Advaita mithyātva, followed by Madhusūdana Sarasvatī’s exhaustive defense.',
    intuitiveAnalogy:
      'Think of two grandmasters playing chess using Navya-Nyāya’s strictest formal notation: Vyāsatīrtha writes five exact definitions of "illusoriness" (mithyātva) to show each breaks logic, and Madhusūdana modifies the quantifiers and limitors to restore all five.',
    mechanism:
      'In Nyāyāmṛta, Vyāsatīrtha tests Padmapāda’s, Prakāśātman’s, and Citsukha’s five definitions of mithyātva (e.g., being the locus of absolute absence of both sat and asat; being sublatable by knowledge; being co-located with its absolute absence). He charges that Advaita commits self-contradiction (if the world is absent in Brahman, is that absence real or mithyā?) or collapses into Śūnyavāda. In Advaitasiddhi, Madhusūdana counters using avacchedaka-precision: "non-reality" and "non-unreality" have distinct limitors (avoiding law-of-excluded-middle contradiction), and the *falsity of falsity* (mithyātva-mithyātva) equals the *reality* of the substratum Brahman rather than validating the world!',
    nuanceAndEdgeCases:
      'Notice Madhusūdana’s decisive logical point on double negation: saying "a mirage-water’s unreality is itself unreal (dṛśyatva/mithyā)" does NOT restore real water—it simply reveals the dry desert sand (substratum Brahman)!',
    argueAndTeachPlaybook:
      'Explain Madhusūdana’s "falsity of falsity" move with the shell-silver example: if the *illusion* of silver is itself just empirical appearance, only the underlying shell remains real—not the silver!',
    linkedConceptIds: ['advaita-vivarana-bhamati', 'madhva-bheda-visesa-taratamya', 'navya-nyaya-formalism'],
    linkedSuiteIds: ['logic', 'metaphysics'],
    primarySource: 'Vyāsatīrtha, Nyāyāmṛta (Pañcamithyātvopapatti); Madhusūdana Sarasvatī, Advaitasiddhi',
    recallAnchor: '5 definitions of mithyātva tested via Navya-Nyāya limitors; "falsity of falsity" returns to substratum.',
  },
  {
    id: 'bhedabheda-traditions',
    name: 'Bhedābheda Traditions: Bhāskara, Nimbārka & Acintyabhedābheda',
    tier: 'Intermediate',
    subfield: 'vedanta-traditions',
    definition:
      'The mediating Vedānta family holding that individual souls (jīvas) and the cosmos are simultaneously *different* and *non-different* from Brahman—neither sheer Advaita identity nor sheer Dvaita separation.',
    intuitiveAnalogy:
      'Ocean and waves (Bhāskara), sun and sunbeams (Nimbārka), or fire and its burning heat-power (Gauḍīya Acintyabhedābheda): you can neither sever them into two things nor collapse them into flat sameness.',
    mechanism:
      'Bhāskara’s *Aupādhika Bhedābheda* teaches that non-difference (abheda) is natural while difference (bheda) arises from real—not illusory—limiting adjuncts (upādhis), dissolving upon mokṣa. Nimbārka’s *Svābhāvika Bhedābheda* insists both difference and non-difference are equally natural and eternal (even in liberation). Jīva Gosvāmin and Baladeva Vidyābhūṣaṇa’s *Acintyabhedābheda* treats souls and matter as real energies (śaktis: jīva-śakti and māyā-śakti) of Kṛṣṇa whose simultaneous unity and distinction from the energetic possessor (śaktimān) transcends discursive logic (acintya).',
    nuanceAndEdgeCases:
      'Advaitins and Dvaitins both attack Bhedābheda for supposedly violating non-contradiction (how can X be both identical and different from Y in the same respect?); Nimbārka and Jīva Gosvāmin reply using substance-attribute/power relations.',
    argueAndTeachPlaybook:
      'Remind learners that Śaṅkara himself fought against early Bhedābhedavādins (like Bhartṛprapañca) before Rāmānuja and Madhva ever wrote!',
    linkedConceptIds: ['vedanta-triad', 'gaudiya-acintya-shaiva-siddhanta'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Bhāskara, Brahmasūtrabhāṣya 2.1.14; Nimbārka, Daśaślokī; Jīva Gosvāmin, Paramātmasandarbha',
    recallAnchor: 'Bhāskara (upādhi-based, abheda higher) vs. Nimbārka (both natural/eternal) vs. Gauḍīya (inconceivable śakti-śaktimān).',
  },
  {
    id: 'vallabha-suddhadvaita',
    name: 'Vallabha’s Śuddhādvaita (Pure Non-Dualism) & Puṣṭimārga',
    tier: 'Intermediate',
    subfield: 'vedanta-traditions',
    definition:
      'Vallabhācārya’s "pure non-dualism" affirming that the entire world is literally Brahman (free of māyā-illusion) through non-modified transformation (avikṛta-pariṇāma) and divine grace (puṣṭi).',
    intuitiveAnalogy:
      'Gold stays pure gold whether shaped into an earring or a bracelet: Brahman becomes the cosmos while remaining wholly uncorrupted and untouched by māyā.',
    mechanism:
      'Rejecting Śaṅkara’s māyā as a "contamination" of non-dualism (hence calling his own view *śuddha* advaita—"pure" non-dualism unmixed with māyā), Vallabha distinguishes the real world (jagat, created by Kṛṣṇa’s sat-cit-ānanda manifestation with cit/ānanda veiled) from *saṃsāra* (ego-centric delusion of ownership superimposed by jīvas). Liberation unfolds through Puṣṭi (selfless divine grace) rather than bare ascetic renunciation.',
    nuanceAndEdgeCases:
      'Notice the sharp contrast: for Śaṅkara, the *world* (jagat) is mithyā; for Vallabha, *jagat* is Satya (real manifestation of Brahman), and only *saṃsāra* (deluded "I and mine") is false!',
    argueAndTeachPlaybook:
      'Emphasize the crucial terminological twist: "Pure Non-Dualism" (Śuddhādvaita) means "Advaita *purged of Māyā*"—affirming the world’s reality rather than denying it.',
    linkedConceptIds: ['vedanta-triad', 'bhedabheda-traditions'],
    linkedSuiteIds: ['metaphysics', 'axiology'],
    primarySource: 'Vallabha, Aṇubhāṣya 1.1.1, 2.1.14; Tattvārthadīpanibandha',
    recallAnchor: 'Śuddhādvaita = Advaita without Māyā; Jagat = real (avikṛta-pariṇāma), Saṃsāra = false ego-overlay.',
  },
  {
    id: 'sriharsa-khandana',
    name: 'Śrīharṣa’s Khaṇḍanakhaṇḍakhādya & Negative Dialectic (Vitaṇḍā)',
    tier: 'Expert',
    subfield: 'vedanta-traditions',
    definition:
      'The twelfth-century Advaitin’s masterwork of pure refutation (vitaṇḍā) systematically dismantling every Nyāya definition of pramāṇa, padārtha, and relation without putting forward a positive realist counter-system.',
    intuitiveAnalogy:
      'Like a master locksmith walking into a rival’s vault and picking every single lock using only the rival’s own rules—never needing to build a competing vault.',
    mechanism:
      'Confronting Udayana’s objection that a debater must first presuppose valid pramāṇas (leading to self-refutation if you doubt pramāṇas), Śrīharṣa defends pure *vitaṇḍā*: conventional debate proceeds by shared empirical agreement (vyāvahārika) without requiring ultimate reality (sat) of pramāṇas. He then applies rigorous dilemmas to Nyāya definitions of *pramā* (valid cognition), *vyāpti*, *cause*, and *difference* (bheda)—showing bheda either collapses into its relata, into mutual absence, or triggers an infinite regress.',
    nuanceAndEdgeCases:
      'Scholars frequently highlight the astonishing structural kinship between Śrīharṣa’s *Khaṇḍana* and Nāgārjuna’s *Vigrahavyāvartanī*—yet Śrīharṣa preserves one non-dual self-luminous reality (svaprakāśa Brahman) untouched by conceptual demolition.',
    argueAndTeachPlaybook:
      'Use Śrīharṣa to link Madhyamaka and Advaita cleanly: same destructive vitaṇḍā scalpel against Nyāya definitions, different ultimate endpoint (non-dual consciousness vs. emptiness of all svabhāva).',
    linkedConceptIds: ['nyaya-sixteen-padarthas', 'madhusudana-vyasatirtha', 'prasangika-svatantrika'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Śrīharṣa, Khaṇḍanakhaṇḍakhādya (Prastāvanā & Pramālakṣaṇakhaṇḍana)',
    recallAnchor: 'Śrīharṣa uses Nyāya-style vitaṇḍā to dissolve all realist definitions; empirical rules suffice for debate.',
  },

  // --- BUDDHIST SCHOOLS (8 concepts) ---
  {
    id: 'buddhist-abhidharma-time',
    name: 'Sarvāstivāda Tri-Temporal Dharmas vs. Sautrāntika Presentism',
    tier: 'Advanced',
    subfield: 'buddhist-schools',
    definition:
      'The fierce Abhidharma rift over whether past and future dharmas genuinely exist with enduring intrinsic nature (dravyasat) or whether only momentary present conditioned events exist.',
    intuitiveAnalogy:
      'Does a railway carriage exist in the yard before arriving at the station and after passing it (Sarvāstivāda), or does only the single flash currently lighting up the station exist, carrying forward residual momentum (Sautrāntika)?',
    mechanism:
      'Vaibhāṣika-Sarvāstivāda asserts "everything exists" (sarvam asti) across past, present, and future because past karma bears present fruit and consciousness requires an existing intentional object; a dharma’s *svabhāva* endures while its causal *kāritra* (activity) manifests only in the present. Vasubandhu’s Sautrāntika critique (Abhidharmakośabhāṣya Ch. 5) shreds this as crypto-eternalism: only present momentary dharmas exist, while past karmic deeds leave non-substantial dispositional "seeds" (bīja) in the mental continuum (saṃtāna).',
    nuanceAndEdgeCases:
      'Sarvāstivāda’s distinction between *dravyasat* (irreducible atomic dharma) and *prajñaptisat* (conceptual composite like a chariot or person) becomes the exact target of Nāgārjuna’s Mahāyāna critique of svabhāva!',
    argueAndTeachPlaybook:
      'Show how Vasubandhu’s own journey in the *Abhidharmakośabhāṣya*—using Sautrāntika seeds (bīja) to refute Sarvāstivāda—paved the direct bridge to his Yogācāra *ālayavijñāna*!',
    linkedConceptIds: ['yogacara-alayavijnana-trisvabhava', 'nagarjuna-sunyata'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'Vasubandhu, Abhidharmakośabhāṣya 5.25–27 & 2.36 (Bīja)',
    recallAnchor: 'Sarvāstivāda: past/present/future dharmas exist (svabhāva vs. kāritra); Sautrāntika: present only + karmic seeds.',
  },
  {
    id: 'abhidharma-pudgalavada-critique',
    name: 'Pudgalavāda "Person" Debate & Vasubandhu’s Chariot Reduction',
    tier: 'Intermediate',
    subfield: 'buddhist-schools',
    definition:
      'The intra-Buddhist controversy over the Vātsīputrīya/Sāṃmitīya claim that the "person" (pudgala) is neither identical with nor wholly different from the five aggregates, and Vasubandhu’s systematic refutation.',
    intuitiveAnalogy:
      'Like trying to claim "fire" is neither identical with nor separate from the burning fuel logs—helpful as a loose metaphor, yet incoherent if treated as a real extra ontological entity.',
    mechanism:
      'To preserve moral accountability, memory, and the "burden-bearer" sūtra without reverting to Vedic Ātman, Pudgalavādins posited an indescribable *pudgala* in dependence on the five skandhas. In *Abhidharmakośabhāṣya* Chapter 9 (*Pudgalaviniścaya*), Vasubandhu forces a fork: either the pudgala is a conceptual designation (*prajñaptisat*, like milk or a chariot, reducing to aggregates) or a real substance (*dravyasat*, contradicting anātman and lacking any causal efficacy).',
    nuanceAndEdgeCases:
      'Modern scholarship notes Pudgalavāda represented a huge portion of historical Indian monastic Buddhism before disappearing—making it essential for appreciating why anātman required fierce philosophical defense even *inside* Buddhism.',
    argueAndTeachPlaybook:
      'Contrast Milinda’s famous chariot dialogue (Nāgasena) with Vasubandhu’s Ch. 9: explain how Nāgasena’s reductionism becomes canonical against Pudgalavāda.',
    linkedConceptIds: ['buddhist-abhidharma-time', 'dinnaga-dharmakirti-pramana'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Vasubandhu, Abhidharmakośabhāṣya Ch. 9 (Pudgalaviniścaya); Milindapañha 2.1.1',
    recallAnchor: 'Pudgala (neither same nor different from skandhas) -> Vasubandhu fork: conceptual label (prajñapti) or crypto-ātman.',
  },
  {
    id: 'prasangika-svatantrika',
    name: 'Prāsaṅgika vs. Svātantrika Madhyamaka Methodology',
    tier: 'Expert',
    subfield: 'buddhist-schools',
    definition:
      'The central Madhyamaka schism between Bhāviveka/Śāntarakṣita’s use of autonomous formal syllogisms at the conventional level and Buddhapālita/Candrakīrti’s strict reliance on internal reductio (prasaṅga).',
    intuitiveAnalogy:
      'If a realist insists on debating property lines in a mirage, Svātantrika draws up an independent conventional survey map both sides share; Prāsaṅgika refuses to co-sign *any* survey map and just exposes contradictions in the realist’s own deeds.',
    mechanism:
      'Bhāviveka criticizes Buddhapālita for merely pointing out absurdities (prasaṅga) without offering a properly structured Diṅnāga-style inference (svatantrānumāna) establishing emptiness conventionally ("ultimately, internal sense bases do not arise from themselves, because they exist, like consciousness"). Candrakīrti (Prasannapadā 1) fires back: an autonomous syllogism requires a subject (pakṣa) and reason (hetu) mutually established by common intrinsic nature—which a Mādhyamika rejects! Thus only *prasaṅga* (arguments drawing absurd consequences solely from the opponent’s own premises) remains consistent.',
    nuanceAndEdgeCases:
      'Later Tibetan doxography further characterizes Śāntarakṣita and Kamalaśīla as *Yogācāra-Svātantrika-Mādhyamikas* because they adopt Yogācāra mind-only conventionally while holding Madhyamaka emptiness ultimately.',
    argueAndTeachPlaybook:
      'Show how the Svātantrika-Prāsaṅgika debate turns directly on whether *conventional truth* (saṃvṛti) needs a constructive epistemological foundation (Diṅnāga) or pure worldly convention (lokaprasiddha).',
    linkedConceptIds: ['nagarjuna-sunyata', 'santarakṣita-madhyamakalamkara'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Candrakīrti, Prasannapadā Ch. 1; Bhāviveka, Prajñāpradīpa & Tarkajvālā',
    recallAnchor: 'Bhāviveka (Svātantrika) = autonomous syllogism conventionally; Candrakīrti (Prāsaṅgika) = opponent’s-premise prasaṅga only.',
  },
  {
    id: 'santarakṣita-madhyamakalamkara',
    name: 'Śāntarakṣita’s "Neither One Nor Many" & Yogācāra-Madhyamaka Synthesis',
    tier: 'Expert',
    subfield: 'buddhist-schools',
    definition:
      'The monumental eighth-century synthesis (Madhyamakālaṃkāra & Tattvasaṃgraha) proving the emptiness of all entities via the "neither one nor many" inference while organizing reality into ascending levels of conventional analysis.',
    intuitiveAnalogy:
      'Think of a philosophical climbing ladder: first climb past physical atoms into Yogācāra mind-only as a cleaner conventional model, then drop even the mind’s intrinsic unity via "neither one nor many" to arrive at Madhyamaka.',
    mechanism:
      'Śāntarakṣita’s signature inference (*ekānekaviyogahetu*) argues: any putative real entity with intrinsic nature must be either genuinely partless (one) or a composite of real ones (many). Partless physical atoms cannot join spatial neighbors without having sides (hence parts!), and unitary consciousness cannot reflect variegated objects without internal plurality; since neither genuine one nor genuine many holds, all entities lack svabhāva.',
    nuanceAndEdgeCases:
      'Śāntarakṣita and his disciple Kamalaśīla also defended gradual cultivation of analytical insight alongside calm abiding against Moheyan’s sudden-enlightenment position at the famous Samye (Bsam yas) debate.',
    argueAndTeachPlaybook:
      'Walk students through the spatial-contact paradox of partless atoms (borrowed from Vasubandhu’s Viṃśatikā 12–14): if six atoms touch a central atom from six directions, the central atom either has six facets (not one!) or collapses into a single point (no macroscopic bulk!).',
    linkedConceptIds: ['prasangika-svatantrika', 'yogacara-alayavijnana-trisvabhava'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra 1, 11–62 & Tattvasaṃgraha; Kamalaśīla, Bhāvanākrama',
    recallAnchor: 'Neither truly one nor truly many -> no svabhāva; Yogācāra conventionally, Madhyamaka ultimately.',
  },
  {
    id: 'yogacara-alayavijnana-trisvabhava',
    name: 'Yogācāra Ālayavijñāna, Kliṣṭamanas, Trisvabhāva & Vasubandhu’s Viṃśatikā',
    tier: 'Intermediate',
    subfield: 'buddhist-schools',
    definition:
      'The mature Yogācāra architecture replacing external matter with eight modes of consciousness, three natures of experience, and a fourfold defense of mind-only against naive realism.',
    intuitiveAnalogy:
      'In a dream, one mind appears split into a frightened dreamer and a charging tiger; awakening (āśraya-parāvṛtti) doesn’t destroy experience’s causal stream—it stops projecting the tiger as an external alien object.',
    mechanism:
      'Vasubandhu’s *Viṃśatikā* answers four realist objections (spatiotemporal regularity, intersubjectivity via collective karma—like hungry ghosts seeing a river of pus, real causal efficacy like wet dreams, and karmic consequence) before dismantling physical atoms via mereology. In *Triṃśikā*, eight consciousnesses (5 senses, manovijñāna, self-grasping kliṣṭamanas, and karmic storehouse ālayavijñāna) manifest through the *Trisvabhāva*: imagined duality (*parikalpita*) superimposed upon dependent mental flow (*paratantra*), whose realized non-duality is *pariniṣpanna*.',
    nuanceAndEdgeCases:
      'Critical distinction from Berkeleyan idealism: Yogācāra does NOT posit a permanent spiritual substance or Creator God sustaining ideas; even *ālayavijñāna* is a momentary, selflessly changing stream overturned at Buddhahood (*āśraya-parāvṛtti*)!',
    argueAndTeachPlaybook:
      'Use Vasubandhu’s "shared collective karma" example (hungry ghosts, humans, and deities perceiving the same river differently) to explain intersubjective regularity without an external physical substratum.',
    linkedConceptIds: ['buddhist-abhidharma-time', 'yogacara-sakara-nirakara'],
    linkedSuiteIds: ['philosophy-of-mind', 'phenomenology'],
    primarySource: 'Vasubandhu, Viṃśatikā 1–17 & Triṃśikā 1–30',
    recallAnchor: '8 vijñānas (ālaya + kliṣṭamanas); Trisvabhāva: Pariniṣpanna = Paratantra emptied of Parikalpita.',
  },
  {
    id: 'yogacara-sakara-nirakara',
    name: 'Sākāravāda vs. Nirākāravāda & Sahopalambhaniyama',
    tier: 'Expert',
    subfield: 'buddhist-schools',
    definition:
      'The advanced Buddhist epistemological debate over whether consciousness intrinsically bears phenomenal images (ākāra) and Dharmakīrti’s proof that blue and the awareness of blue are non-dual.',
    intuitiveAnalogy:
      'Is awareness like a stained-glass window carrying colored patterns inside itself (Sākāra), or a spotless crystal pane that has no intrinsic shape of its own and merely makes superimposed error visible (Nirākāra)?',
    mechanism:
      'Dharmakīrti (Pramāṇaviniścaya 1.54) formulates *sahopalambhaniyama* ("rule of invariant simultaneous apprehension"): blue and the consciousness of blue are invariably experienced together; therefore, like two moons in double vision, they are not two distinct realities (external object vs. internal mind). *Sākāravādins* (Dharmakīrti, Ratnākaraśānti) hold phenomenal forms (*ākāra*) belong authentically to non-dual *paratantra* awareness; *Nirākāravādins* treat *ākāra* as purely unreal *parikalpita* superimpositions upon featureless non-dual gnosis.',
    nuanceAndEdgeCases:
      'Notice how Nyāya-realists (Udayana) and Mīmāṃsakas turn *sahopalambhaniyama* upside down: experiencing A and B together shows they are causally correlated as distinct subject and object, not numerically identical!',
    argueAndTeachPlaybook:
      'Compare Dharmakīrti’s *sahopalambhaniyama* directly with Berkeley’s Master Argument and phenomenological intentionality (noesis-noema correlation).',
    linkedConceptIds: ['yogacara-alayavijnana-trisvabhava', 'dharmakirti-trairupya-svasamvedana'],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology'],
    primarySource: 'Dharmakīrti, Pramāṇaviniścaya 1.54 & Pramāṇavārttika 3; Ratnākaraśānti vs. Jñānaśrīmitra',
    recallAnchor: 'Sahopalambhaniyama: blue & awareness of blue never appear apart -> non-dual; Sākāra (real image) vs. Nirākāra (empty crystal).',
  },
  {
    id: 'dharmakirti-trairupya-svasamvedana',
    name: 'Dharmakīrti’s Trairūpya, Three Valid Hetus & Svasaṃvedana',
    tier: 'Expert',
    subfield: 'buddhist-schools',
    definition:
      'Dharmakīrti’s strict tightening of inference via three logical marks, reducing all valid concomitance (vyāpti) to identity, causation, or non-perception, alongside reflexive self-awareness (svasaṃvedana).',
    intuitiveAnalogy:
      'Unlike Nyāya’s inductive checking of endless positive examples, Dharmakīrti demands a *structural anchor* (svabhāva-pratibandha): either B is causally born from A (smoke from fire) or B is already contained in A’s concept (oak -> tree).',
    mechanism:
      'A valid reason (hetu) satisfies the *trairūpya*: (1) presence in the subject (pakṣadharmatva), (2) presence in at least some similar instances (sapakṣa), and (3) *complete absence* in all dissimilar instances (vipakṣa). Concomitance holds strictly under only three marks: *kārya-hetu* (effect -> cause: smoke -> fire), *svabhāva-hetu* (essential identity: śiṃśapā -> tree), and *anupalabdhi-hetu* (non-perception of a perceptible thing -> absence). Meanwhile, every cognition knows itself immediately via non-conceptual reflexive awareness (*svasaṃvedana*) to block infinite regress.',
    nuanceAndEdgeCases:
      'Prāsaṅgika Madhyamaka (Candrakīrti and Śāntideva in *Bodhicaryāvatāra* 9.18–25) sharply *rejects* svasaṃvedana ("a sword blade cannot cut itself!"), arguing reflexive awareness re-smuggles intrinsic svabhāva.',
    argueAndTeachPlaybook:
      'Present Dharmakīrti’s 3-hetu classification as an anti-Humean masterstroke: if you cannot reduce your inference to causation, conceptual inclusion, or perceptible non-apprehension, it’s mere guesswork!',
    linkedConceptIds: ['dinnaga-dharmakirti-pramana', 'yogacara-sakara-nirakara'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Dharmakīrti, Nyāyabindu 1–2 & Pramāṇavārttika 1, 3; Śāntideva, Bodhicaryāvatāra 9.18–25',
    recallAnchor: 'Trairūpya + 3 Hetus (Svabhāva, Kārya, Anupalabdhi) + Svasaṃvedana (critiqued by Śāntideva).',
  },
  {
    id: 'kasmira-anattavada-dependent-origination',
    name: 'Twelvefold Pratītyasamutpāda, Four Noble Truths & Two Nirvāṇas',
    tier: 'Basic',
    subfield: 'buddhist-schools',
    definition:
      'Early Pāli and Abhidharma analysis of how ignorance drives twelve interdependent causal links (nidānas) of suffering, and the distinction between nirvāṇa with and without remaining aggregates.',
    intuitiveAnalogy:
      'A ring of twelve interlocking dominoes with no first mover outside the ring: break ignorance or craving at the pivot, and the entire chain of rebirth-suffering halts.',
    mechanism:
      'In the canonical nidāna chain (ignorance -> volitional formations -> consciousness -> name-and-form -> six sense bases -> contact -> feeling -> craving -> clinging -> becoming -> birth -> aging-death), moral-psychological conditioning replaces an eternal soul. Liberation distinguishes *sopadhiśeṣa-nirvāṇa* (liberation while five aggregates continue until death) from *nirupadhiśeṣa/parinirvāṇa* (extinction without remainder of aggregates).',
    nuanceAndEdgeCases:
      'Early Buddhism explicitly rejects the *avyākata* (unanswered questions, e.g., whether the Tathāgata exists after death) as ill-posed categories, just as a fire that goes out cannot be said to have gone north, south, east, or west (Aggivacchagotta Sutta).',
    argueAndTeachPlaybook:
      'Warn against reading nirvāṇa as either annihilationism (ucchedavāda) or an eternal cosmic soul-heaven (śāśvatavāda); cite the Aggivacchagotta fire-extinction simile.',
    linkedConceptIds: ['nagarjuna-sunyata', 'abhidharma-pudgalavada-critique'],
    linkedSuiteIds: ['metaphysics', 'ethics'],
    primarySource: 'Saṃyutta Nikāya 12.1 (Paṭiccasamuppāda); Majjhima Nikāya 72 (Aggivacchagotta); Itivuttaka 44',
    recallAnchor: '12 Nidānas (no creator/ātman); Sopadhiśeṣa vs. Nirupadhiśeṣa; Aggivacchagotta fire simile.',
  },

  // --- JAIN ANEKANTAVADA, CARVAKA & AJIVIKA (6 concepts) ---
  {
    id: 'jain-tattvas-dravya-pudgala',
    name: 'Jain Ontology: Six Dravyas, Nine Tattvas & Material Karma (Pudgala)',
    tier: 'Basic',
    subfield: 'jain-heterodox',
    definition:
      'Jainism’s pluralist realism of eternal uncreated substances (dravyas), nine soteriological categories (tattvas), and unique conception of karma as physical micro-matter adhering to the soul.',
    intuitiveAnalogy:
      'Imagine a luminous lightbulb (pure jīva) coated with layers of fine dust (pudgala karmic particles) attracted by sticky passions (kaṣāyas); ethical restraint stops new dust (saṃvara) and austerity burns off old dust (nirjarā).',
    mechanism:
      'Unlike Buddhism and Advaita, Jainism treats the universe as eternal and uncreated (rejecting an omnipotent creator Īśvara), composed of six eternal dravyas: infinite jīvas (souls), pudgala (matter), dharma (principle of motion), adharma (principle of rest), ākāśa (space), and kāla (time). Every substance blends permanence-in-substance (*utpāda-vyaya-dhrauvya*) with origination and passing-away of modes (*paryāya*).',
    nuanceAndEdgeCases:
      'Watch the massive terminological false friend: in Jainism, *dharma* and *adharma* are cosmic physical-medium substances enabling motion and rest—NOT moral righteousness and sin!',
    argueAndTeachPlaybook:
      'Contrast Jain *material* karma (*pudgala* sticking to an eternal *jīva*) with Buddhist *intentional* karma (*cetanā* conditioning a selfless stream) and Nyāya *adṛṣṭa*.',
    linkedConceptIds: ['jain-anekanta-syadvada', 'jain-nayavada-saptabhangi'],
    linkedSuiteIds: ['metaphysics', 'ethics'],
    primarySource: 'Umāsvāti, Tattvārtha Sūtra 1.4, 5.1–3, 5.29–30, 8.1–3',
    recallAnchor: '6 Dravyas (dharma=motion, adharma=rest!); Utpāda-vyaya-dhrauvya; Material karma (pudgala).',
  },
  {
    id: 'jain-nayavada-saptabhangi',
    name: 'Jain Nayavāda (Seven Standpoints) & Saptabhaṅgī Logic',
    tier: 'Advanced',
    subfield: 'jain-heterodox',
    definition:
      'The complete logical architecture pairing perspectival analysis (seven nayas from non-distinguished to momentary grammatical sense) with the sevenfold conditional truth-values of syādvāda.',
    intuitiveAnalogy:
      'A gold coin melted into a gold ring is *identical* as gold (*dravyāstika naya*), *different* in shape (*paryāyāstika naya*), and *both sequentially* or *inexpressible simultaneously*—none being false when properly qualified.',
    mechanism:
      'The seven nayas range from substance-focused (*naigama, saṃgraha, vyavahāra*) to mode-focused (*ṛjusūtra, śabda, samabhirūḍha, evambhūta*). Building on three primitive operators—assertion (asti), negation (nāsti), and simultaneous inexpressibility (avaktavya)—Saptabhaṅgī generates exactly seven non-redundant combinations prefixed by *syāt* ("relative to substance, place, time, and mode"): (1) is, (2) is-not, (3) is & is-not (sequentially), (4) is inexpressible (simultaneously), (5) is & inexpressible, (6) is-not & inexpressible, (7) is, is-not & inexpressible.',
    nuanceAndEdgeCases:
      'Unlike Madhyamaka’s negative *catuṣkoṭi* (which rejects all four options of svabhāva), Jain *saptabhaṅgī* affirms all seven modes *conditionally* under specified perspectives—avoiding logical explosion by parameterizing predicates.',
    argueAndTeachPlaybook:
      'Ask students: why *seven* predicates instead of eight? Because 2³ − 1 = 7 non-empty subsets of `{+, −, ±_simultaneous}`!',
    linkedConceptIds: ['jain-anekanta-syadvada', 'jain-tattvas-dravya-pudgala'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Malliṣeṇa, Syādvādamañjarī 23; Samantabhadra, Āptamīmāṃsā; Umāsvāti, Tattvārtha Sūtra 1.33',
    recallAnchor: '7 Nayas (dravya -> mode -> strict verb); Saptabhaṅgī = 7 non-empty combinations of asti, nāsti, avaktavya.',
  },
  {
    id: 'kundakunda-niscaya-vyavahara',
    name: 'Kundakunda’s Niścaya vs. Vyavahāra Naya & Kevalajñāna',
    tier: 'Expert',
    subfield: 'jain-heterodox',
    definition:
      'The Digambara Jain master Kundakunda’s radical soteriological distinction between conventional standpoint (vyavahāra-naya) and ultimate self-perspective (niścaya-naya), alongside omniscience without external instruments (kevalajñāna).',
    intuitiveAnalogy:
      'Conventional speech says "the king owns the palace and wears karmic armor"; ultimate perspective looks straight at the pure crystal soul itself, which in its intrinsic nature is pure awareness untouched by matter.',
    mechanism:
      'In *Samayasāra*, Kundakunda deploys a two-truths lens inside Jainism: from *vyavahāra-naya*, the soul binds material karma, speaks, and performs vows; from *niścaya-naya* (ultimate pure standpoint), the soul’s essential nature is pure knowledge (*jñāna-mātra*) distinct from non-soul (*ajīva*). Once all knowledge-obscuring (*jñānāvaraṇīya*) karmas shed, the soul does not "use" sense organs—it mirrors all substances across all times directly via *kevalajñāna* (omniscience).',
    nuanceAndEdgeCases:
      'Crucially, unlike Advaita, Kundakunda does *not* collapse plural souls into one Brahman: even at the *niścaya* level, every liberated *jīva* remains a numerically distinct, non-creator pure consciousness!',
    argueAndTeachPlaybook:
      'Compare Kundakunda’s *niścaya/vyavahāra* directly with Nāgārjuna’s *paramārtha/saṃvṛti* and Śaṅkara’s *pāramārthika/vyāvahārika*—highlighting how three rival Indian traditions converge on two-level epistemic stratification.',
    linkedConceptIds: ['jain-tattvas-dravya-pudgala', 'nagarjuna-sunyata'],
    linkedSuiteIds: ['epistemology', 'metaphysics'],
    primarySource: 'Kundakunda, Samayasāra 1–14, 272; Pravacanasāra 1',
    recallAnchor: 'Kundakunda: Vyavahāra (karma-bound) vs. Niścaya (pure jīva); Kevalajñāna = direct non-sensory omniscience.',
  },
  {
    id: 'carvaka-bhutacaitanya-purandara',
    name: 'Cārvāka Bhūtacaitanyavāda, Ethics & Purandara’s Concession',
    tier: 'Basic',
    subfield: 'jain-heterodox',
    definition:
      'Lokāyata materialism’s emergentist account of consciousness from four physical elements, its rejection of rebirth/caste/ritual, and later Cārvāka thinker Purandara’s pragmatic allowance of ordinary worldly inference.',
    intuitiveAnalogy:
      'Mix dry rice flour, jaggery, and yeast—individually non-intoxicating—and fermentation suddenly produces intoxicating liquor; similarly, four non-conscious physical elements combined in a living body generate consciousness.',
    mechanism:
      'Denying any immaterial ātman or unseen cosmic adṛṣṭa, Cārvāka grounds consciousness in specific physiological organization (*bhūtacaitanyavāda* / *dehātmavāda*), which dissolves completely at bodily death. Later sophisticated Cārvākas like Purandara distinguish *laukika* (worldly empirical) inference—e.g., inferring fire from observed smoke based on repeated everyday observation—from *alaukika* (transcendent) inference about heaven, karma, or God, permitting the former pragmatically while barring the latter.',
    nuanceAndEdgeCases:
      'Popular polemics (like Mādhava’s *Sarvadarśanasaṃgraha*) caricature Cārvāka as "borrow money to drink ghee"; authentic fragments (e.g., Bṛhaspati/Purandara/Kambalāśvatara) reveal serious anti-priestly egalitarians defending rational naturalism and bodily dignity.',
    argueAndTeachPlaybook:
      'Show students how *bhūtacaitanyavāda* anticipates modern physicalist emergence, while Purandara anticipates Hume’s naturalistic distinction between everyday custom and transcendent metaphysics!',
    linkedConceptIds: ['astika-nastika-pramana', 'jayarasi-tattvopaplavasimha'],
    linkedSuiteIds: ['philosophy-of-mind', 'epistemology'],
    primarySource: 'Mādhavācārya, Sarvadarśanasaṃgraha Ch. 1; Kamalaśīla, Tattvasaṃgrahapañjikā (citing Purandara)',
    recallAnchor: 'Bhūtacaitanya (fermented-liquor emergence); Purandara allows worldly (laukika) inference, bans transcendent (alaukika).',
  },
  {
    id: 'jayarasi-tattvopaplavasimha',
    name: 'Jayarāśi Bhaṭṭa’s Tattvopaplavasiṃha (Radical Skepticism)',
    tier: 'Expert',
    subfield: 'jain-heterodox',
    definition:
      'The eighth-century heterodox masterpiece ("The Lion of the Destruction of All Principles") dismantling *every* school’s pramāṇa theory—including Cārvāka’s own perception—into self-consistent skeptical silence.',
    intuitiveAnalogy:
      'Like a demolition engineer who shows that even the concrete foundation of the "empiricist-only" house cannot support a single formal definition of non-erroneous perception.',
    mechanism:
      'While traditionally linked to Lokāyata, Jayarāśi argues that if any epistemic criterion (*pramāṇa-lakṣaṇa*)—whether Nyāya’s *avyabhicāri* (non-erroneous), Dharmakīrti’s *kalpanāpoḍha abhrānta*, or Mīmāṃsā’s *svataḥ-prāmāṇya*—is scrutinized rigorously, every definition begs the question or fails on circularity and regress. Once all metaphysical categories (*tattvas*) collapse (*upaplava*), ordinary practical life (*lokavyavahāra*) continues comfortably without dogmatic foundations ("when categories are destroyed, all everyday practices succeed effortlessly").',
    nuanceAndEdgeCases:
      'Compare Jayarāśi directly with Sextus Empiricus and Nāgārjuna: unlike standard Cārvākas who dogmatically claim "four elements exist and perception is valid," Jayarāśi suspends even elemental materialism while siding with anti-Vedic secular convention.',
    argueAndTeachPlaybook:
      'Highlight Jayarāśi’s opening punchline: just as a lion tears apart elephants, his dialectic tears apart every definition of perception and inference, leaving *lokavyavahāra* untouched.',
    linkedConceptIds: ['carvaka-bhutacaitanya-purandara', 'sriharsa-khandana'],
    linkedSuiteIds: ['epistemology', 'philosophical-schools'],
    primarySource: 'Jayarāśi Bhaṭṭa, Tattvopaplavasiṃha (Opening & Pratyakṣalakṣaṇakhaṇḍana)',
    recallAnchor: 'Jayarāśi = Indian Pyrrhonist: demolishes even Cārvāka perception-definitions, leaving joyful lokavyavahāra.',
  },
  {
    id: 'ajivika-niyativada',
    name: 'Makkhali Gosāla’s Ājīvika Niyativāda (Cosmic Determinism)',
    tier: 'Intermediate',
    subfield: 'jain-heterodox',
    definition:
      'The ancient deterministic śramaṇa school teaching that every event, pleasure, pain, and eventual transmigration through fixed aeons is strictly fixed by cosmic destiny (niyati), rendering human effort (puruṣakāra) powerless.',
    intuitiveAnalogy:
      'Like a ball of string thrown down a slope: it unravels strictly for its pre-measured length and stops—no human striving can speed it up or unspool an extra inch.',
    mechanism:
      'Preserved via Buddhist (*Sāmaññaphala Sutta*) and Jain (*Bhagavatī Sūtra*) dialogues, Gosāla denies karma’s free moral alterability: beings cycle through exactly 8,400,000 *mahākalpas* across six color-coded classes (*abhijāti*) governed by *niyati* (destiny), *saṅgati* (circumstance), and *bhāva* (intrinsic nature). Both wise and fool eventually reach pure completion (*saṃsāra-śuddhi*) at the end of the fixed cosmic span.',
    nuanceAndEdgeCases:
      'Notice why *both* Buddhists and Jains attacked Ājīvikas more fiercely than Vedic ritualists: by severing moral exertion (*vīrya*) from karmic ripening, *niyativāda* threatened the core śramaṇa premise of ethical self-liberation!',
    argueAndTeachPlaybook:
      'Use the ball-of-thread simile from DN 2 alongside Ajita Kesakambali (annihilationism) and Pūraṇa Kassapa (amoralism) to distinguish the six śramaṇa rivals of the Buddha and Mahāvīra.',
    linkedConceptIds: ['jain-tattvas-dravya-pudgala', 'carvaka-bhutacaitanya-purandara'],
    linkedSuiteIds: ['ethics', 'metaphysics'],
    primarySource: 'Dīgha Nikāya 2 (Sāmaññaphala Sutta); Bhagavatī Sūtra 15',
    recallAnchor: 'Ājīvika (Gosāla): Niyati fixes 8.4M mahākalpas (ball-of-string simile); no karma-altering effort.',
  },

  // --- KASHMIR SHAIVISM & BHAKTI METAPHYSICS (6 concepts) ---
  {
    id: 'pratyabhijna-prakasa-vimarsa',
    name: 'Pratyabhijñā Non-Dualism: Prakāśa, Vimarśa & Svātantrya',
    tier: 'Advanced',
    subfield: 'kashmir-shaivism',
    definition:
      'The core Kashmir Śaiva thesis (Utpaladeva & Abhinavagupta) that supreme reality is dynamic, self-reflexive Śiva-Śakti consciousness combining pure illumination (prakāśa) with self-aware creative agency (vimarśa / svātantrya).',
    intuitiveAnalogy:
      'A mirror merely reflects without knowing it reflects (prakāśa alone); living consciousness is both mirror *and* painter—seeing itself, relishing its power, and intentionally dreaming world-scenes inside itself (vimarśa).',
    mechanism:
      'Critiquing Advaita’s static Brahman for needing an inexplicable alien *avidyā* to explain multiplicity, Utpaladeva argues that consciousness lacking *vimarśa* (reflexive self-awareness and subtle speech-potency) would be inert like a crystal or stone. Through *svātantrya* (sovereign freedom), Śiva freely conceals infinite fullness within limited perspectives (*saṅkoca*) and awakens via recognition (*pratyabhijñā*): recognizing one’s own contracted awareness as identical with universal Śiva.',
    nuanceAndEdgeCases:
      'Abhinavagupta emphasizes that *vimarśa* contains subtle inner speech (*parā vāk*): recognizing "I am Śiva" isn’t destroying the world as a mistake, but re-claiming it as one’s own blissful creative shimmer (*spanda*).',
    argueAndTeachPlaybook:
      'Use the crystal vs. living mind test: ask students how Advaita can explain why cosmic ignorance exists at all if Brahman is pure motionless light—then show how Kashmir Śaivism solves it with *vimarśa/svātantrya*.',
    linkedConceptIds: ['shaiva-abhasavada-36-tattvas', 'advaita-vivarana-bhamati'],
    linkedSuiteIds: ['consciousness-studies', 'aesthetics'],
    primarySource: 'Utpaladeva, Īśvarapratyabhijñākārikā 1.5.11–14; Abhinavagupta, Īśvarapratyabhijñāvimarśinī',
    recallAnchor: 'Prakāśa (light) + Vimarśa (reflexive freedom) = Śiva-Śakti; Recognition (pratyabhijñā) replaces Advaita ignorance.',
  },
  {
    id: 'shaiva-abhasavada-36-tattvas',
    name: 'Ābhāsavāda & the Thirty-Six Tattvas (Śuddha, Aśuddha & Kañcukas)',
    tier: 'Advanced',
    subfield: 'kashmir-shaivism',
    definition:
      'Kashmir Śaivism’s ontology of thirty-six cosmic principles showing how pure non-dual consciousness self-contracts through five limiting sheaths (kañcukas) into the twenty-five Sāṃkhya tattvas as real appearances (ābhāsas).',
    intuitiveAnalogy:
      'Inside one city painted on a smooth wall—or projected inside a filmmaker’s mind—mountains, rivers, and actors are genuinely manifested patterns (*ābhāsas*), differing from Advaita’s illusionistic superimposition.',
    mechanism:
      'Adding eleven higher principles above Sāṃkhya’s twenty-five (Purusha–Prakṛti): the five pure *śuddha tattvas* (Śiva, Śakti, Sadāśiva, Īśvara, Śuddha-vidyā) descend via Māyā-śakti and five *kañcukas* ("cloaks" contracting omnipotence/omniscience/eternity/fullness/pervasion into *kalā, vidyā, rāga, kāla, niyati*) to produce the finite *paśu* (bound Puruṣa) facing Prakṛti. Every tree or color is a real *ābhāsa* unified by Śiva’s awareness.',
    nuanceAndEdgeCases:
      'Unlike Advaita *vivartavāda*, where names and forms are ultimately *mithyā* (sublated), in *ābhāsavāda* phenomena remain *real* manifestations of Śiva—only the delusion of their *separation* from Śiva is false!',
    argueAndTeachPlaybook:
      'Walk down from 36 to 1 cleanly: 5 Pure + Māyā + 5 Kañcukas = 11 higher tattvas stacked right atop Sāṃkhya’s 25!',
    linkedConceptIds: ['pratyabhijna-prakasa-vimarsa', 'samkhya-25-tattvas'],
    linkedSuiteIds: ['metaphysics', 'aesthetics'],
    primarySource: 'Kṣemarāja, Pratyabhijñāhṛdaya 2–8; Abhinavagupta, Tantrāloka 9',
    recallAnchor: '36 Tattvas = 5 Pure + Māyā + 5 Kañcukas + 25 Sāṃkhya; Ābhāsa = real manifestation (not mithyā).',
  },
  {
    id: 'trika-malas-upayas',
    name: 'Trika Three Malas (Impurities) & Four Upāyas (Means of Recognition)',
    tier: 'Intermediate',
    subfield: 'kashmir-shaivism',
    definition:
      'Kashmir Śaivism’s soteriological map diagnosing the three self-imposed contractions of bondage (āṇava, māyīya, kārma malas) and the four graduated paths of recognition from effort-filled practice to effortless grace.',
    intuitiveAnalogy:
      'Bondage is like an amnesiac monarch wearing three masks: feeling tiny and incomplete (*āṇava*), seeing strangers everywhere (*māyīya*), and tallying good/bad scorecards (*kārma*).',
    mechanism:
      '*Āṇavamala* is primal ignorance of infinite wholeness (the root contraction into an atom-like ego, *aṇu*); *māyīyamala* projects duality between subject and external objects; *kārmamala* binds merit and demerit. Abhinavagupta’s *Tantrāloka* arranges liberation practices by mental subtleness: *āṇavopāya* (external ritual, breath, physical focus), *śāktopāya* (pure non-dual contemplation and mantra), *śāmbhavopāya* (instant wordless insight into *vimarśa*), and *anupāya* ("means-less" sudden absorption via intense *śaktipāta* grace).',
    nuanceAndEdgeCases:
      'Note the paradoxical inversion of moral priority: *kārma-mala* (even "good" karmic action!) belongs to contraction; liberation depends ultimately on *śaktipāta* (descent of sovereign grace) rather than mechanical ritual accumulation.',
    argueAndTeachPlaybook:
      'Connect the four *upāyas* back to the student’s capacity for conceptual mediation: body/breath (*āṇava*) -> pure thought (*śākta*) -> silent will (*śāmbhava*) -> immediate no-method (*anupāya*).',
    linkedConceptIds: ['pratyabhijna-prakasa-vimarsa', 'shaiva-abhasavada-36-tattvas'],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology'],
    primarySource: 'Abhinavagupta, Tantrāloka 1.167–250 & 2–5; Vasugupta, Śiva Sūtra 1.2',
    recallAnchor: '3 Malas (āṇava, māyīya, kārma); 4 Upāyas (āṇava -> śākta -> śāmbhava -> anupāya).',
  },
  {
    id: 'abhinavagupta-rasa-spanda',
    name: 'Abhinavagupta’s Aesthetic Consciousness (Rasa-Dhvani) & Spanda Vibration',
    tier: 'Intermediate',
    subfield: 'kashmir-shaivism',
    definition:
      'The bridge from Kashmir Śaiva metaphysics to classical aesthetics: ordinary ego-emotions universalize (sādhāraṇīkaraṇa) into blissful aesthetic savoring (rasāsvāda) mirroring the cosmic pulsation (spanda) of Śiva.',
    intuitiveAnalogy:
      'Watching Macbeth’s grief in a theater feels deeply enriching rather than personally crushing because ego-attachment drops away, revealing pure unobstructed awareness savoring itself.',
    mechanism:
      'Extending Ānandavardhana’s *dhvani* (poetic suggestion beyond literal/metaphorical sense) and Bhaṭṭa Nāyaka’s universalization (*sādhāraṇīkaraṇa*), Abhinavagupta argues in *Abhinavabhāratī* that art removes practical ego-barriers (*vighnas*), awakening latent affective traces (*vāsanās*) as unobstructed conscious luminosity (*camatkāra*). Unlike permanent spiritual *ānanda*, *rasāsvāda* is temporary yet shares the same non-dual root as Vasugupta/Kallaṭa’s *spanda* (subtle rhythmic creative throb of consciousness).',
    nuanceAndEdgeCases:
      'Crucially, Abhinavagupta rejects both earlier views that *rasa* is produced as an ordinary physical effect (Bhaṭṭa Lollaṭa) or merely inferred in the actor (Śrīśaṅkuka): *rasa* is an *experience* of pure unveiled consciousness in the cultivated spectator (*sahṛdaya*).',
    argueAndTeachPlaybook:
      'Show why *aesthetics* and *metaphysics* fuse in Kashmir Śaivism: Abhinavagupta uses dramatic delight (*camatkāra*) as concrete phenomenological proof that consciousness is joyful, active *vimarśa*!',
    linkedConceptIds: ['pratyabhijna-prakasa-vimarsa', 'bhartrhari-sphota-sabda'],
    linkedSuiteIds: ['aesthetics', 'consciousness-studies'],
    primarySource: 'Abhinavagupta, Abhinavabhāratī (Rasa Sūtra) & Dhvanyālokalocana; Kallaṭa, Spandakārikā 1',
    recallAnchor: 'Sādhāraṇīkaraṇa removes ego-barriers -> Camatkāra (aesthetic wonder) mirrors cosmic Spanda.',
  },
  {
    id: 'gaudiya-acintya-shaiva-siddhanta',
    name: 'Śaiva Siddhānta Realism vs. Gauḍīya Acintyabhedābheda',
    tier: 'Advanced',
    subfield: 'kashmir-shaivism',
    definition:
      'Two major non-Advaita devotional systems: southern Śaiva Siddhānta’s threefold eternal realism (Pati-Paśu-Pāśa) and Caitanya/Gauḍīya Vaiṣṇavism’s synthesis of inconceivable difference-in-unity across divine śaktis.',
    intuitiveAnalogy:
      'In Śaiva Siddhānta, salt dissolves in water while remaining salt—the liberated soul enjoys Śiva’s company eternally without becoming Śiva; in Gauḍīya Acintyabhedābheda, sunbeams are distinct from the sun-orb yet inseparable from its radiance.',
    mechanism:
      'Meykaṇṭār’s *Śivajñānabodham* upholds three eternal irreducibles: *Pati* (Śiva), *Paśu* (finite souls), and *Pāśa* (the three bonds: *āṇava, karma, māyā*); liberation removes pāśa without annihilating soul-distinction. By contrast, Jīva Gosvāmin’s *Ṣaṭsandarbha* organizes reality around Bhagavān’s three principal energies (*antaraṅga/svarūpa-śakti*, *taṭastha/jīva-śakti*, and *bahiraṅga/māyā-śakti*)—maintaining simultaneous, rationally inexplicable unity and distinction (*acintyabhedābheda*) rooted in scriptural testimony (*śabda*) and loving devotion (*prema-bhakti*).',
    nuanceAndEdgeCases:
      'Do not confuse *Kashmir Śaivism* (strictly non-dual: *paśu* recognizes it *is* Śiva) with *Śaiva Siddhānta* (pluralist-realist: *paśu* becomes Śiva-like in bliss yet remains eternally subordinate and distinct from *Pati*)!',
    argueAndTeachPlaybook:
      'Make a two-column contrast between Kashmir Trika and Southern Śaiva Siddhānta on the *same* Sanskrit words (*pati, paśu, pāśa, āṇava*): identical vocabulary, opposite non-dual vs. dualist metaphysics.',
    linkedConceptIds: ['bhedabheda-traditions', 'trika-malas-upayas'],
    linkedSuiteIds: ['metaphysics', 'axiology'],
    primarySource: 'Meykaṇṭār, Śivajñānabodham 1–11; Jīva Gosvāmin, Bhagavatsandarbha & Paramātmasandarbha',
    recallAnchor: 'Śaiva Siddhānta = pluralist Pati/Paśu/Pāśa; Gauḍīya = Bhagavān’s 3 śaktis in inconceivable unity-difference.',
  },
  {
    id: 'panini-sabda-nirukta-nyaya',
    name: 'Vedic-Grammar Foundations: Pāṇini, Kāraka Theory & Sanskrit Epistemic Syntax',
    tier: 'Basic',
    subfield: 'mimamsa-language',
    definition:
      'How Pāṇini’s generative grammar (Aṣṭādhyāyī) and semantic role taxonomy (kārakas) structured every subsequent Indian philosophical debate on agency, action, and predication.',
    intuitiveAnalogy:
      'Think of *kārakas* as deep semantic roles ("who did it," "what was acted on," "by what instrument") underlying surface grammatical cases—turning Sanskrit syntax into a built-in ontology lab.',
    mechanism:
      'Pāṇini separates syntactic case endings (*vibhakti*) from six functional action-participant roles (*kāraka*: *kartṛ* agent, *karman* patient, *karaṇa* instrument, *sampradāna* recipient, *apādāna* source, *adhikaraṇa* locus). Later philosophers (Nyāya, Mīmāṃsā, Advaita, Grammarians) argue directly over whether the nominative noun or the finite verbal action (*dhātu-artha* / *bhāvanā*) serves as the chief qualifier (*mukhya-viśeṣya*) of a proposition.',
    nuanceAndEdgeCases:
      'Notice the direct link to metaphysics: Nyāya treats the *subject substance* (nominative *prathamānta*) as chief qualifier of sentence cognition, whereas Mīmāṃsā and Grammarians center the *verb/action* (*kriyā/bhāvanā*)!',
    argueAndTeachPlaybook:
      'Explain why "Devadatta cooks rice" divides Indian schools: is the thought fundamentally *about Devadatta* (Nyāya), *about the cooking action* (Grammarians), or *about the purposeful effort* (Mīmāṃsā)?',
    linkedConceptIds: ['prabhakara-kumarila-semantics', 'bhartrhari-sphota-sabda'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Pāṇini, Aṣṭādhyāyī 1.4.23–55; Patañjali, Mahābhāṣya (Paspaśāhnika)',
    recallAnchor: '6 Kārakas anchor deep agency; Nyāya centers noun-substance, Mīmāṃsā/Vyākaraṇa center verb-action.',
  },

  // --- ADDITIONAL CROSS-CUTTING CORE CONCEPTS TO REACH 40 ADDED (47 TOTAL) ---
  {
    id: 'nyaya-hetvabhasa-taxonomy',
    name: 'Nyāya’s Five Hetvābhāsas (Fallacies of the Inferential Mark)',
    tier: 'Basic',
    subfield: 'nyaya-vaisesika',
    definition:
      'Gautama’s canonical fivefold classification of defective inferential reasons that mimic valid hetus while failing vyāpti or locus conditions.',
    intuitiveAnalogy:
      'Five ways a witness’s clue breaks down in court: it fits both sides too loosely, proves the exact opposite, rests on an unestablished premise, gets matched by an equally strong counter-witness, or clashes with immediate direct observation.',
    mechanism:
      'Classical Nyāya enumerates: (1) *Savyabhicāra* (irregular/inconclusive: "hill has smoke because it has fire"—wrong on red-hot iron), (2) *Viruddha* (contradictory: "sound is eternal because it is produced"), (3) *Satpratipakṣa* (counterbalanced by an equally strong opposing inference), (4) *Asiddha* (unestablished in locus/substance/concomitance, e.g., "sky-lotus is fragrant"), and (5) *Bādhita* (overridden by a stronger pramāṇa like direct perception: "fire is cold because it is a substance").',
    nuanceAndEdgeCases:
      'Note carefully: *Viruddha* proves the opposite of the intended thesis using the *same* hetu, whereas *Satpratipakṣa* brings a *rival* hetu of equal weight, and *Bādhita* collides with an already established *direct perception* or scripture!',
    argueAndTeachPlaybook:
      'Drill students with the "fire is cold" example: why is it *Bādhita* rather than merely *Savyabhicāra*? Because direct tactile perception already establishes heat in the subject ("fire")!',
    linkedConceptIds: ['nyaya-sixteen-padarthas', 'navya-nyaya-formalism'],
    linkedSuiteIds: ['logic', 'epistemology'],
    primarySource: 'Gautama, Nyāya Sūtra 1.2.4–9; Annambhaṭṭa, Tarkasaṃgraha 52–59',
    recallAnchor: '5 Hetvābhāsas: Savyabhicāra (strays), Viruddha (proves opposite), Satpratipakṣa (rival hetu), Asiddha (unestablished), Bādhita (perception overrides).',
  },
  {
    id: 'nyaya-upamana-sabda',
    name: 'Nyāya Upamāna (Comparison) & Śabda-Śakti (Denotation vs. Implication)',
    tier: 'Basic',
    subfield: 'nyaya-vaisesika',
    definition:
      'How Nyāya validates learning new word-object links via similarity testimony (upamāna) and distinguishes literal word power (abhidhā/śakti) from secondary contextual implication (lakṣaṇā).',
    intuitiveAnalogy:
      'Hearing "a wild ox (gavaya) looks like a cow" and then spotting one in the forest teaches you the word *gavaya* (upamāna); saying "the village is *on* the Ganges" shifts meaning from water to riverbank (lakṣaṇā).',
    mechanism:
      'In Nyāya, upamāna is neither mere perception nor inference: its special instrument (*karaṇa*) is knowledge of similarity, and its distinctive result (*phala*) is grasping the *word-meaning convention* ("this animal is called gavaya"). In verbal testimony (*śabda*), *śakti/abhidhā* links a word directly to its primary referent by convention (*saṃketa*—fixed by God in early Nyāya, or also human stipulation in Navya-Nyāya), while *lakṣaṇā* kicks in only when primary sense fails syntactic or semantic coherence (*anvayānupapatti*).',
    nuanceAndEdgeCases:
      'Bhāṭṭa Mīmāṃsā and Advaita accept *upamāna* differently from Nyāya: for them, it cognizes "the remembered cow in the city is similar to the wild ox before my eyes," rather than merely learning a lexical name!',
    argueAndTeachPlaybook:
      'Contrast Nyāya’s *upamāna* (name-to-object link) with Mīmāṃsā’s *upamāna* (similarity-in-absent-cow) and note how poetics later adds a third power—*vyañjanā* (suggestion)—rejected by Nyāya.',
    linkedConceptIds: ['astika-nastika-pramana', 'panini-sabda-nirukta-nyaya'],
    linkedSuiteIds: ['logic', 'aesthetics'],
    primarySource: 'Gautama, Nyāya Sūtra 1.1.6–7, 2.1.44–48; Tarkasaṃgraha 62–64',
    recallAnchor: 'Upamāna = cow-to-gavaya naming link (Nyāya) vs. reciprocal similarity (Mīmāṃsā); Lakṣaṇā triggered when primary sense clashes.',
  },
  {
    id: 'upadesasahasri-sravana-manana',
    name: 'Śaṅkara’s Jñāna-Karma-Samuccaya Rejection & Śravaṇa-Manana-Nididhyāsana',
    tier: 'Intermediate',
    subfield: 'vedanta-traditions',
    definition:
      'Advaita’s insistence that liberation arises strictly from liberating knowledge (jñāna) rather than combining ritual action with knowledge, unfolded via hearing, rational reflection, and contemplative assimilation.',
    intuitiveAnalogy:
      'Darkness is banished solely by switching on a lamp (knowledge), never by sweeping the room with a broom (ritual action) alongside a dim candle.',
    mechanism:
      'Against earlier Vedāntins (like Bhartṛprapañca and Maṇḍana Miśra’s partial combination views) who urged *jñāna-karma-samuccaya* (joint path of ritual duty and meditation), Śaṅkara argues in *Upadeśasāhasrī* and *Bhagavadgītābhāṣya* that action presupposes agency, duality, and desire—the very ignorance knowledge dissolves! Works purify the mind (*cittaśuddhi*) preliminarily, after which *śravaṇa* (hearing Upaniṣadic non-duality), *manana* (rational argument dispelling doubts), and *nididhyāsana* (steadfast contemplation) culminate in *jīvanmukti*.',
    nuanceAndEdgeCases:
      'Notice the sharp contrast with Rāmānuja: for Viśiṣṭādvaita, *karma* (obligatory nitya duties) and *bhakti-upāsanā* remain indispensable lifelong expressions of service to God even for the enlightened devotee—never discarded!',
    argueAndTeachPlaybook:
      'Use the "act vs. reality" test (kartṛ-tantra vs. vastu-tantra): actions can be done differently or undone by willpower, whereas true knowledge submits strictly to the nature of the object itself.',
    linkedConceptIds: ['advaita-sattatraya-laksana', 'bhagavad-gita-nishkama-lokasamgraha'],
    linkedSuiteIds: ['ethics', 'epistemology'],
    primarySource: 'Śaṅkara, Upadeśasāhasrī (Prose Part 1) & Brahmasūtrabhāṣya 1.1.4, 3.4.26',
    recallAnchor: 'Action = kartṛ-tantra (will-dependent); Knowledge = vastu-tantra (reality-dependent) -> No jñāna-karma-samuccaya.',
  },
  {
    id: 'bhagavad-gita-nishkama-lokasamgraha',
    name: 'Bhagavad Gītā Ethics: Niṣkāma Karma, Svadharma & Lokasaṃgraha',
    tier: 'Basic',
    subfield: 'vedanta-traditions',
    definition:
      'The Gītā’s synthesis of Karma, Jñāna, and Bhakti Yogas centering detached action without selfish fruit-clinging (niṣkāma karma), contextual duty (svadharma), and upholding cosmic-social welfare (lokasaṃgraha).',
    intuitiveAnalogy:
      'Working wholeheartedly on a community dam because flood protection matters (lokasaṃgraha), without letting personal praise or profit dictate whether you lay each stone.',
    mechanism:
      'Resolving the tension between Vedic ritual activism (Mīmāṃsā) and total worldly renunciation (śramaṇa asceticism), Kṛṣṇa redefines *saṃnyāsa* internally: renunciation is relinquishing possessive ego-attachment to results (*phala-tyāga*), not abandoning social responsibilities (*karma-tyāga*). Guided by equanimity (*samatva*), even the sage acts effortlessly as an exemplar for world-maintenance (*lokasaṃgraha*, BG 3.20–25).',
    nuanceAndEdgeCases:
      'Every major Vedānta ācārya reads the Gītā’s climax differently: Śaṅkara treats selfless action solely as preliminary mind-purification leading to *jñāna-saṃnyāsa*; Rāmānuja treats *karma + jñāna* as culminating in loving *bhakti-prapatti*; Madhva prioritizes devoted service anchored in hierarchy.',
    argueAndTeachPlaybook:
      'Show why *niṣkāma karma* is NOT apathetic fatalism: BG 2.50 calls yoga "skill in action" (*yogaḥ karmasu kauśalam*), demanding maximum excellence paired with zero egoistic anxiety.',
    linkedConceptIds: ['upadesasahasri-sravana-manana', 'vedanta-triad'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Bhagavad Gītā 2.47–50, 3.19–25, 18.2, 18.66',
    recallAnchor: 'Renounce fruit-clinging (phala-tyāga), not duty; Yoga = skill in action for lokasaṃgraha.',
  },
  {
    id: 'carvaka-nyaya-inference-debate',
    name: 'The Vyāptigraha Debate: Cārvāka Critique vs. Nyāya-Buddhist Answers',
    tier: 'Intermediate',
    subfield: 'jain-heterodox',
    definition:
      'The pan-Indian epistemological showdown over whether universal concomitance (vyāpti) between smoke and fire can ever be known without circularity or infinite regress.',
    intuitiveAnalogy:
      'Observing ten thousand swans doesn’t guarantee the ten-thousand-and-first swan in another century won’t be black—so how can finite eyes confirm an *invariable* cosmic law?',
    mechanism:
      'Cārvāka argues (Sarvadarśanasaṃgraha Ch. 1) that perception reaches only present particulars—not future, distant, or invisible links—and hidden *upādhis* (like wet fuel) can never be exhaustively ruled out; meanwhile using inference to justify vyāpti begs the question. Three great traditions respond: Nyāya invokes *bhūyodarśana* (repeated observation) backed by counterfactual *tarka* and extraordinary perception of universals (*sāmānyalakṣaṇa*); Dharmakīrti invokes structural causation/identity (*svabhāva-pratibandha*); Mīmāṃsā relies on *svataḥ-prāmāṇya* until falsified.',
    nuanceAndEdgeCases:
      'Notice the sharp structural parallel with David Hume’s Problem of Induction—yet Indian schools offer richer non-Humean replies via realist universals, counterfactual *tarka*, and causal-efficacy laws!',
    argueAndTeachPlaybook:
      'Stage a four-way roundtable: Cārvāka (skeptic), Nyāya (universals + tarka), Dharmakīrti (causation/identity), and Hume (custom/habit).',
    linkedConceptIds: ['carvaka-bhutacaitanya-purandara', 'navya-nyaya-formalism', 'dharmakirti-trairupya-svasamvedana'],
    linkedSuiteIds: ['epistemology', 'western-philosophy'],
    primarySource: 'Mādhavācārya, Sarvadarśanasaṃgraha Ch. 1; Gaṅgeśa, Tattvacintāmaṇi (Vyāptigraha)',
    recallAnchor: 'Cārvāka doubts unobserved vyāpti -> Nyāya answers with sāmānyalakṣaṇa + tarka; Dharmakīrti with kārya/svabhāva.',
  },
  {
    id: 'upanishadic-mahavakyas-kosas',
    name: 'Upaniṣadic Frameworks: Pañcakośas, Four States (Māṇḍūkya) & Mahāvākyas',
    tier: 'Basic',
    subfield: 'vedanta-traditions',
    definition:
      'Foundational Upaniṣadic analytical tools distinguishing the core Witness-Self from five bodily-mental sheaths (kośas) and analyzing consciousness across waking, dreaming, deep sleep, and Turīya.',
    intuitiveAnalogy:
      'Like peeling five nested layers of an onion (food, vital breath, lower mind, intellect, bliss-sheath) or checking what stays unchanged across waking, dream, and dreamless sleep.',
    mechanism:
      'The *Taittirīya Upaniṣad* peels away *annamaya, prāṇamaya, manomaya, vijñānamaya*, and *ānandamaya* kośas as objectified coverings rather than the subject-Self. The *Māṇḍūkya Upaniṣad* maps *Vaiśvānara* (waking/gross), *Taijasa* (dreaming/subtle), *Prājña* (deep sleep/causal undifferentiated bliss), and non-dual *Turīya* ("the Fourth"—the silent background awareness permeating all three). The four classical *Mahāvākyas* ("Prajñānam Brahma," "Aham Brahmāsmi," "Tat tvam asi," "Ayam Ātmā Brahma") anchor Vedāntic exegesis.',
    nuanceAndEdgeCases:
      'In deep sleep (*suṣupti* / *Prājña*), Vedāntins debate intensely whether positive peacefulness remembered upon waking ("I slept happily, knowing nothing") reflects subtle witness-awareness of *avidyā* (Advaita) or absence of mental pain inferred retrospectively (Nyāya).',
    argueAndTeachPlaybook:
      'Explain why *Turīya* is NOT a "fourth meditative trance state" sitting beside the other three—it is the non-dual Witness *throughout* waking, dream, and sleep!',
    linkedConceptIds: ['gaudapada-ajativada', 'advaita-sattatraya-laksana'],
    linkedSuiteIds: ['consciousness-studies', 'philosophy-of-mind'],
    primarySource: 'Taittirīya Upaniṣad 2.1–5; Māṇḍūkya Upaniṣad 1–7; Bṛhadāraṇyaka 1.4.10; Chāndogya 6.8.7',
    recallAnchor: '5 Kośas + 4 States (Vaiśvānara, Taijasa, Prājña, Turīya) + 4 Mahāvākyas.',
  },
  {
    id: 'svatah-paratah-pramanya-debate',
    name: 'Intrinsic vs. Extrinsic Validity & Origin of Truth (Utpattau vs. Jñaptau)',
    tier: 'Advanced',
    subfield: 'mimamsa-language',
    definition:
      'The exact two-question Indian taxonomy separating how truth is *produced* (utpattau) and how truth is *known* (jñaptau), along with how falsity arises and is detected.',
    intuitiveAnalogy:
      'Question 1 (Utpattau): Does a healthy eye’s normal process itself generate true vision, or does truth require an extra causal bonus? Question 2 (Jñaptau): Do you know your vision is true right away, or only after reaching out to grab the cup?',
    mechanism:
      'In the classical fourfold grid: (1) Mīmāṃsā & Advaita hold *svataḥ-prāmāṇya* in both production and apprehension (normal cognitive apparatus yields truth and stamps itself credible, while *falsity* is *parataḥ*—produced by defects *doṣa* and detected by sublation *bādha*); (2) Nyāya holds *parataḥ* for both truth and falsity (merit *guṇa* produces truth; successful practical action *saṃvādi-pravṛtti* verifies it); (3) Sāṃkhya uniquely holds both truth and falsity are intrinsic (*svataḥ*—potency lies within); (4) Buddhism holds falsity is intrinsic (conceptual distortion by default) while truth is extrinsic (proven by pragmatic efficacy *arthakriyā*).',
    nuanceAndEdgeCases:
      'Careful! Don’t confuse *svataḥ-prāmāṇya* (default presumption of truth) with infallibilism: Mīmāṃsā admits plenty of illusions—it simply says we treat cognitions as reliable *unless* a defect or defeater shows up!',
    argueAndTeachPlaybook:
      'Put the 2×2 table (Truth vs. Falsity × Svataḥ vs. Parataḥ) across Mīmāṃsā, Nyāya, Sāṃkhya, and Buddhism—it instantly unlocks dozens of advanced epistemology questions.',
    linkedConceptIds: ['prabhakara-triputi-akhyati', 'dinnaga-dharmakirti-pramana'],
    linkedSuiteIds: ['epistemology', 'logic'],
    primarySource: 'Mādhavācārya, Sarvadarśanasaṃgraha (Jaimini Darśana); Gaṅgeśa, Tattvacintāmaṇi (Prāmāṇyavāda)',
    recallAnchor: 'Mīmāṃsā: truth svataḥ / error parataḥ; Nyāya: both parataḥ; Sāṃkhya: both svataḥ; Buddhist: error svataḥ / truth parataḥ.',
  },
  {
    id: 'yoga-ashtanga-nirodha-samskara',
    name: 'Aṣṭāṅga Yoga, Vairāgya-Abhyāsa & Nirodha-Saṃskāra Dynamics',
    tier: 'Basic',
    subfield: 'samkhya-yoga',
    definition:
      'Patañjali’s paired prescription of sustained practice (abhyāsa) and non-attachment (vairāgya), articulated through the eight limbs from ethical foundations (yama-niyama) through samyama to cognitive cessation.',
    intuitiveAnalogy:
      'Taming a river requires two opposite moves together: damming off distracting side-streams (*vairāgya*) while channeling water steadily along the central riverbed (*abhyāsa*).',
    mechanism:
      'External limbs (*bahiraṅga*: yama, niyama, āsana, prāṇāyāma, pratyāhāra) purify conduct and withdraw sensory scatter; internal limbs (*antaraṅga*: dhāraṇā, dhyāna, samādhi) merge into *saṃyama*. Crucially, Yoga Sūtra 3.9 (*nirodha-pariṇāma*) reveals that even *cessation* leaves a subliminal counter-imprint (*nirodha-saṃskāra*) that overpowers restless *vyutthāna-saṃskāras*, before ultimately dissolving itself in *kaivalya*.',
    nuanceAndEdgeCases:
      'Remember YS 2.30–31 (*mahāvratam*): the five *yamas* (ahiṃsā, satya, asteya, brahmacarya, aparigraha) apply universally unconditioned by caste, place, time, or circumstance—unlike relativistic social roles!',
    argueAndTeachPlaybook:
      'Highlight YS 1.33 (*maitrī-karuṇā-muditopekṣāṇām*—friendliness toward happy, compassion toward suffering, joy toward virtuous, equanimity toward non-virtuous) as Yoga’s relational emotional hygiene.',
    linkedConceptIds: ['patanjali-klesa-samadhi', 'samkhya-pratibimba-kaivalya'],
    linkedSuiteIds: ['ethics', 'consciousness-studies'],
    primarySource: 'Patañjali, Yoga Sūtra 1.12–16, 1.33, 2.29–32, 3.1–9',
    recallAnchor: 'Abhyāsa + Vairāgya; Universal Mahāvrata yamas; Dhāraṇā + Dhyāna + Samādhi = Saṃyama.',
  },
  {
    id: 'asatkaryavada-vs-satkaryavada-matrix',
    name: 'Fourfold Causation Matrix: Ārambha, Pariṇāma, Vivarta & Pratītyasamutpāda',
    tier: 'Basic',
    subfield: 'nyaya-vaisesika',
    definition:
      'Comprehensive comparison of the four canonical Indian causal doctrines across material-cause pre-existence, ontological novelty, and reality of modification.',
    intuitiveAnalogy:
      'Take clay becoming a pot: does a brand-new pot-whole snap onto clay atoms (Ārambha)? Does latent clay-potness unfold (Pariṇāma)? Is the pot just a temporary shape-label on real clay (Vivarta)? Or are both clay and pot empty interdependent events (Pratītyasamutpāda)?',
    mechanism:
      'Nyāya *ārambhavāda* classifies causes into inherent (*samavāyi*: threads), non-inherent (*asamavāyi*: thread-conjunction & thread-color), and instrumental (*nimitta*: weaver/loom). Sāṃkhya *pariṇāmavāda* eliminates real novelty to prevent creation out of nothing. Advaita *vivartavāda* restricts real substratum identity to changeless Brahman while treating effect-forms as nominal appearances (*vācārambhaṇa*). Madhyamaka rejects intrinsic self-causation and other-causation alike as incoherent.',
    nuanceAndEdgeCases:
      'Students often miss that *Nyāya* divides causes into three functional types (*samavāyi, asamavāyi, nimitta*), whereas *Advaita* argues Brahman is *abhinna-nimittopādāna-kāraṇa* (non-different efficient and material cause)!',
    argueAndTeachPlaybook:
      'Draw the cloth-on-loom example for Nyāya’s three causes: threads = *samavāyi*, conjunction of threads = *asamavāyi*, shuttle/weaver = *nimitta*.',
    linkedConceptIds: ['causation-debates', 'vaisesika-atomism-pilupaka'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-science'],
    primarySource: 'Tarkasaṃgraha 39–41; Sāṃkhya Kārikā 9; Brahmasūtrabhāṣya 1.4.23–27, 2.1.14',
    recallAnchor: 'Nyāya 3 causes (threads / conjunction / loom); Sāṃkhya real transformation; Advaita apparent; Madhyamaka empty.',
  },
  {
    id: 'kashmir-pratyabhijna-recognition',
    name: 'Kṣemarāja’s Pratyabhijñāhṛdaya & Contracted Individuality (Citta vs. Citi)',
    tier: 'Intermediate',
    subfield: 'kashmir-shaivism',
    definition:
      'The pithy twenty-sūtra synthesis explaining how universal unconstrained Consciousness (Citi) becomes finite contracted mind (citta) and reverses contraction by uncovering the middle gap (madhyavikāsa).',
    intuitiveAnalogy:
      'An acclaimed actor freely steps into the role of a pauper; nothing breaks the actor’s actual wealth except getting temporarily absorbed in the script until an aside breaks character.',
    mechanism:
      'Sūtra 1 proclaims: "Autonomous Consciousness (*Citi*) is the cause of the universe’s manifestation (*viśvasiddhihetuḥ*)." When universal awareness descends through self-limitation (*svaśakti-vyāmohatā*), it operates as empirical *citta* governed by dualistic *vikalpas*. By focusing awareness on the pure silent core (*madhya*—the luminous gap between inhaling and exhaling, or between two thoughts), *citta* expands back into *citi* (*citta-sattā* dissolves into non-dual *citi-ānanda*).',
    nuanceAndEdgeCases:
      'Unlike Patañjali’s Yoga—which suppresses *citta-vṛtti* to isolate Puruṣa *away* from Prakṛti—Kṣemarāja’s non-dual Śaivism sees *citta* itself as contracted *Citi*, needing expansion rather than dualistic escape!',
    argueAndTeachPlaybook:
      'Compare Yoga Sūtra 1.2 ("stop mental waves") with Pratyabhijñāhṛdaya 1–5 ("recognize the wave’s ocean-luminosity right inside the wave").',
    linkedConceptIds: ['pratyabhijna-prakasa-vimarsa', 'trika-malas-upayas'],
    linkedSuiteIds: ['consciousness-studies', 'phenomenology'],
    primarySource: 'Kṣemarāja, Pratyabhijñāhṛdaya Sūtras 1–5, 17–20',
    recallAnchor: 'Citi contracts -> citta; unfold the middle gap (madhyavikāsa) -> citta expands back into universal Citi.',
  },
  {
    id: 'madhyamaka-svabhava-two-truths',
    name: 'Nāgārjuna’s Critique of Motion, Time & Self (MMK Chs. 2, 18, 19)',
    tier: 'Advanced',
    subfield: 'buddhist-schools',
    definition:
      'Nāgārjuna’s systematic deconstruction of intrinsic motion, tri-temporal reality, and enduring selfhood in Mūlamadhyamakakārikā Chapters 2, 18, and 19.',
    intuitiveAnalogy:
      'Look closely for "where motion is happening right now": the road already crossed isn’t moving now, the road not yet reached isn’t moving now, and without those two, no third "presently-being-crossed" stretch exists independently!',
    mechanism:
      'In MMK 2, Nāgārjuna forces a trilemma on path-traversed (*gata*), path-untraversed (*agata*), and path-being-traversed (*gamyamāna*)—and shows neither can a mover move nor a non-mover move without splitting one motion into two! In MMK 19, past, present, and future depend mutually on each other, lacking independent existence. In MMK 18, if self were identical to aggregates it would undergo birth/death; if utterly distinct from aggregates it would have none of their characteristics; hence grasping "I" and "mine" dissolves into pacified proliferation (*prapañcopaśama*).',
    nuanceAndEdgeCases:
      'Important nuance: Nāgārjuna does *not* deny conventional walking from home to market (*saṃvṛti*); he demolishes the *metaphysical essence* of motion (like Zeno, yet without positing static Parmenidean Being)!',
    argueAndTeachPlaybook:
      'Pair MMK 2 directly with Zeno’s Arrow Paradox from Western philosophy—showing the startling difference: Zeno defends motionless Being, while Nāgārjuna rejects *both* intrinsic motion and intrinsic stasis!',
    linkedConceptIds: ['nagarjuna-sunyata', 'prasangika-svatantrika'],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource: 'Nāgārjuna, Mūlamadhyamakakārikā Chs. 2, 18, 19',
    recallAnchor: 'MMK 2 (no gata/agata/gamyamāna svabhāva); MMK 18 (ātman ≠ and = skandhas both fail); no Parmenidean stasis either.',
  },
  {
    id: 'indian-karma-moksa-comparative',
    name: 'Comparative Karma & Liberation Across Six Indian Systems',
    tier: 'Basic',
    subfield: 'jain-heterodox',
    definition:
      'How Nyāya, Sāṃkhya, Advaita, Viśiṣṭādvaita, Buddhism, and Jainism diverge sharply on the ontology of karma, the state of mokṣa, and whether bliss persists in liberation.',
    intuitiveAnalogy:
      'Imagine six physicians diagnosing the same fever: some seek deep dreamless painlessness (Nyāya/Sāṃkhya), some ecstatic loving communion (Viśiṣṭādvaita/Dvaita), some non-dual fullness (Advaita/Trika), and some extinguishing fuel-clinging (Buddhism).',
    mechanism:
      'Nyāya-Vaiśeṣika holds mokṣa (*apavarga*) is total eradication of all twenty-one kinds of suffering—including pleasure and consciousness-qualities (a stone-like state devoid of pain, critiqued by Vedāntins!). Sāṃkhya *kaivalya* leaves pure witness aware of nothing external. Advaita *mokṣa* is positive non-dual *sat-cit-ānanda* realization (*jīvanmukti* possible here and now). Viśiṣṭādvaita and Dvaita reject *jīvanmukti* as full liberation—affirming embodied *videhamukti* in Vaikuṇṭha enjoying eternal *bhakti* bliss. Buddhism stops *saṃsāra* via *nirvāṇa*; Jainism sends the pure *siddha* soul upward to *siddhaloka* endowed with infinite knowledge, perception, bliss, and energy (*ananta-catuṣṭaya*).',
    nuanceAndEdgeCases:
      'Never assume *every* Indian school equates liberation with blissful experience: Nyāya-Vaiśeṣika literally argues that *pleasure* (sukha) is entangled with pain, so *apavarga* removes *both* pain and pleasure!',
    argueAndTeachPlaybook:
      'Quiz students on which classical school calls liberation "utter absence of pleasure as well as pain": Nyāya-Vaiśeṣika (*apavarga*)—and contrast that sharply with Advaita *ānanda* and Jain *ananta-catuṣṭaya*!',
    linkedConceptIds: ['vedanta-triad', 'jain-tattvas-dravya-pudgala', 'samkhya-pratibimba-kaivalya'],
    linkedSuiteIds: ['ethics', 'axiology'],
    primarySource: 'Nyāya Sūtra 1.1.22 & 4.1.55; Vedāntasāra; Tattvārtha Sūtra 10; Śrībhāṣya 4.4',
    recallAnchor: 'Nyāya apavarga = zero pain (and zero pleasure!); Advaita = non-dual ānanda; Viśiṣṭādvaita/Dvaita = videhamukti; Jain = siddhaloka.',
  },
];
