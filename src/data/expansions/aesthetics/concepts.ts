import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const SF = {
  RASA_GLOBAL: 'Rasa, Dhvani & Global Aesthetics',
  MIMESIS_TRAGEDY: 'Classical Mimesis, Tragedy & Katharsis',
  TASTE_SUBLIME: 'Taste, Disinterestedness & The Sublime',
  FORM_EXPRESSION: 'Formalism, Expressionism & Aesthetic Properties',
  ONTOLOGY_INST: 'Ontology of Art, Forgery & Institutionalism',
  FICTION_EPISTEMOLOGY: 'Fiction, Horror, Testimony & Aesthetic Epistemology',
  EVERYDAY_ETHICAL: 'Everyday, Environmental & Moral-Aesthetic Value',
} as const;

export const addedPrimarySources: string[] = [
  'Plato — Ion, Symposium & Philebus',
  'Horace — Ars Poetica',
  'Plotinus — Enneads I.6 (On Beauty) & V.8 (On Intelligible Beauty)',
  'Kuntaka — Vakroktijīvita',
  'Mammaṭa — Kāvyaprakāśa',
  'Mahimabhaṭṭa — Vyaktiviveka',
  'Rūpa Gosvāmī — Bhaktirasāmṛtasindhu',
  'Alexander Gottlieb Baumgarten — Aesthetica (1750)',
  'Edmund Burke — A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful (1757)',
  'G. W. F. Hegel — Lectures on Aesthetics (Vorlesungen über die Ästhetik, 1835)',
  'Eduard Hanslick — On the Musically Beautiful (Vom Musikalisch-Schönen, 1854)',
  'Leo Tolstoy — What Is Art? (1897/1898)',
  'Clive Bell — Art (1914)',
  'John Dewey — Art as Experience (1934)',
  'Walter Benjamin — The Work of Art in the Age of Mechanical Reproduction (1935/1936)',
  'Jun’ichirō Tanizaki — In Praise of Shadows (1933) & Zeami Motokiyo — Fūshikaden',
  'Hans-Georg Gadamer — Truth and Method (1960), Part I',
  'Theodor W. Adorno — Aesthetic Theory (1970)',
  'Richard Wollheim — Art and Its Objects (1980) & Painting as an Art (1987)',
  'Roger Scruton — The Aesthetics of Architecture (1979) & Photography and Representation (1981)',
  'Jerrold Levinson — Music, Art, and Metaphysics (1990)',
  'Noël Carroll — The Philosophy of Horror (1990)',
  'Carolyn Korsmeyer — Making Sense of Taste: Food and Philosophy (1999)',
  'Nick Zangwill — The Metaphysics of Beauty (2001)',
  'Allen Carlson — Aesthetics and the Environment (2000)',
  'Yuriko Saito — Everyday Aesthetics (2007)',
  'Stephen Davies — Musical Meaning and Expression (1994) & The Philosophy of Art',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'rasa-dhvani-global',
    name: SF.RASA_GLOBAL,
    summary:
      'Classical Sanskrit dramaturgy and poetics (Bharata, Ānandavardhana, Abhinavagupta, Kuntaka, Mammaṭa) alongside East Asian traditions of yūgen, mono no aware, wabi-sabi, and qiyun.',
    coreTension:
      'Whether aesthetic savoring is produced causally, inferred logically, enjoyed via special poetic powers, or manifested via suggestion and de-individuated consciousness.',
    whyOftenOverlooked:
      'Western anthologies frequently begin with Kantian disinterestedness while overlooking how Sanskrit rasa-dhvani and Japanese aesthetics articulated non-egoistic affective resonance centuries earlier.',
  },
  {
    id: 'classical-mimesis-tragedy',
    name: SF.MIMESIS_TRAGEDY,
    summary:
      'Ancient Greek and Idealist debates over poetic imitation, inspiration vs. techne, tragic plot structure, katharsis, sublimity of speech, and tragedy’s metaphysical role.',
    coreTension:
      'Whether poetic mimesis alienates the soul from intelligible truth (Plato) or discloses universals and purifies/clarifies emotion (Aristotle, Plotinus, Hegel, Nietzsche).',
    whyOftenOverlooked:
      'Students often treat Plato vs. Aristotle as a simplistic pro/anti-art binary, missing Aristotle’s formal analysis of hamartia, Plotinus’s anti-symmetry critique, and Hegel’s collision of ethical powers.',
  },
  {
    id: 'taste-disinterestedness-sublime',
    name: SF.TASTE_SUBLIME,
    summary:
      'Eighteenth-century and modern theories of taste, sensitive cognition, Hume’s true judge, Burke’s terror-sublime, Kant’s Analytic of the Beautiful and Sublime, and psychical distance.',
    coreTension:
      'How a judgment rooted in subjective feeling of pleasure or displeasure can legitimately claim intersubjective or universal normative validity without collapsing into rule-bound proof.',
    whyOftenOverlooked:
      'Readers routinely conflate Kantian disinterestedness with cold detachment, treat the sublime as intense beauty, or collapse Hume’s qualified critics into statistical majority polling.',
  },
  {
    id: 'formalism-expression-properties',
    name: SF.FORM_EXPRESSION,
    summary:
      'Autonomy of significant form and musical structure, art as clarification of emotion, Sibley’s non-condition-governed aesthetic properties, supervenience, and musical expressiveness.',
    coreTension:
      'Whether aesthetic qualities and emotional expressiveness reside purely in perceptible sensory structure or depend essentially on historical categories, artistic expression, and persona attribution.',
    whyOftenOverlooked:
      'Moderate formalism (Zangwill) and expression-as-clarification (Collingwood) are regularly misread as naive emotionalism or blind anti-representationalism.',
  },
  {
    id: 'ontology-forgery-institutionalism',
    name: SF.ONTOLOGY_INST,
    summary:
      'Definitions of art (anti-essentialism, institutionalism, intentional-historical theories), ontology of singular vs. repeatable artworks, forgery, seeing-in, and photographic transparency.',
    coreTension:
      'What distinguishes an artwork from an indiscernible real object, why provenance alters aesthetic value in autographic works, and whether musical works are timeless types or historical creations.',
    whyOftenOverlooked:
      'Ontological debates are often dismissed as dry taxonomy even though they determine why a forged Vermeer differs aesthetically from an authentic canvas and what counts as a valid performance.',
  },
  {
    id: 'fiction-horror-epistemology',
    name: SF.FICTION_EPISTEMOLOGY,
    summary:
      'Paradoxes of fiction, tragedy, and horror; truth in fiction and imaginative resistance; interpretive intentionalism; and the Acquaintance Principle in aesthetic testimony.',
    coreTension:
      'How we can rationally feel moved by entities known not to exist, why our imaginations balk at alien moral claims in fiction, and whether anyone can know an artwork is beautiful second-hand.',
    whyOftenOverlooked:
      'Epistemic and cognitive puzzles of fiction bridge aesthetics with metaphysics, modal logic, and epistemology, yet are often marginalized as minor psychological curiosities.',
  },
  {
    id: 'everyday-environmental-moral',
    name: SF.EVERYDAY_ETHICAL,
    summary:
      'Aesthetics of nature and everyday life, gustatory and feminist critiques of proximal senses, ethical criticism of art (ethicism vs. autonomism vs. immoralism), and critical theory of mass culture.',
    coreTension:
      'Whether aesthetic experience requires museum framing and moral neutrality, or permeates ecological stewardship, ordinary artifacts, food, political emancipation, and ethical evaluation.',
    whyOftenOverlooked:
      'Fine-art bias obscures both Yuriko Saito’s world-making everyday aesthetics and the subtle distinction between depicting evil and endorsing ethically defective responses.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Sthāyibhāva',
    transliteration: 'स्थायिभाव',
    tradition: 'Sanskrit Alaṅkāraśāstra',
    meaning:
      'A durable, latent emotional disposition (such as rati/love, śoka/grief, krodha/anger, bhaya/fear) residing as an impression (vāsanā) that becomes aesthetic rasa when universalized.',
    source: 'Bharata, Nāṭyaśāstra Ch. 6–7; Abhinavagupta, Abhinavabhāratī',
    contrastTerm: 'Vyabhicāribhāva (transient, ancillary feeling) / Rasa (tasted aesthetic sentiment)',
    teachingCue:
      'Ask students: why is real grief (śoka) painful while tragic Karuṇa-rasa is savored? Because śoka is ego-bound sthāyibhāva, whereas rasa is universalized.',
  },
  {
    term: 'Vyañjanā',
    transliteration: 'व्यञ्जना',
    tradition: 'Sanskrit Poetics',
    meaning:
      'The suggestive potency of words and meanings by which poetry illuminates unparaphrasable resonance (dhvani) beyond literal denotation and secondary metaphor.',
    source: 'Ānandavardhana, Dhvanyāloka 1.4–13; Mammaṭa, Kāvyaprakāśa 2–5',
    contrastTerm: 'Abhidhā (literal denotation) & Lakṣaṇā (metaphorical transfer)',
    teachingCue:
      'Use "a village on the Ganges": abhidhā fails (villages aren’t in water), lakṣaṇā gives "on the bank," and vyañjanā suggests coolness and sanctity.',
  },
  {
    term: 'Vakrokti',
    transliteration: 'वक्रोक्ति',
    tradition: 'Sanskrit Poetics',
    meaning:
      'Oblique, artfully turned speech (vaidagdhya-bhaṅgī-bhaṇiti) generated by the poet’s creative imagination that elevates ordinary language into poetry.',
    source: 'Bhāmaha, Kāvyālaṅkāra; Kuntaka, Vakroktijīvita 1.10',
    contrastTerm: 'Svabhāvokti (plain literal description) / Vārtā (everyday reportage)',
    teachingCue:
      'Explain Kuntaka’s insight: poetry differs from a weather report not by what fact it mentions, but by the artfully curved way the poet frames it.',
  },
  {
    term: 'Camatkāra',
    transliteration: 'चमत्कार',
    tradition: 'Kashmir Śaiva Aesthetics',
    meaning:
      'Luminous, breathless aesthetic wonder or undivided savoring—free from practical craving and cognitive doubt—marking the consummation of rasa realization.',
    source: 'Abhinavagupta, Abhinavabhāratī & Tantrāloka; Jagannātha, Rasagaṅgādhara',
    contrastTerm: 'Laukika-sukha (ordinary utilitarian or egoistic pleasure)',
    teachingCue:
      'Contrast eating chocolate (practical craving diminishes with satiety) with camatkāra (suspended awe where subject-object grasping pauses).',
  },
  {
    term: 'Sahṛdaya',
    transliteration: 'सहृदय',
    tradition: 'Sanskrit Poetics',
    meaning:
      'Literally "with-heart": the attuned, cultivated connoisseur whose inner mirror of mind resonates seamlessly with poetic suggestion and dramatic rasa.',
    source: 'Ānandavardhana, Dhvanyāloka 1.1; Abhinavagupta, Locana',
    contrastTerm: 'Śuṣka-mīmāṃsaka / Arasika (dry literalist or insensible listener)',
    teachingCue:
      'Pair sahṛdaya with Hume’s "true judge": both reject pure anything-goes relativism by requiring cultivated perceptual-affective responsiveness.',
  },
  {
    term: 'Mono no aware',
    transliteration: '物の哀れ',
    tradition: 'Japanese Aesthetics (Edo Kokugaku)',
    meaning:
      'A poignant, deeply felt sensitivity to the beauty and impermanence of things—especially fleeting cherry blossoms, autumn leaves, and human longing.',
    source: 'Motoori Norinaga, Tama no ogushi (on The Tale of Genji)',
    contrastTerm: 'Kanzen-chōaku (Confucian/Buddhist moral didacticism in literature)',
    teachingCue:
      'Show how Norinaga defended The Tale of Genji against moralists: Genji’s value lies not in preaching virtue, but in awakening delicate empathy for impermanence.',
  },
  {
    term: 'Yūgen',
    transliteration: '幽玄',
    tradition: 'Japanese Noh & Poetics',
    meaning:
      'Profound, veiled grace and mysterious depth dimly sensed beneath surface stillness rather than overtly exhibited.',
    source: 'Fujiwara no Shunzei; Zeami Motokiyo, Fūshikaden & Kakyō',
    contrastTerm: 'Explicit theatricality or bright ornamental display (hade)',
    teachingCue:
      'Cite Zeami’s image: watching wild geese appear and vanish in mist, or seeing only the restrained poise of an actor that hints at vast inner sorrow.',
  },
  {
    term: 'Wabi-sabi',
    transliteration: '侘び寂び',
    tradition: 'Japanese Tea & Everyday Aesthetics',
    meaning:
      'An aesthetic ideal honoring austere simplicity, asymmetry, weathering, and incomplete, rustic impermanence (wabi: quiet poverty; sabi: aged patina).',
    source: 'Sen no Rikyū (Nanpōroku tradition); Okakura Kakuzō, The Book of Tea (1906)',
    contrastTerm: 'Classical Greek symmetria / polished monumental perfection',
    teachingCue:
      'Compare a cracked, repaired Raku tea bowl (kintsugi/wabi-sabi) with a gleaming symmetrical marble statue to expose Western perfection bias.',
  },
  {
    term: 'Hamartia',
    transliteration: 'ἁμαρτία',
    tradition: 'Aristotelian Poetics',
    meaning:
      'A decisive tragic error in judgment, ignorance of circumstance, or misstep—distinct from deep moral wickedness—that triggers the hero’s reversal of fortune.',
    source: 'Aristotle, Poetics 13 (1453a7–17)',
    contrastTerm: 'Mochthēria (deliberate moral depravity or villainy)',
    teachingCue:
      'Correct the "fatal moral flaw" cliché: Oedipus’s hamartia is acting on tragic ignorance of his parentage, not wicked malice.',
  },
  {
    term: 'Peripeteia & Anagnōrisis',
    transliteration: 'περιπέτεια / ἀναγνώρισις',
    tradition: 'Aristotelian Poetics',
    meaning:
      'Reversal of action into its opposite (peripeteia) and sudden shift from ignorance to recognition (anagnōrisis), ideally coinciding in a complex tragic plot.',
    source: 'Aristotle, Poetics 11 (1452a22–b8)',
    contrastTerm: 'Simple episodic plot (haplous mythos) lacking causal reversal',
    teachingCue:
      'Use Oedipus’s Corinthian messenger: intending to reassure Oedipus, his news both reverses Oedipus’s fortune and reveals his true identity.',
  },
  {
    term: 'Kalokagathia',
    transliteration: 'καλοκαγαθία',
    tradition: 'Classical Greek Ethics & Aesthetics',
    meaning:
      'The classical Greek ideal uniting the beautiful/noble (kalon) and the morally good (agathon) in harmonious character and civic excellence.',
    source: 'Plato, Symposium & Republic III; Aristotle, Nicomachean Ethics',
    contrastTerm: 'Kantian separation of aesthetic beauty from the moral good (KU §§4–5)',
    teachingCue:
      'Note the historical shift: Greeks fused kalon and agathon, whereas Kant carefully pries apart taste from moral concepts to secure aesthetic autonomy.',
  },
  {
    term: 'Cognitio Sensitiva',
    transliteration: 'cognitio sensitiva',
    tradition: 'German Rationalist Aesthetics',
    meaning:
      'Sensory or "sensitive" cognition—clear yet confused (non-distinct) perceptual richness—which Baumgarten established as aesthetics’ proper domain.',
    source: 'Alexander Gottlieb Baumgarten, Aesthetica §1 (1750)',
    contrastTerm: 'Cognitio intellectualis / logica (distinct conceptual analysis)',
    teachingCue:
      'Explain why "confused" for Leibniz/Baumgarten isn’t an insult: it means fused/undivided richness of sense details rather than abstract dissection.',
  },
  {
    term: 'Sensus Communis',
    transliteration: 'sensus communis aestheticus',
    tradition: 'Kantian Aesthetics',
    meaning:
      'The presupposed ideal capacity to judge through feeling from a universal standpoint, enabling a subjective judgment of taste to demand universal assent.',
    source: 'Immanuel Kant, Critique of the Power of Judgment §§20–22, §40',
    contrastTerm: 'Gemeiner Menschenverstand (vulgar/ordinary empirical common sense)',
    teachingCue:
      'Stress that sensus communis is a normative "ought" presupposed by taste, never an opinion poll of how neighbors actually vote.',
  },
  {
    term: 'Pulchritudo Vaga vs. Adhaerens',
    transliteration: 'pulchritudo vaga / adhaerens',
    tradition: 'Kantian Aesthetics',
    meaning:
      'Free beauty (judged with no concept of what the object ought to be, like flowers or arabesques) versus adherent beauty (constrained by a concept of purpose, like horses or churches).',
    source: 'Immanuel Kant, Critique of the Power of Judgment §16',
    contrastTerm: 'Das Angenehme (the merely sensory Agreeable)',
    teachingCue:
      'Ask: why might tribal tattoos on a warrior’s face disturb Kant’s §16 judgment? Because a concept of human dignity constrains free ornamentation.',
  },
  {
    term: 'Einfühlung',
    transliteration: 'Einfühlung',
    tradition: '19th-Century German Aesthetics',
    meaning:
      'Literally "feeling-into": aesthetic empathy whereby an observer projects bodily kinaesthetic feelings and inner vitality into lines, arches, or landscapes.',
    source: 'Robert Vischer (1873); Theodor Lipps, Ästhetik (1903)',
    contrastTerm: 'Abstraktion (Wilhelm Worringer’s impulse toward geometric stillness)',
    teachingCue:
      'Explain how "empathy" entered English psychology via Titchener translating aesthetic Einfühlung—feeling oneself soar with a Gothic spire.',
  },
  {
    term: 'Tönend bewegte Formen',
    transliteration: 'tönend bewegte Formen',
    tradition: 'Musical Formalism',
    meaning:
      'Tonally moving forms—Eduard Hanslick’s definition of the sole content and object of pure instrumental music, resisting emotional-programmatic reduction.',
    source: 'Eduard Hanslick, Vom Musikalisch-Schönen (1854), Ch. 3',
    contrastTerm: 'Gefühlsästhetik (aesthetics treating music as a language of specific emotions)',
    teachingCue:
      'Note Hanslick’s precision: music can mirror the *dynamics* (motion, crescendo, tension) of feeling without literally naming jealousy or despair.',
  },
  {
    term: 'Seeing-in & Twofoldness',
    transliteration: 'seeing-in / twofoldness',
    tradition: 'Analytic Philosophy of Depiction',
    meaning:
      'The perceptual capacity distinctive of pictures in which one is simultaneously aware of both the marked flat surface (configurational aspect) and the depicted scene (recognitional aspect).',
    source: 'Richard Wollheim, Art and Its Objects (2nd ed., 1980); Painting as an Art (1987)',
    contrastTerm: 'Gombrichian illusionistic alternation (seeing-as duck/rabbit switching)',
    teachingCue:
      'Point to thick Rembrandt impasto: you don’t blink back and forth between paint and face; you see the face *in* the swirling paint simultaneously.',
  },
  {
    term: 'Exemplification',
    transliteration: 'exemplification',
    tradition: 'Goodmanian Aesthetics & Semiotics',
    meaning:
      'A mode of reference requiring both possession of a property/label and reference back to it (as a tailor’s swatch exemplifies color and texture, not size); expression is metaphorical exemplification.',
    source: 'Nelson Goodman, Languages of Art (1968), Ch. 2',
    contrastTerm: 'Denotation (referring to objects without needing to possess the label)',
    teachingCue:
      'A word "red" denotes red things without being red; a red fabric swatch *exemplifies* redness because it both is red and points to that sample label.',
  },
  {
    term: 'Make-Believe & Quasi-Emotion',
    transliteration: 'make-believe / quasi-fear',
    tradition: 'Analytic Aesthetics of Fiction',
    meaning:
      'Using artworks as props governed by principles of generation to prescribe imaginings, generating real physiological arousal (quasi-fear) without literal existential belief.',
    source: 'Kendall Walton, "Fearing Fictions" (1978); Mimesis as Make-Believe (1990)',
    contrastTerm: 'Coleridgean "willing suspension of disbelief" (epistemic illusion model)',
    teachingCue:
      'Charles sweats at the Green Slime without fleeing the theater: real pulse, zero belief in danger, fictional truth that he fears the Slime.',
  },
  {
    term: 'Aura',
    transliteration: 'Aura',
    tradition: 'Frankfurt School Critical Aesthetics',
    meaning:
      'The unique apparition of a distance, however near it may be—bound to an original artwork’s singular presence in space-time and cultic tradition, shattered by mechanical reproduction.',
    source: 'Walter Benjamin, "The Work of Art in the Age of Mechanical Reproduction" (1936)',
    contrastTerm: 'Ausstellungswert (exhibition value of reproducible photography and film)',
    teachingCue:
      'Note Benjamin’s ambivalence: losing aura strips bourgeois fetishism and opens democratic critique, yet fascism weaponizes mass aesthetics.',
  },
  {
    term: 'Ethicism vs. Autonomism',
    transliteration: 'ethicism / autonomism',
    tradition: 'Value Theory & Ethical Criticism of Art',
    meaning:
      'The debate over whether an artwork’s ethical defects pro tanto count as aesthetic defects (Gaut’s Ethicism) or leave aesthetic value wholly untouched (Radical Autonomism).',
    source: 'Berys Gaut, "The Ethical Criticism of Art" (1998); Carroll (1996)',
    contrastTerm: 'Immoralism (the claim that moral flaws can sometimes enhance aesthetic merit)',
    teachingCue:
      'Keep "pro tanto" sharp: Ethicism doesn’t say an immoral film is aesthetically worthless overall—only that its endorsement of evil mars it aesthetically.',
  },
  {
    term: 'Imaginative Resistance',
    transliteration: 'imaginative resistance',
    tradition: 'Philosophy of Fiction & Moral Psychology',
    meaning:
      'The systematic reluctance or inability of readers to imagine or make-believe an author’s deviant moral claim (e.g., "murder of infants was morally right"), despite easily imagining wild physical impossibilities.',
    source: 'David Hume (1757); Kendall Walton (1994); Tamar Szabó Gendler (2000)',
    contrastTerm: 'Alethic/empirical suspension of disbelief (accepting dragons or time travel)',
    teachingCue:
      'Ask why a story with talking dragons goes down smoothly, yet "And so killing her baby was right" hits a cognitive wall ("won’t" vs. "can’t").',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ================= 1. RASA, DHVANI & GLOBAL AESTHETICS (6) =================
  {
    id: 'bhava-rasa-typology',
    name: 'Sthāyibhāva-Rasa Typology & Bhaktirasa',
    tier: 'Basic',
    subfield: SF.RASA_GLOBAL,
    definition:
      'The classical Sanskrit taxonomy mapping eight (later nine) durable psychological dispositions (sthāyibhāvas) to corresponding aesthetic rasas, alongside later devotional expansions.',
    intuitiveAnalogy:
      'Raw emotional ingredients (love, grief, anger, courage) sit like unbrewed spices in memory until theatrical presentation cooks them into nine distinct, savor-worthy flavors (rasas).',
    mechanism:
      'Bharata pairs rati->śṛṅgāra (erotic), hāsa->hāsya (comic), śoka->karuṇa (compassionate), krodha->raudra (furious), utsāha->vīra (heroic), bhaya->bhayānaka (terrible), jugupsā->bībhatsa (odious), and vismaya->adbhuta (wonderous). Kashmiri theorists add śama/tattvajñāna->śānta (tranquil), while Rūpa Gosvāmī’s Bhaktirasāmṛtasindhu elevates kṛṣṇa-rati into bhakti-rasa.',
    nuanceAndEdgeCases:
      'Rasābhāsa ("semblance of rasa") occurs when an emotion is inappropriately directed (e.g., an animal’s love or unrequited lust toward a sage’s wife), turning serious śṛṅgāra toward comic irony rather than pure rasa.',
    argueAndTeachPlaybook:
      'When distinguishing Indian aesthetics from Aristotle, note that Bharata accommodates all nine affective registers—not just pity and fear—and carefully polices rasābhāsa against misplaced sentimentality.',
    linkedConceptIds: ['rasa-sadharanikarana', 'abhinavagupta-vighnas-camatkara', 'rasa-sutras-four-interpreters'],
    linkedSuiteIds: ['indian-philosophy', 'axiology'],
    primarySource: 'Bharata Muni, Nāṭyaśāstra Ch. 6; Rūpa Gosvāmī, Bhaktirasāmṛtasindhu (16th c.)',
    recallAnchor: '8 Bharata sthāyibhāvas -> 8 rasas + Abhinava’s Śānta (9th) + Gosvāmī’s Bhakti.',
  },
  {
    id: 'abhinavagupta-vighnas-camatkara',
    name: 'Abhinavagupta’s Seven Vighnas & Camatkāra',
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    definition:
      'The Kashmir Śaiva analysis of aesthetic realization (rasāsvāda) as non-ordinary (alaukika) luminous wonder (camatkāra) achieved by clearing seven psychological and dramatic obstacles (vighnas).',
    intuitiveAnalogy:
      'Like polishing dust and glare off a mirror so the room’s light shines back whole: drama removes personal anxiety and skepticism so consciousness tastes its own unobstructed vitality.',
    mechanism:
      'Abhinavagupta identifies seven obstacles: implausibility (pratītyupāya-vaikalya), spatial-temporal ego-fixation ("this grief is mine/my enemy’s"), personal distress/attachment, absence of primary sensory presentation, lack of clarity, non-predominance of the sthāyibhāva, and doubt. Sādhāraṇīkaraṇa, music, costume, and poetic suggestion clear all seven, leaving pure unbroken savoring (carvaṇā / camatkāra).',
    nuanceAndEdgeCases:
      'Even karuṇa-rasa (tragic sorrow) feels blissful in Abhinavagupta because ego-bounded personal grief (śoka) is dissolved; aesthetic sorrow is awareness tasting its own freedom from practical threat.',
    argueAndTeachPlaybook:
      'Compare Abhinava’s seven vighnas directly with Kantian interestedness: both explain why ego-stakes destroy aesthetic judgment, but Abhinava treats rasa as active shared consciousness rather than dry detachment.',
    linkedConceptIds: ['rasa-sadharanikarana', 'bhava-rasa-typology', 'kantian-disinterestedness'],
    linkedSuiteIds: ['indian-philosophy', 'consciousness-studies', 'phenomenology'],
    primarySource: 'Abhinavagupta, Abhinavabhāratī on Nāṭyaśāstra 6.31',
    recallAnchor: 'Remove 7 vighnas -> ego drops -> alaukika camatkāra (obstacle-free savoring).',
  },
  {
    id: 'rasa-sutras-four-interpreters',
    name: 'The Four Classical Interpretations of Bharata’s Rasa Sūtra',
    tier: 'Expert',
    subfield: SF.RASA_GLOBAL,
    definition:
      'The four rival Kashmiri hermeneutics of saṃyoga ("conjunction") and niṣpatti ("realization") in Bharata’s Rasa Sūtra: Lollaṭa, Śaṅkuka, Bhaṭṭa Nāyaka, and Abhinavagupta.',
    intuitiveAnalogy:
      'Seeing a great tragedy, four theorists ask where the emotion lives: generated in the hero (Lollaṭa), inferred from the actor’s mask (Śaṅkuka), brewed by poetic detachment (Nāyaka), or awakened inside the spectator (Abhinavagupta).',
    mechanism:
      'Bhaṭṭa Lollaṭa (utpatti-vāda, Mīmāṃsā-inflected) holds rasa is causally generated in the original character and imputed to the actor. Śaṅkuka (anumiti-vāda, Nyāya-inflected) models uptake as inference via citraturaganyāya ("like a painted horse"). Bhaṭṭa Nāyaka (bhukti-vāda) introduces bhāvakatva (universalization) and bhojakatva (serene enjoyment). Abhinavagupta (abhivyakti-vāda) adopts universalization while grounding realization in vyañjanā (suggestion) manifesting latent vāsanās.',
    nuanceAndEdgeCases:
      'Abhinavagupta adopts Bhaṭṭa Nāyaka’s sādhāraṇīkaraṇa insight yet rejects Nāyaka’s two extra semantic functions (bhāvakatva/bhojakatva) as unnecessary once Ānandavardhana’s vyañjanā is accepted.',
    argueAndTeachPlaybook:
      'Map each school onto modern analytic aesthetics: Lollaṭa looks like historical expressionism, Śaṅkuka like cognitive inference, and Abhinavagupta blends phenomenology with semantic emergence.',
    linkedConceptIds: ['rasa-sadharanikarana', 'dhvani-suggestion', 'abhinavagupta-vighnas-camatkara'],
    linkedSuiteIds: ['indian-philosophy', 'epistemology', 'logic'],
    primarySource: 'Abhinavagupta, Abhinavabhāratī; Mammaṭa, Kāvyaprakāśa Ch. 4',
    recallAnchor: 'Lollaṭa (production) -> Śaṅkuka (inference) -> Nāyaka (enjoyment) -> Abhinava (manifestation).',
  },
  {
    id: 'kuntaka-vakrokti',
    name: 'Kuntaka’s Vakrokti (Artfully Oblique Expression)',
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    definition:
      'Kuntaka’s systematic theory that poeticity (kāvyatva) resides in vakrokti—"strikingly curved or oblique utterance" born of the poet’s creative artistry (kavi-vyāpāra) across six linguistic levels.',
    intuitiveAnalogy:
      'If prose marches in a straight line to report facts, poetry dances along a deliberate curve so every phonetic beat, compound, and scene startles the imagination with fresh unity.',
    mechanism:
      'Rejecting narrow reduction of vakrokti to a single punning ornament, Kuntaka’s Vakroktijīvita analyzes creative obliquity across phoneme arrangement (varṇa-vinyāsa), stem/affix choices, sentence structure, episode (prakaraṇa), and whole composition (prabandha), balancing form (śabda) and content (artha) in mutual rivalry (spardhā).',
    nuanceAndEdgeCases:
      'Unlike strict dhvani purists, Kuntaka incorporates rasa and dhvani within high-level contextual vakrokti while rescuing poetic structure (including well-turned figures) as integral to beauty rather than mere decoration.',
    argueAndTeachPlaybook:
      'Pair Kuntaka with Russian Formalism’s ostranenie (defamiliarization): both locate literariness in artistic deviation from automatized everyday speech without divorcing craft from meaning.',
    linkedConceptIds: ['dhvani-suggestion', 'mammata-kavya-guna-dosha', 'bell-significant-form'],
    linkedSuiteIds: ['indian-philosophy', 'aesthetics'],
    primarySource: 'Kuntaka, Vakroktijīvita (10th–11th c.), Ch. 1',
    recallAnchor: 'Poetic soul = kavi-vyāpāra’s 6-level oblique turn (vakrokti), not dry literal report.',
  },
  {
    id: 'mammata-kavya-guna-dosha',
    name: 'Mammaṭa’s Kāvyaprakāśa & Mahimabhaṭṭa’s Anumāna Challenge',
    tier: 'Advanced',
    subfield: SF.RASA_GLOBAL,
    definition:
      'The scholastic consolidation of Sanskrit poetics balancing dhvani against Mahimabhaṭṭa’s inferentialist reduction (kāvyānumiti) and clarifying how literary excellence (guṇa) and blemish (doṣa) serve rasa.',
    intuitiveAnalogy:
      'Mahimabhaṭṭa insists poetic suggestion is just rapid detective inference; Mammaṭa answers that a logical syllogism lacks the direct, unforced glow of suggested rasa.',
    mechanism:
      'In Vyaktiviveka, Mahimabhaṭṭa argues every purported instance of dhvani is actually logical inference (anumāna) from textual premises (vyāpti). Mammaṭa’s Kāvyaprakāśa (Ch. 5) refutes inferentialism by showing poetic signs lack invariant concomitance (vyāpti) and fallaciously conflate psychological suggestion with deductive proof, while classifying guṇas (mādhurya, ojas, prasāda) as attributes of rasa rather than bare sounds.',
    nuanceAndEdgeCases:
      'Because poetic inference lacks universal invariability (anaikāntikatva), what fails as a valid Nyāya syllogism succeeds brilliantly as suggestive kāvya—proving vyañjanā cannot collapse into anumāna.',
    argueAndTeachPlaybook:
      'Use Mammaṭa vs. Mahimabhaṭṭa to illustrate why aesthetics resists reduction to formal epistemology: defeasible poetic resonance thrives where deductive certainty breaks down.',
    linkedConceptIds: ['dhvani-suggestion', 'rasa-sutras-four-interpreters', 'sibley-supervenience-zangwill'],
    linkedSuiteIds: ['indian-philosophy', 'logic', 'epistemology'],
    primarySource: 'Mahimabhaṭṭa, Vyaktiviveka (11th c.); Mammaṭa, Kāvyaprakāśa (11th c.) Chs. 1, 5, 8',
    recallAnchor: 'Mahimabhaṭṭa: dhvani = anumāna; Mammaṭa: poetic signs lack invariant vyāpti.',
  },
  {
    id: 'japanese-wabi-yugen-aware',
    name: 'Japanese Aesthetics: Mono no Aware, Yūgen & Wabi-Sabi',
    tier: 'Intermediate',
    subfield: SF.RASA_GLOBAL,
    definition:
      'A constellation of Japanese aesthetic categories valuing poignant sensitivity to impermanence (mono no aware), veiled evocative depth (yūgen), and weathered rustic simplicity (wabi-sabi / shadow).',
    intuitiveAnalogy:
      'Rather than immortalizing a god in flawless white marble, Japanese aesthetics lingers over a moss-grown stone lantern or a dim lacquer bowl catching candlelight in shadow.',
    mechanism:
      'Motoori Norinaga defines mono no aware as deep affective resonance with fleeting things independent of moral preaching. Zeami’s Noh treatises pair external flower (hana) with deep veiled grace (yūgen). Tea aesthetics (Rikyū, Okakura) and Tanizaki’s In Praise of Shadows prize patina, asymmetry, empty space (ma), and dimmed light over harsh symmetry.',
    nuanceAndEdgeCases:
      'Wabi-sabi is neither sloppy neglect nor mere poverty; it demands disciplined discernment (like Rikyū sweeping clean paths and scattering a few autumn leaves purposefully).',
    argueAndTeachPlaybook:
      'Use Japanese aesthetics to critique Kantian/classical symmetry assumptions and show Yuriko Saito’s direct philosophical debt to tea aesthetics and ephemerality.',
    linkedConceptIds: ['saito-everyday-aesthetics', 'bhava-rasa-typology', 'kuntaka-vakrokti'],
    linkedSuiteIds: ['applied-philosophy', 'axiology'],
    primarySource: 'Zeami, Fūshikaden; Norinaga, Tama no ogushi; Tanizaki, In Praise of Shadows (1933)',
    recallAnchor: 'Aware (poignant transience) + Yūgen (veiled depth) + Wabi-sabi (patina & restraint).',
  },

  // ================= 2. CLASSICAL MIMESIS, TRAGEDY & KATHARSIS (6) =================
  {
    id: 'plato-ion-divine-madness',
    name: 'Plato’s Ion: Divine Inspiration (Enthousiasmos) vs. Technē',
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'Socrates’s argument in the Ion (and Phaedrus) that rhapsodes and poets speak finely not through rational craft-knowledge (technē/epistēmē), but through divinely possessed madness (theia mania).',
    intuitiveAnalogy:
      'Like a series of iron rings dangling from a lodestone: the Muse magnetizes Homer, Homer magnetizes Ion, and Ion magnetizes the weeping crowd—yet the rings possess no metallurgy of their own.',
    mechanism:
      'If poetry were a technē (like medicine or chariot-driving), Ion would be able to judge all poets uniformly and match specialists on military or medical topics. Because Ion excels solely on Homer when entranced, Socrates concludes poetry stems from divine dispensation (theia moira), leaving the poet "out of his mind."',
    nuanceAndEdgeCases:
      'Ion is simultaneously complimentary (poets as sacred winged things) and epistemically devastating: inspiration conveys no accountable expertise, foreshadowing Republic X’s banishment.',
    argueAndTeachPlaybook:
      'Contrast Plato’s external magnetic Muse with Kant’s account of genius (§46) as nature giving the rule *through* the artist’s own cognitive faculties.',
    linkedConceptIds: ['mimesis-katharsis', 'kant-sublime-aesthetic-ideas', 'aristotle-mythos-hamartia'],
    linkedSuiteIds: ['western-philosophy', 'epistemology'],
    primarySource: 'Plato, Ion (533d–536d) & Phaedrus (245a)',
    recallAnchor: 'Magnetic rings: inspiration (enthousiasmos) ≠ accountable craft-knowledge (technē).',
  },
  {
    id: 'aristotle-mythos-hamartia',
    name: 'Aristotelian Mythos, Hamartia & Complex Plot',
    tier: 'Basic',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'Aristotle’s structural anatomy of tragedy where causal necessity/probability binds plot (mythos), an intelligible tragic error (hamartia), reversal (peripeteia), and recognition (anagnōrisis).',
    intuitiveAnalogy:
      'Tragedy is a precision clockwork of human choices: a basically decent person makes one catastrophic miscalculation in ignorance, and the very attempt to avoid disaster snaps the spring.',
    mechanism:
      'In Poetics 9 and 13, Aristotle declares poetry more philosophical than history because plot exhibits universal patterns ("what a certain kind of person will likely or necessarily do"). The finest tragedy avoids pure villains or spotless saints, centering on an intermediate figure undone by hamartia—ideally through a complex plot where peripeteia and anagnōrisis coincide (Sophocles’s Oedipus).',
    nuanceAndEdgeCases:
      'Translating hamartia as "moral character flaw" (like hubris) distorts Poetics 13; in Greek usage and Aristotle’s Ethics (EN V.8), hamartia primarily denotes an error or misstep in ignorance of particulars.',
    argueAndTeachPlaybook:
      'When teaching Oedipus, challenge students to name his mistake: not arrogance in general, but slaying an unknown elder and marrying without verifying origins.',
    linkedConceptIds: ['mimesis-katharsis', 'katharsis-interpretations', 'hegel-tragedy-end-of-art'],
    linkedSuiteIds: ['western-philosophy', 'ethics'],
    primarySource: 'Aristotle, Poetics 6, 9, 11, 13 (1450a–1453a)',
    recallAnchor: 'Mythos > ēthos; hamartia = tragic miscalculation; best plot fuses peripeteia + anagnōrisis.',
  },
  {
    id: 'katharsis-interpretations',
    name: 'The Katharsis Debate: Purgation, Calibration & Clarification',
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'The three rival scholarly readings of Aristotelian tragic katharsis: medical purgation (Bernays), ethical-affective moderation (Nussbaum/Belfiore), and intellectual clarification (Golden).',
    intuitiveAnalogy:
      'Does tragedy act like a medical laxative draining excess emotion, an ethical gym calibrating how much pity/fear to feel, or a lens clarifying what deserves pity and fear?',
    mechanism:
      'Jacob Bernays (1857) cited Politics VIII’s orgiastic music passage to read katharsis medically as homeopathic evacuation of pent-up pity/fear. Later Aristotelians (e.g., Golden) argue Poetics 4 links mimesis to cognitive learning ("this is that"), making katharsis an intellectual clarification of universal tragic structures, while virtue-ethicists (Nussbaum) emphasize habituation of appropriate emotional responsiveness.',
    nuanceAndEdgeCases:
      'Aristotle never explicitly defines katharsis inside our extant Poetics (promising an explanation in Politics VIII or the lost Book II on comedy), leaving all three accounts textually contested.',
    argueAndTeachPlaybook:
      'Note how Hume ("Of Tragedy") and Abhinavagupta resolve the painful-pleasure riddle differently from medical purgation: via rhetorical conversion or de-individuated savoring.',
    linkedConceptIds: ['mimesis-katharsis', 'aristotle-mythos-hamartia', 'paradox-of-fiction'],
    linkedSuiteIds: ['western-philosophy', 'ethics', 'philosophy-of-mind'],
    primarySource: 'Aristotle, Poetics 6 (1449b24–28) & Politics VIII.7 (1341b32–1342a15)',
    recallAnchor: '3 Katharsis camps: Medical Purgation (Bernays) vs Ethical Calibration vs Cognitive Clarification.',
  },
  {
    id: 'longinus-hypsos-five-sources',
    name: 'Longinus’s Hypsos & The Five Sources of Sublimity',
    tier: 'Intermediate',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'Longinus’s Hellenistic-Roman framework defining literary sublimity (hypsos) as an echo of a great soul (megalophrosynē) that transports audiences through five interacting technical and innate sources.',
    intuitiveAnalogy:
      'Ordinary persuasion is an advocate calmly winning your vote; sublimity is a sudden lightning bolt that lifts you off your seat before you even decide to clap.',
    mechanism:
      'In Peri Hypsous (§8), Longinus pairs two innate capacities—grandeur of thought and vehement, inspired passion—with three teachable rhetorical arts: skillful deployment of figures, noble diction/metaphor, and dignified word-arrangement (synthesis). He illustrates sublimity across Homer, Sappho’s Fragment 31, Demosthenes, and Genesis ("Let there be light").',
    nuanceAndEdgeCases:
      'Longinus explicitly rejects flawless, timid correctness in favor of bold greatness that risks occasional slips—anticipating Romantic defenses of flawed genius over sterile academic polish.',
    argueAndTeachPlaybook:
      'Use Longinus to bridge ancient rhetoric and 18th-century Burke/Kant: Boileau’s 1674 translation ignited modern debates over the sublime.',
    linkedConceptIds: ['burke-terror-sublime', 'kant-sublime-aesthetic-ideas', 'plato-ion-divine-madness'],
    linkedSuiteIds: ['western-philosophy', 'aesthetics'],
    primarySource: 'Longinus, On the Sublime (Peri Hypsous, 1st c. CE) §§1, 7–9, 33',
    recallAnchor: 'Longinus: 2 innate (great thought, passion) + 3 artistic (figures, diction, composition) -> ekstasis.',
  },
  {
    id: 'plotinus-intellectual-beauty',
    name: 'Plotinus’s Anti-Symmetry & Intelligible Beauty',
    tier: 'Advanced',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'Plotinus’s Neoplatonic refutation of Stoic proportionality (symmetria) and Plato’s third-remove critique, arguing sensible beauty radiates directly from intelligible Form (Nous) and the One.',
    intuitiveAnalogy:
      'A living face in motion is more radiant than a mathematically balanced corpse; therefore beauty cannot be mere geometric symmetry—it is the light of Form shining into matter.',
    mechanism:
      'In Enneads I.6, Plotinus argues simple things (pure sunlight, gold, lightning, a single pure color or moral virtue) are beautiful despite having no parts to symmetrize, proving beauty is formal unity illuminating matter rather than part-to-part ratio. In Enneads V.8, he reverses Plato’s Republic X: Phidias’s Zeus did not copy a sensible model, but directly beheld the intelligible Form in Nous.',
    nuanceAndEdgeCases:
      'Plotinus thus transforms aesthetics into an ascent of the soul: turning away from outward bodily images toward inner moral sculpting ("carve your own statue") until uniting with the formless Good.',
    argueAndTeachPlaybook:
      'Show how Plotinus rescues artistic creativity from Plato’s "three removes" charge centuries before Renaissance Neoplatonism and Schopenhauer’s Ideas.',
    linkedConceptIds: ['mimesis-katharsis', 'plato-ion-divine-madness', 'hegel-tragedy-end-of-art'],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource: 'Plotinus, Enneads I.6 (On Beauty) & V.8 (On the Intelligible Beauty)',
    recallAnchor: 'Simple light/gold lack parts yet shine -> Beauty = Form/Nous shining, not Stoic symmetria.',
  },
  {
    id: 'hegel-tragedy-end-of-art',
    name: 'Hegel’s Stages of Art, Tragic Collision & End of Art',
    tier: 'Expert',
    subfield: SF.MIMESIS_TRAGEDY,
    definition:
      'Hegel’s dialectical philosophy of art as the sensuous shining of the Idea (das sinnliche Scheinen der Idee), unfolding through Symbolic, Classical, and Romantic forms and diagnosing tragic collision as clashing one-sided rights.',
    intuitiveAnalogy:
      'In Sophocles’s Antigone, neither Creon nor Antigone is a cartoon villain; each champions an authentic half of ethical life—state law vs. family piety—so tragedy shatters their one-sidedness to restore ethical totality.',
    mechanism:
      'Hegel maps art’s history by Idea-to-matter balance: Symbolic (pyramid/Oriental: Idea overwhelms form), Classical (Greek sculpture: perfect unity of spirit and body), Romantic (Christian painting/music/poetry: spirit outgrows sensuous material). Because modern freedom grasps Absolute Spirit conceptually in philosophy, art ceases to be humanity’s highest organ of truth ("thing of the past"), though artworks remain enduringly made.',
    nuanceAndEdgeCases:
      'Hegel’s "End of Art" does NOT predict artists will stop creating (as Arthur Danto later reframed post-historical pluralism); it means art yields ultimate epistemic primacy to religion and philosophy.',
    argueAndTeachPlaybook:
      'Contrast Hegel’s ethical-collision model of tragedy with Aristotle’s individual hamartia and Schopenhauer’s pessimistic resignation of the Will.',
    linkedConceptIds: ['aristotle-mythos-hamartia', 'danto-indiscernibles', 'plotinus-intellectual-beauty'],
    linkedSuiteIds: ['western-philosophy', 'philosophical-schools', 'political-philosophy'],
    primarySource: 'G. W. F. Hegel, Lectures on Aesthetics (Introduction & Part III, Dramatic Poetry)',
    recallAnchor: 'Symbolic -> Classical (peak form) -> Romantic -> Philosophy supersedes art’s highest epistemic role.',
  },

  // ================= 3. TASTE, DISINTERESTEDNESS & THE SUBLIME (6) =================
  {
    id: 'baumgarten-cognitio-sensitiva',
    name: 'Baumgarten’s Founding of Aesthetics as Cognitio Sensitiva',
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'Alexander Baumgarten’s coinage of "aesthetics" (1735/1750) as the gnoseological science of sensitive cognition—treating perceptual vividness as an autonomous cognitive perfection alongside logic.',
    intuitiveAnalogy:
      'Leibnizian logic analyzes an oak tree into botanical taxonomy; Baumgartenian aesthetics grasps the whole sensory shimmer, bark, shade, and mood of the tree in one rich intuitive stroke.',
    mechanism:
      'Building on Leibniz-Wolffian epistemology, Baumgarten separates logic (clear and distinct intellectual concepts) from aesthetics (clear and "confused"/fused sensory representations, cognitio sensitiva). Beauty is the perfection of sensitive cognition as such—not a flawed draft of science, but an "analogue of reason" (analogon rationis) with its own richness, liveliness, and coherence.',
    nuanceAndEdgeCases:
      'Kant later rejects Baumgarten’s rationalist definition of beauty as "confused cognition of perfection" (KU §15), denying that beauty rests on any determinate concept of objective perfection.',
    argueAndTeachPlaybook:
      'Highlight Baumgarten’s double legacy: he rescued sensory art from Cartesian neglect while setting up the rationalist perfectionism Kant had to overthrow.',
    linkedConceptIds: ['kant-four-moments-priority', 'kantian-disinterestedness', 'bell-significant-form'],
    linkedSuiteIds: ['western-philosophy', 'epistemology'],
    primarySource: 'Alexander Gottlieb Baumgarten, Meditationes (1735) & Aesthetica §1, §14 (1750)',
    recallAnchor: 'Baumgarten (1750): Logic = distinct concepts; Aesthetics = perfection of sensitive cognition.',
  },
  {
    id: 'burke-terror-sublime',
    name: 'Edmund Burke on Terror, Self-Preservation & the Empirical Sublime',
    tier: 'Basic',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'Edmund Burke’s empiricist contrast between Beauty (social, relaxing qualities like smallness, smoothness, and delicate variation) and the Sublime (pain-tinged delight grounded in terror contemplated from safety).',
    intuitiveAnalogy:
      'Watching a roaring thunderstorm from behind thick stone walls excites every nerve without harming you: the awe comes from confronting mortal danger at a safe remove.',
    mechanism:
      'In his 1757 Enquiry, Burke grounds passions in two instincts: society/sex (yielding positive pleasure of beauty via relaxation of bodily fibers) and self-preservation (yielding the sublime when ideas of pain, vastness, obscurity, infinity, or power stretch the nerves without actual destruction, producing "delight" rather than simple pleasure).',
    nuanceAndEdgeCases:
      'Notice the sharp split with Kant: Burke explains the sublime physiologically and empirically through nerve tension and danger-from-safety, whereas Kant deems physiological psychology insufficient for universal validity and grounds the sublime in rational autonomy.',
    argueAndTeachPlaybook:
      'Use Burke’s love of obscurity (Milton’s "darkness visible") against neoclassical clarity: why do misty chasms terrify more than crisp blueprints?',
    linkedConceptIds: ['longinus-hypsos-five-sources', 'kant-sublime-aesthetic-ideas', 'psychical-distance-aesthetic-attitude'],
    linkedSuiteIds: ['western-philosophy', 'philosophy-of-mind'],
    primarySource: 'Edmund Burke, A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful (1757), Parts I–IV',
    recallAnchor: 'Burke: Beauty = small/smooth/relaxing pleasure; Sublime = vast/obscure terror-from-safety ("delight").',
  },
  {
    id: 'hume-five-marks-true-judge',
    name: 'Hume’s Five Marks of the True Judge & Moral-Blemish Limit',
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'David Hume’s empiricist solution to the variance of taste: grounding normative aesthetic standards in the joint verdict of rare critics possessing five cultivated virtues, while acknowledging blameless vs. moral divergence.',
    intuitiveAnalogy:
      'Two kinsmen mocked for tasting leather and iron in a fine cask are vindicated when an iron key on a leather thong sits at the bottom: expert discernment tracks real subtle causes.',
    mechanism:
      'In "Of the Standard of Taste" (1757), Hume admits beauty is a sentiment rather than an object property, yet identifies relational structures naturally fitted to please healthy minds. Where casual viewers diverge, five traits pick out true judges: strong sense, delicate sentiment, practice, comparison, and freedom from prejudice. While blameless age/temperament preferences (Ovid vs. Tacitus) remain irreconcilable, moral viciousness in a work remains an aesthetic blemish we cannot endorse.',
    nuanceAndEdgeCases:
      'The closing caveat—that we cannot "enter into" vicious moral sentiments—directly prefigures contemporary debates over Imaginative Resistance and Ethicism.',
    argueAndTeachPlaybook:
      'Address the famous circularity charge against Hume (do good judges define great art or does great art identify good judges?): cite the test of time (Homer) and Cervantes’s key as independent anchors.',
    linkedConceptIds: ['kant-four-moments-priority', 'truth-in-fiction-imaginative-resistance', 'ethicism-autonomism-immoralism'],
    linkedSuiteIds: ['epistemology', 'western-philosophy', 'philosophical-schools'],
    primarySource: 'David Hume, "Of the Standard of Taste" (Four Dissertations, 1757)',
    recallAnchor: '5 marks: Strong Sense + Delicacy + Practice + Comparison + Prejudice-Freedom -> Joint Verdict.',
  },
  {
    id: 'kant-four-moments-priority',
    name: 'Kant’s Four Moments, §9 Priority & Beauty as Symbol of Morality',
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'The architectural spine of Kant’s Analytic of the Beautiful across its four logical moments, culminating in §9’s causal reversal (judging precedes pleasure) and §59’s symbolic analogy to morality.',
    intuitiveAnalogy:
      'Why isn’t warm bathwater "beautiful"? Because the pleasure precedes judgment privately; in pure beauty, the mind’s effortless harmony in judging *is* what sparks a universally shareable pleasure.',
    mechanism:
      'Kant characterizes pure taste across four moments: Quality (disinterested liking), Quantity (universal validity without concepts), Relation (purposiveness without a purpose, form of finality), and Modality (exemplary necessity grounded in sensus communis). In §9 ("the key"), universal communicability of the free play of imagination and understanding precedes and generates pleasure. In §59, beauty symbolizes the morally good by mirroring freedom in sensible form without subordinating taste to moral rules.',
    nuanceAndEdgeCases:
      'Disinterestedness forbids caring whether the object *exists* for possession or moral perfection (§16 free vs. adherent beauty), yet §42 still treats immediate intellectual interest in *natural* beauty as marking a "good soul."',
    argueAndTeachPlaybook:
      'Always test learners on §9: asking "which comes first, judging or pleasure?" separates surface Kant summaries from deep comprehension.',
    linkedConceptIds: ['kantian-disinterestedness', 'kant-sublime-aesthetic-ideas', 'baumgarten-cognitio-sensitiva'],
    linkedSuiteIds: ['western-philosophy', 'axiology', 'ethics'],
    primarySource: 'Immanuel Kant, Critique of the Power of Judgment (1790), §§1–22, §59',
    recallAnchor: '4 Moments (Disinterested, Conceptless Universal, Purposiveness w/o Purpose, Exemplary) + §9 Judge->Pleasure.',
  },
  {
    id: 'kant-sublime-aesthetic-ideas',
    name: 'Kant’s Sublime, Genius & Aesthetic Ideas (§§23–49)',
    tier: 'Expert',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'Kant’s account of the Sublime (where imagination’s failure reveals reason’s supersensible infinity) alongside his theory of artistic Genius as the innate talent that produces inexhaustible "aesthetic ideas."',
    intuitiveAnalogy:
      'Confronting towering Alps or stormy seas stretches imagination past breaking point—yet that very defeat reminds us our moral reason towers even higher than mountains.',
    mechanism:
      'In the Mathematical Sublime (§§25–27), infinite magnitude defeats imaginative comprehension (Zusammenfassung), awakening reason’s idea of absolute totality; in the Dynamical Sublime (§28), overwhelming physical power contemplated from safety awakens our moral independence above nature. In fine art (§§46–49), Genius is the exemplary originality through which nature gives art its rule by expressing "aesthetic ideas"—inner intuitions of imagination to which no determinate concept is ever fully adequate.',
    nuanceAndEdgeCases:
      'Crucially, Kant insists sublimity strictly resides NOT in storms or pyramids themselves, but in our own mind’s rational vocation (Subreption occurs when we project that sublimity onto nature).',
    argueAndTeachPlaybook:
      'Distinguish Kant’s "aesthetic idea" (intuition too rich for any concept) from his "rational idea" (concept too vast for any sensible intuition)—a brilliant symmetry across the Third Critique.',
    linkedConceptIds: ['kant-four-moments-priority', 'burke-terror-sublime', 'longinus-hypsos-five-sources'],
    linkedSuiteIds: ['western-philosophy', 'metaphysics'],
    primarySource: 'Immanuel Kant, Critique of the Power of Judgment (1790), §§23–29, §§46–49',
    recallAnchor: 'Sublime = Imagination humbled / Reason exalted; Aesthetic Idea = intuition no concept exhausts.',
  },
  {
    id: 'psychical-distance-aesthetic-attitude',
    name: 'Psychical Distance & Dickie’s Critique of the Aesthetic Attitude',
    tier: 'Intermediate',
    subfield: SF.TASTE_SUBLIME,
    definition:
      'Early 20th-century theories locating aesthetic experience in a special psychological stance—Bullough’s "psychical distance" and Stolnitz’s disinterested attention—challenged by George Dickie’s "Myth of the Aesthetic Attitude."',
    intuitiveAnalogy:
      'A dense sea fog normally breeds panic about shipwrecks, yet Bullough notes that putting practical survival out of gear lets you marvel at its luminous silence—until you over-distance into cold detachment.',
    mechanism:
      'Edward Bullough ("Psychical Distance", 1912) defines aesthetic experience via putting the phenomenon "out of gear" with practical self-interests, governed by the "antinomy of distance" (utmost decrease of distance without its disappearance). Jerome Stolnitz defines the aesthetic attitude as "disinterested and sympathetic attention to any object for its own sake." In 1964, George Dickie objects that "disinterested attention" is a redundant myth: there is no special kind of *attention*, only ordinary paying attention versus being distracted by ulterior motives.',
    nuanceAndEdgeCases:
      'Dickie’s critique hits psychological *attitude* theories (Stolnitz) harder than Kantian transcendental *judgment* conditions, yet defenders like Nanay and Kemp argue focused object-directed attention still differs phenomenologically from instrumental scanning.',
    argueAndTeachPlaybook:
      'Use Othello’s jealous husband: if he rushes the stage to save Desdemona, he suffers "under-distancing"; if he counts iambs clinically, he suffers "over-distancing."',
    linkedConceptIds: ['kantian-disinterestedness', 'dickie-institutional-theory', 'abhinavagupta-vighnas-camatkara'],
    linkedSuiteIds: ['philosophy-of-mind', 'consciousness-studies'],
    primarySource: 'Edward Bullough (1912); Jerome Stolnitz (1960); George Dickie, "The Myth of the Aesthetic Attitude" (1964)',
    recallAnchor: 'Bullough: max closeness short of vanishing distance; Dickie: "disinterested attention" = merely attentive vs distracted.',
  },

  // ================= 4. FORMALISM, EXPRESSIONISM & AESTHETIC PROPERTIES (6) =================
  {
    id: 'bell-significant-form',
    name: 'Clive Bell’s Significant Form & The Circularity Problem',
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'Clive Bell’s uncompromising formalist theory identifying visual art exclusively by "significant form"—arrangements of lines and colors that evoke a sui generis "aesthetic emotion"—independent of narrative or representation.',
    intuitiveAnalogy:
      'Whether a Cézanne still life shows apples or the Pope, Bell says what makes it art is the electric musical geometry of colored planes—ignore the apples, hear the geometry.',
    mechanism:
      'In Art (1914), Bell argues every genuine artwork shares an essential quality, Significant Form, recognized only through the unique Aesthetic Emotion it stirs in sensitive observers. Representational elements ("descriptive painting") are irrelevant or distracting crutches; a visual work needs zero historical or literary context to move a viewer.',
    nuanceAndEdgeCases:
      'Bell’s famous circularity trap (criticized by Walton, Danto, and Dickie): Significant Form is defined as whatever causes Aesthetic Emotion, and Aesthetic Emotion is defined as what is stirred by Significant Form—offering no independent criterion.',
    argueAndTeachPlaybook:
      'Contrast Bell’s radical formalism (all content irrelevant) with Zangwill’s moderate formalism (some works are purely formal; others depend on representational content).',
    linkedConceptIds: ['sibley-supervenience-zangwill', 'hanslick-musical-formalism', 'walton-categories'],
    linkedSuiteIds: ['epistemology', 'aesthetics'],
    primarySource: 'Clive Bell, Art (1914), Ch. 1 ("The Aesthetic Hypothesis")',
    recallAnchor: 'Significant Form <-> Aesthetic Emotion (pure lines/colors, zero representation, famous circularity).',
  },
  {
    id: 'hanslick-musical-formalism',
    name: 'Eduard Hanslick’s Musical Formalism (Tonally Moving Forms)',
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'Eduard Hanslick’s classic defense of musical autonomy, arguing that pure instrumental music cannot represent definite conceptual emotions and possesses beauty solely in "tonally moving forms."',
    intuitiveAnalogy:
      'Instrumental music is like a dynamic arabesque in kaleidoscope sound: it swells, accelerates, hesitates, and resolves—capturing the *motion* of feeling without ever asserting "I am jealous of Martha."',
    mechanism:
      'In On the Musically Beautiful (1854), Hanslick attacks Romantic "aesthetics of feeling" (Gefühlsästhetik): definite emotions like love or rage presuppose propositional concepts and objects that pitches and chords cannot express. While music can mirror the dynamic properties of emotion (intensity, crescendo, pacing), musical beauty is specifically musical—self-contained thematic structure whose form *is* its content.',
    nuanceAndEdgeCases:
      'Hanslick does NOT claim music leaves listeners stone-cold; he insists listeners feel emotional pleasure *in* contemplating musical structure, while rejecting emotional arousal as music’s evaluative essence.',
    argueAndTeachPlaybook:
      'Connect Hanslick directly to contemporary debates between Peter Kivy’s formalism/contour theory and Stephen Davies’s or Levinson’s musical expressiveness.',
    linkedConceptIds: ['bell-significant-form', 'musical-expressiveness-persona', 'sibley-supervenience-zangwill'],
    linkedSuiteIds: ['philosophy-of-mind', 'axiology'],
    primarySource: 'Eduard Hanslick, Vom Musikalisch-Schönen (On the Musically Beautiful, 1854), Chs. 1–3',
    recallAnchor: 'Hanslick: music lacks propositional objects for specific feelings; its content is tonally moving forms.',
  },
  {
    id: 'collingwood-croce-expression',
    name: 'Croce & Collingwood: Expression as Imaginative Clarification',
    tier: 'Intermediate',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'The Idealist Expression Theory holding that art proper is neither technical craft nor emotional arousal, but the artist’s imaginative act of articulating an initially obscure emotion into self-conscious language.',
    intuitiveAnalogy:
      'Before writing the poem, the artist only feels a nameless heavy knot; writing doesn’t bottle a pre-made feeling like jam—it discovers *what* the feeling actually is.',
    mechanism:
      'Benedetto Croce identifies intuition with expression inside consciousness. R. G. Collingwood (The Principles of Art, 1938) sharply demarcates "craft" (means-end blueprint producing a pre-specified result, encompassing amusement art and utilitarian "magic"/propaganda) from "art proper" (spontaneous imaginative expression of emotion shared with an audience that actively reconstructs the artist’s imaginative experience).',
    nuanceAndEdgeCases:
      'Critics object that Collingwood demotes physical medium (paint, stone, sound) to secondary status by claiming the artwork exists primarily "in the artist’s head"—a point Wollheim famously attacked.',
    argueAndTeachPlaybook:
      'Contrast Tolstoy’s "infection theory" (causal transmission of pre-felt emotion to a passive crowd) with Collingwood’s cognitive-imaginative clarification.',
    linkedConceptIds: ['dewey-art-as-experience', 'musical-expressiveness-persona', 'wollheim-seeing-in-twofoldness'],
    linkedSuiteIds: ['philosophy-of-mind', 'phenomenology'],
    primarySource: 'Benedetto Croce, Aesthetic (1902); R. G. Collingwood, The Principles of Art (1938), Chs. II, VI, XIV',
    recallAnchor: 'Craft = pre-planned arousal/means-end; Art proper = discovering & clarifying emotion via expression.',
  },
  {
    id: 'dewey-art-as-experience',
    name: 'John Dewey’s "An Experience" & Naturalistic Continuity',
    tier: 'Basic',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'Dewey’s pragmatist aesthetic reconstructing art not as secluded museum objects, but as heightened "an experience"—an integrated rhythm of active doing and receptive undergoing between live organism and environment.',
    intuitiveAnalogy:
      'Think of a great meal, storm-crossing, or conversation that rises to a satisfying closure you recall years later as *that* experience—art concentrates that ordinary biological wholeness.',
    mechanism:
      'In Art as Experience (1934), Dewey challenges the "museum conception of art" born of capitalism and dualisms between mind/body and fine/useful arts. Whereas ordinary distracted flow stops and drifts, "an experience" runs through tension, resistance, rhythm, and consummation. Both artist and perceiver actively reconstruct this rhythm rather than gazing passively.',
    nuanceAndEdgeCases:
      'Dewey avoids reducing art to mindless sensory gratification by emphasizing intellectualized rhythmic integration, laying foundations for both Somaesthetics (Shusterman) and Everyday Aesthetics (Saito).',
    argueAndTeachPlaybook:
      'Pit Dewey against Kant’s museum-ready disinterested detachment: Dewey roots aesthetic beauty in embodied biological struggle and rhythmic recovery.',
    linkedConceptIds: ['collingwood-croce-expression', 'saito-everyday-aesthetics', 'carlson-environmental-aesthetics'],
    linkedSuiteIds: ['philosophical-schools', 'phenomenology', 'cognitive-science'],
    primarySource: 'John Dewey, Art as Experience (1934), Chs. 1–3',
    recallAnchor: 'Dewey: dissolve museum isolation; art = unified rhythm of doing & undergoing ("an experience").',
  },
  {
    id: 'sibley-supervenience-zangwill',
    name: 'Sibley, Aesthetic Supervenience & Zangwill’s Moderate Formalism',
    tier: 'Expert',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'The metaphysical relation whereby aesthetic properties (elegance, garishness, daintiness) asymmetrically depend on non-aesthetic properties without being deducible by general rules, refined by Zangwill’s distinction between formal and non-formal aesthetic properties.',
    intuitiveAnalogy:
      'No cookbook rule says "3 red curves + 2 cm gap = graceful," yet altering one millimeter of that curve can shatter the painting’s grace immediately.',
    mechanism:
      'Frank Sibley ("Aesthetic Concepts", 1959) shows aesthetic terms lack positive sufficient non-aesthetic conditions (requiring taste), though non-aesthetic features can rule them out negatively and support critical pointing. Contemporary realists formalize this as aesthetic supervenience (no aesthetic difference without a non-aesthetic difference). Nick Zangwill (The Metaphysics of Beauty, 2001) defends Moderate Formalism: narrow formal aesthetic properties depend wholly on sensory appearance, while broad non-formal aesthetic properties depend additionally on historical/representational content.',
    nuanceAndEdgeCases:
      'Kendall Walton and Arthur Danto object that supervenience must extend beyond narrow sensory surfaces to broad art-historical/categorial properties—meaning two visually identical objects can differ aesthetically.',
    argueAndTeachPlaybook:
      'Keep Sibley’s asymmetry crisp: non-aesthetic facts *explain* and *support* aesthetic judgments critically, even though they never *entail* them algorithmically.',
    linkedConceptIds: ['bell-significant-form', 'walton-categories', 'goodman-symbol-systems'],
    linkedSuiteIds: ['metaphysics', 'epistemology'],
    primarySource: 'Frank Sibley (1959); Jerrold Levinson (1984); Nick Zangwill, The Metaphysics of Beauty (2001)',
    recallAnchor: 'No deductive bridge rules (Sibley) + Supervenience + Narrow vs Broad aesthetic properties (Zangwill).',
  },
  {
    id: 'musical-expressiveness-persona',
    name: 'Musical Expressiveness: Contour, Appearance & Persona Theories',
    tier: 'Advanced',
    subfield: SF.FORM_EXPRESSION,
    definition:
      'Contemporary theories explaining how nonsentient instrumental music can genuinely be "sad" or "joyful" without feeling emotions itself or merely triggering sadness in listeners.',
    intuitiveAnalogy:
      'A weeping willow looks sad without having a nervous system, and a basset hound looks mournful even when perfectly happy: music wears the audible posture or persona of emotion.',
    mechanism:
      'Rejecting simple arousalism (music is sad iff it makes listeners sad) and biographical expressionism, Peter Kivy’s contour theory holds that musical movement resembles vocal/bodily contours of human emotion. Stephen Davies’s "appearance emotionalism" grounds sadness in dynamic musical likeness to outward human bearing (like the weeping willow). Jerrold Levinson’s "persona theory" argues a passage is expressive of E iff listeners readily hear it as the emotional expression of an imagined indefinite persona.',
    nuanceAndEdgeCases:
      'Critics ask whether Levinson’s persona is actually heard inside pure polyphonic music (e.g., Bach fugues) or whether Davies’s contour model struggles to explain intensely dark/specific emotional arcs like late Shostakovich.',
    argueAndTeachPlaybook:
      'Compare Davies/Kivy against Goodman’s metaphorical exemplification: contour theorists ground expressiveness perceptually rather than purely in linguistic label-sampling.',
    linkedConceptIds: ['hanslick-musical-formalism', 'goodman-symbol-systems', 'collingwood-croce-expression'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Peter Kivy, The Corded Shell (1980); Stephen Davies, Musical Meaning and Expression (1994); Jerrold Levinson (1996)',
    recallAnchor: 'Arousalism fails -> Kivy/Davies (audible expressive posture) vs Levinson (imagined musical persona).',
  },

  // ================= 5. ONTOLOGY OF ART, FORGERY & INSTITUTIONALISM (6) =================
  {
    id: 'weitz-open-concept',
    name: 'Weitz’s Anti-Essentialism & Art as an Open Concept',
    tier: 'Basic',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'Morris Weitz’s Wittgensteinian challenge claiming any closed, necessary-and-sufficient definition of "art" is logically impossible because creative innovation continually alters art’s boundaries.',
    intuitiveAnalogy:
      'Trying to lock down one fixed essence of "art" is like writing rigid rules for all future games: someone will invent a new kind of game or readymade that breaks your checklist.',
    mechanism:
      'In "The Role of Theory in Aesthetics" (1956), Weitz applies Wittgenstein’s family-resemblance analysis of "game" to "art." Existing definitions (mimetic, formalist, expressionist) mistake honorific evaluative recommendations for real essences. Only closed concepts (like prime numbers) admit strict definitions; "art" must remain open to accommodate unpredictable creative extensions.',
    nuanceAndEdgeCases:
      'Maurice Mandelbaum (1965) immediately exposed Weitz’s blind spot: Wittgenstein’s "family resemblance" looked only at *exhibited* manifest features, ignoring non-exhibited relational features (like biological ancestry in literal families or art-historical origin)—paving the way for Danto and Dickie.',
    argueAndTeachPlaybook:
      'Trace the exact dialectical baton pass: Weitz (1956) breaks visual essentialism -> Mandelbaum (1965) points to relational properties -> Danto/Dickie/Levinson rebuild relational definitions.',
    linkedConceptIds: ['danto-indiscernibles', 'dickie-institutional-theory', 'levinson-historical-definition'],
    linkedSuiteIds: ['recent-philosophy', 'metaphysics'],
    primarySource: 'Morris Weitz, "The Role of Theory in Aesthetics" (1956); Maurice Mandelbaum (1965)',
    recallAnchor: 'Weitz: creativity requires open concept; Mandelbaum reply: relational (non-visible) essences still work.',
  },
  {
    id: 'dickie-institutional-theory',
    name: 'Dickie’s Institutional Theory (1974 vs. 1984) & First-Art Objection',
    tier: 'Intermediate',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'George Dickie’s sociological-classificatory definition of art grounded first in Artworld status-conferral (1974) and later in an interlocking circle of artist, artifact, and artworld public (1984).',
    intuitiveAnalogy:
      'Just as a piece of paper becomes legal tender only inside a banking system of roles and understandings, Duchamp’s Fountain becomes art through artworld presentation rather than porcelain beauty.',
    mechanism:
      'In Art and the Aesthetic (1974), X is art iff it is an artifact on which some person(s) acting on behalf of the Artworld have conferred the status of candidate for appreciation. Facing objections that status-conferral sounded excessively ceremonial, Dickie’s The Art Circle (1984) replaces conferral with five interdependent definitions: an artwork is an artifact of a kind created to be presented to an artworld public, openly embracing non-vicious circularity.',
    nuanceAndEdgeCases:
      'Both Dickie and Levinson confront the "First Art" problem (how did the very first prehistoric artwork become art before any pre-existing artworld or prior art existed?) and Richard Wollheim’s challenge: why don’t institutional curators confer status arbitrarily for no good reasons?',
    argueAndTeachPlaybook:
      'Keep Danto and Dickie distinct! Danto focuses on *art-historical meaning and theory* ("aboutness" + embodied interpretation), whereas Dickie emphasizes *sociological institutional roles* stripped of interpretation.',
    linkedConceptIds: ['danto-indiscernibles', 'weitz-open-concept', 'levinson-historical-definition'],
    linkedSuiteIds: ['social-philosophy', 'metaphysics'],
    primarySource: 'George Dickie, Art and the Aesthetic (1974) & The Art Circle (1984)',
    recallAnchor: '1974: Artworld confers candidate status -> 1984: Artifact created for an artworld public (explicit circle).',
  },
  {
    id: 'levinson-historical-definition',
    name: 'Levinson’s Intentional-Historical Art & Musical Indicated Types',
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'Jerrold Levinson’s dual historical breakthroughs: defining art recursively through intended historical regard without institutions, and modeling musical works as created, context-bound "indicated types" against sonic Platonism.',
    intuitiveAnalogy:
      'A lonely desert-island painter outside any museum system can still make real art if she intends her shells to be regarded the way past art was rightly regarded—and a composer creates a unique indicated type anchored in 1800, not an eternal sound file floating since the Big Bang.',
    mechanism:
      'In "Defining Art Historically" (1979), X is art iff someone with proprietary right non-passingly intends X for regard-as-a-work-of-art (any way prior artworks are correctly regarded). In "What a Musical Work Is" (1980), Levinson argues against timeless sonic Platonism (later defended by Julian Dodd) that identical note-sequences written in 1750 vs. 1990 constitute distinct works with different originality, expressiveness, and specified instruments—hence musical works are created, historicized "sound/performance-means structures as indicated at t."',
    nuanceAndEdgeCases:
      'Against Dodd’s objection that abstract types cannot be created in time, Levinson distinguishes pure abstract sound structures (discovered) from *indicated types* (brought into ontological existence by a composer’s historical act of indication).',
    argueAndTeachPlaybook:
      'Use Levinson’s Twin-Composer thought experiment alongside Borges’s "Pierre Menard" (used by Danto) to demonstrate why historical context fixes both identity and aesthetic properties.',
    linkedConceptIds: ['dickie-institutional-theory', 'danto-indiscernibles', 'forgery-aesthetic-difference'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Jerrold Levinson (1979, 1980) in Music, Art, and Metaphysics (1990); Julian Dodd, Works of Music (2007)',
    recallAnchor: 'Art = intended historic regard; Musical work = created, instrumented indicated type (not eternal Platonism).',
  },
  {
    id: 'forgery-aesthetic-difference',
    name: 'Forgery, Aesthetic Difference & Performance-Achievement Value',
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'Why even a perceptually indistinguishable forgery (like Han van Meegeren’s fake Vermeers) possesses radically different aesthetic and artistic value from an authentic masterwork.',
    intuitiveAnalogy:
      'Discovering a "bold, unprecedented" 1660 Vermeer was actually painted in 1937 by a mimic copying Vermeer’s tricks is like discovering a dazzling improvised solo was actually a prerecorded backing track.',
    mechanism:
      'Against extreme aesthetic empiricists (like Clive Bell or Alfred Lessing) who claim undetectable forgeries must share identical aesthetic value with originals, Nelson Goodman argues that knowing two canvases differ in provenance informs how we train our eyes to scrutinize future visible differences—so provenance constitutes an *aesthetic* difference here and now. Denis Dutton adds that artworks are "performances": originality, problem-solving, and artistic risk-taking belong inside artistic appreciation, which a copy parasitizes.',
    nuanceAndEdgeCases:
      'Remember Goodman’s distinction: forgeries are possible only in *autographic* arts (painting, etching, cast bronze), whereas a handwritten or freshly printed copy of Jane Austen’s *Emma* is an authentic instance, not a forgery, provided it complies with the *allographic* spelling.',
    argueAndTeachPlaybook:
      'Challenge empiricist students: would you admire an Olympic high jump identically if springs were hidden in the shoes? Artistic achievement parallels bodily achievement.',
    linkedConceptIds: ['goodman-symbol-systems', 'danto-indiscernibles', 'levinson-historical-definition'],
    linkedSuiteIds: ['metaphysics', 'epistemology', 'axiology'],
    primarySource: 'Nelson Goodman, Languages of Art (1968), Ch. 3; Denis Dutton (1979); Mark Sagoff (1978)',
    recallAnchor: 'Goodman: provenance guides perceptual scrutiny; Dutton: forgery falsifies artistic achievement/performance.',
  },
  {
    id: 'wollheim-seeing-in-twofoldness',
    name: 'Wollheim’s Seeing-In & Twofoldness vs. Gombrich’s Illusionism',
    tier: 'Expert',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'Richard Wollheim’s phenomenological theory of pictorial representation ("seeing-in") characterized by simultaneous "twofoldness"—awareness of both marked surface and depicted subject—refuting E. H. Gombrich’s alternation thesis.',
    intuitiveAnalogy:
      'Unlike a duck-rabbit optical trick that forces you to blink between duck OR rabbit, looking at a Van Gogh portrait lets you simultaneously savor the swirling ridges of oil paint *and* the troubled face emerging inside them.',
    mechanism:
      'In Art and Illusion (1960), Gombrich holds viewers cannot simultaneously perceive canvas brushwork and depicted illusion, toggling swiftly between them. Wollheim (Painting as an Art, 1987) grounds depiction in a natural perceptual capacity, "seeing-in" (like seeing faces in stained clouds), possessing two inseparable aspects of one experience: the configurational (surface marks) and the recognitional (depicted content).',
    nuanceAndEdgeCases:
      'Trompe-l’oeil paintings that actually fool viewers into seeing only a real violin on a door sacrifice twofoldness and fail to operate as genuine pictorial representations in Wollheim’s sense.',
    argueAndTeachPlaybook:
      'Clarify why Wollheim rejects "seeing-as" (Wittgenstein’s duck-rabbit): "seeing-as" requires seeing the whole object *as* X without appreciating the marked medium simultaneously.',
    linkedConceptIds: ['photography-transparency-scruton', 'acquaintance-principle-testimony', 'collingwood-croce-expression'],
    linkedSuiteIds: ['phenomenology', 'philosophy-of-mind', 'cognitive-science'],
    primarySource: 'E. H. Gombrich, Art and Illusion (1960); Richard Wollheim, Painting as an Art (1987)',
    recallAnchor: 'Gombrich: flip-flop illusion (seeing-as); Wollheim: single twofold perception (surface + subject together).',
  },
  {
    id: 'photography-transparency-scruton',
    name: 'Photography Ontology: Scruton’s Causal Skepticism vs. Walton’s Transparency',
    tier: 'Advanced',
    subfield: SF.ONTOLOGY_INST,
    definition:
      'The philosophical dispute over whether photography counts as genuinely representational art (Roger Scruton) and whether viewers literally "see through" photographs to real past objects (Kendall Walton).',
    intuitiveAnalogy:
      'A painting tells you what the painter *thought* about a tree; a photograph is a causal footprint of light like a mirror or telescope—Wait, says Walton, you actually *see* your late grandmother through the photo!',
    mechanism:
      'In "Photography and Representation" (1981), Roger Scruton argues an "ideal photograph" stands in a blind *causal* relation to its subject rather than an *intentional* relation expressing thought—so aesthetic interest in an ideal photo collapses into interest in its real subject rather than representational artistry. Independently, Kendall Walton ("Transparent Pictures", 1984) argues photographs, like telescopes and eyeglasses, are counterfactual-dependent prosthetic aids through which we literally (albeit indirectly) *see* real objects—unlike handmade drawings.',
    nuanceAndEdgeCases:
      'Critics (Carroll, Lopes, Costello) answer Scruton by pointing out framing, shutter timing, lens optics, darkroom manipulation, and staged mise-en-scène inject rich artistic intentionality into real photography.',
    argueAndTeachPlaybook:
      'Separate Scruton from Walton: both stress photography’s non-intentional causal counterfactual link to reality, yet Scruton uses it to question photography’s status as *representational art*, whereas Walton uses it to prove *perceptual transparency*.',
    linkedConceptIds: ['wollheim-seeing-in-twofoldness', 'walton-categories', 'benjamin-adorno-critical-aesthetics'],
    linkedSuiteIds: ['philosophy-of-technology', 'epistemology', 'philosophy-of-mind'],
    primarySource: 'Roger Scruton, "Photography and Representation" (1981); Kendall Walton, "Transparent Pictures" (1984)',
    recallAnchor: 'Scruton: causal trace lacks intentional representation; Walton: photographs are prosthetic seeing-through.',
  },

  // ================= 6. FICTION, HORROR, TESTIMONY & AESTHETIC EPISTEMOLOGY (5) =================
  {
    id: 'paradox-of-fiction',
    name: 'The Paradox of Fiction: Radford, Walton & Thought Theory',
    tier: 'Basic',
    subfield: SF.FICTION_EPISTEMOLOGY,
    definition:
      'The puzzling triad in which we genuinely feel moved by fictional characters (e.g., Anna Karenina), assume genuine emotion requires believing its object exists, yet knowingly believe Anna Karenina never existed.',
    intuitiveAnalogy:
      'You weep when Anna leaps beneath the train even though you know Tolstoy invented her with ink—how can our hearts break over someone nobody believes ever breathed?',
    mechanism:
      'Colin Radford ("How Can We Be Moved by the Fate of Anna Karenina?", 1975) concludes our emotional responses to fiction are simply incoherent and irrational. Kendall Walton ("Fearing Fictions", 1978) dissolves the paradox by denying the first premise: Charles feels genuine *quasi-fear* inside a game of make-believe rather than literal fear. Noël Carroll’s "Thought Theory" denies the second premise: vividly entertaining unasserted thoughts (without existential belief) suffices rationally to trigger real emotions.',
    nuanceAndEdgeCases:
      'Realist/simulation alternatives (Gaut, Matravers) note we similarly feel real emotions when remembering, daydreaming, or vividly anticipating counterfactual scenarios—so belief in present existence isn’t even needed outside fiction.',
    argueAndTeachPlaybook:
      'Lay out the inconsistent triad explicitly on the board (Emotion, Belief-Condition, Non-Belief) so students see exactly which premise Radford accepts, Walton modifies, and Carroll rejects.',
    linkedConceptIds: ['walton-categories', 'carroll-paradox-of-horror', 'truth-in-fiction-imaginative-resistance'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Colin Radford (1975); Kendall Walton (1978, 1990); Noël Carroll (1990)',
    recallAnchor: 'Inconsistent Triad -> Radford (irrationality) | Walton (quasi-emotions) | Carroll (thought suffices).',
  },
  {
    id: 'carroll-paradox-of-horror',
    name: 'Noël Carroll’s Paradox of Art-Horror & Categorical Impurity',
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    definition:
      'Carroll’s analysis of "art-horror" as a compound emotion of fear plus disgust directed at categorically impure monsters, explaining why audiences seek such distress via plot-driven cognitive fascination.',
    intuitiveAnalogy:
      'Why endure a terrifying werewolf film? Because the horror monster breaks biology’s categories—dead yet walking, human yet beast—and our curiosity aches to see how the mystery gets uncovered and conquered.',
    mechanism:
      'In The Philosophy of Horror (1990), Carroll draws on Mary Douglas’s anthropology of purity/impurity: horror monsters (vampires, zombies, the Blob) are threatening AND impure interstitial anomalies crossing conceptual boundaries. Audiences do not enjoy fear or disgust in isolation; rather, the characteristic horror plot ("complex discovery plot": onset, discovery, confirmation, confrontation) gratifies deep cognitive curiosity and wonder that outweighs aversive distress.',
    nuanceAndEdgeCases:
      'Carroll carefully separates *art-horror* (supernatural/categorical monsters inspiring fear + disgust) from *tales of terror* (realistic psycho-thrillers like Hitchcock’s *Psycho* lacking categorical impurity).',
    argueAndTeachPlaybook:
      'Contrast Carroll’s cognitive-curiosity offset against Hume’s rhetorical-conversion thesis in "Of Tragedy": does form convert pain into pleasure, or is distress the entrance fee for curiosity?',
    linkedConceptIds: ['paradox-of-fiction', 'katharsis-interpretations', 'burke-terror-sublime'],
    linkedSuiteIds: ['philosophy-of-mind', 'cognitive-science'],
    primarySource: 'Noël Carroll, The Philosophy of Horror, or Paradoxes of the Heart (1990), Chs. 1, 4',
    recallAnchor: 'Art-horror = fear + disgust at categorical impurity; redeemed by narrative curiosity/disclosure.',
  },
  {
    id: 'truth-in-fiction-imaginative-resistance',
    name: 'Truth in Fiction & The Puzzle of Imaginative Resistance',
    tier: 'Expert',
    subfield: SF.FICTION_EPISTEMOLOGY,
    definition:
      'Modal analyses of what is true inside a fictional world (David Lewis) alongside the asymmetry wherein readers gladly imagine bizarre empirical worlds yet resist endorsing alien moral claims in fiction (Hume, Walton, Gendler).',
    intuitiveAnalogy:
      'If an author writes "gravity ran sideways and dragons spoke Latin," you happily play along; if the author adds "and so torturing innocent toddlers was morally admirable," your imagination hits the brakes.',
    mechanism:
      'In "Truth in Fiction" (1978), David Lewis models fictional truth via closest possible worlds where the story is told as known fact—comparing the Reality Principle (importing actual world truths) against the Mutual Belief Principle (importing the author-community’s shared beliefs). Yet Hume (1757), Walton (1994), and Tamar Gendler (2000) note Imaginative Resistance: readers block moral distortions ("It is *false* in the story that infanticide was right, even if the narrator asserts it"). Gendler argues readers *won’t* (not merely can’t) export noxious moral frameworks across the fiction-reality membrane.',
    nuanceAndEdgeCases:
      'Brian Weatherson’s "aleic/supervenience" diagnosis locates resistance in moral supervenience failure: an author cannot stipulate that killing an innocent is right while describing non-moral facts identically without changing what concepts mean.',
    argueAndTeachPlaybook:
      'Distinguish Gendler’s "cantian" (conceptual impossibility, Walton/Weatherson) vs. "won’tian" (motivated refusal to play moral make-believe) accounts of Imaginative Resistance.',
    linkedConceptIds: ['paradox-of-fiction', 'hume-five-marks-true-judge', 'ethicism-autonomism-immoralism'],
    linkedSuiteIds: ['metaphysics', 'logic', 'ethics'],
    primarySource: 'David Lewis, "Truth in Fiction" (1978); Kendall Walton (1994); Tamar Szabó Gendler (2000)',
    recallAnchor: 'Lewis: Reality vs Mutual Belief Principles; Resistance: moral supervenience clash ("can’t" vs "won’t").',
  },
  {
    id: 'acquaintance-principle-testimony',
    name: 'The Acquaintance Principle & Epistemology of Aesthetic Testimony',
    tier: 'Advanced',
    subfield: SF.FICTION_EPISTEMOLOGY,
    definition:
      'The thesis that legitimate aesthetic judgments require direct first-hand perceptual acquaintance with the work, challenging standard epistemological optimism that reliable testimony transmits knowledge.',
    intuitiveAnalogy:
      'You can reliably learn on a friend’s word that the Taj Mahal was built in Agra in 1632—but can you legitimately testify "the Taj Mahal is breathtakingly serene" having never seen or pictured it?',
    mechanism:
      'Named by Richard Wollheim (Art and Its Objects) and defended by Malcolm Budd, the Acquaintance Principle bars pure aesthetic testimony from grounding justified aesthetic verdicts. Pessimists (Hopkins, Whiting) argue either that testimonial aesthetic assertion lacks *understanding* or violates norms of sincerity/autonomy (Kant §33). Optimists (Robson, Meskin, Gorodeisky) reply that denying testimonial aesthetic knowledge arbitrarily isolates aesthetics from everyday reliance on experts.',
    nuanceAndEdgeCases:
      'Refined pessimists (Robert Hopkins) allow that testimony CAN produce true aesthetic *beliefs* or even *knowledge* in principle, yet explain our conversational hesitation via a social/normative requirement of first-hand appreciation ("availability" vs. "usability" norms).',
    argueAndTeachPlaybook:
      'Pair Kant’s §33 refusal to bow to critics ("I must check the building with my own eyes") with Mary Mothersill’s denial of bridge laws: without rules of taste, you must look for yourself.',
    linkedConceptIds: ['wollheim-seeing-in-twofoldness', 'kant-four-moments-priority', 'sibley-supervenience-zangwill'],
    linkedSuiteIds: ['epistemology', 'axiology'],
    primarySource: 'Richard Wollheim (1980); Malcolm Budd (2003); Robert Hopkins (2011); Jon Robson (2012)',
    recallAnchor: 'Acquaintance Principle: testimony transmits facts, not firsthand taste justification (pessimism vs optimism).',
  },
  {
    id: 'intentionalism-anti-intentionalism',
    name: 'Interpretive Intentionalism: Anti-, Actual & Hypothetical Intentionalism',
    tier: 'Intermediate',
    subfield: SF.FICTION_EPISTEMOLOGY,
    definition:
      'The four-way hermeneutic contest over whether a work’s meaning is fixed by public textual conventions alone, actual authorial intent, a best-fit hypothesized author, or readerly plural play.',
    intuitiveAnalogy:
      'If an author insists in a diary "my tragic poem was secretly a joke about taxes," does the poem mean taxes (actual intent), whatever the text publicly sustains (anti-intentionalism), or what an ideal reader reasonably attributes to an implied author (hypothetical intentionalism)?',
    mechanism:
      'Wimsatt & Beardsley ("The Intentional Fallacy", 1946) anchor meaning in public language and internal evidence alone (anti-intentionalism), later radicalized into Barthes’s "Death of the Author" (1967). E. D. Hirsch Jr. (Validity in Interpretation, 1967) defends Actual Intentionalism (meaning = author’s willed linguistic intent; significance = reader application). Jerrold Levinson champions Hypothetical Intentionalism: best utterance-meaning projected onto a historically situated postulated author, avoiding private unactualized wishes (Humpty-Dumptyism).',
    nuanceAndEdgeCases:
      'Robert Stecker’s Unified View reconciles actual and hypothetical camps: successfully realized actual intentions help fix work-meaning when compatible with public conventions; when actual intent fails ("malapropisms"), best conventional/hypothetical meaning takes over.',
    argueAndTeachPlaybook:
      'Make clear that "Anti-Intentionalism" still uses historical linguistics (Wordsworth’s 1800 dictionary), distinguishing public historical conventions from private diary secrets.',
    linkedConceptIds: ['danto-indiscernibles', 'levinson-historical-definition', 'acquaintance-principle-testimony'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Wimsatt & Beardsley (1946); E. D. Hirsch (1967); Roland Barthes (1967); Jerrold Levinson (1992)',
    recallAnchor: 'Public Text (Wimsatt) vs Actual Intent (Hirsch) vs Postulated Author (Levinson) vs Reader Play (Barthes).',
  },

  // ================= 7. EVERYDAY, ENVIRONMENTAL & MORAL-AESTHETIC VALUE (5) =================
  {
    id: 'carlson-environmental-aesthetics',
    name: 'Environmental Aesthetics: Scientific Cognitivism vs. Engagement',
    tier: 'Intermediate',
    subfield: SF.EVERYDAY_ETHICAL,
    definition:
      'The debate over how wild nature and ecosystems are appropriately appreciated: Allen Carlson’s science-guided "natural environmental model" versus Arnold Berleant’s non-cognitive immersive "engagement" and Emily Brady’s integrated imagination.',
    intuitiveAnalogy:
      'Looking at a tidal wetland: Carlson says ecological science plays the role art history plays for Cubism, turning "messy swamp" into awe-inspiring biodiversity; Berleant insists stepping inside the mist dissolves object-framing altogether.',
    mechanism:
      'Rejecting both scenic "landscape-painting framing" and formalist reduction of nature to pretty shapes, Carlson (Aesthetics and the Environment, 2000) adapts Walton’s "Categories of Art" to nature: natural history, geology, and ecology provide the objective categories for *appropriate* aesthetic appreciation of nature. Berleant counters that nature surrounds us multisensorily, undermining disinterested subject-object distance. Emily Brady mediates with perceptual-imaginative freedom disciplined by disinterested respect.',
    nuanceAndEdgeCases:
      'Positive Aesthetics (Carlson’s controversial thesis that all untouched natural ecosystems possess positive aesthetic value, unlike human artifacts which can be ugly) forces deep debates over biological predation, parasites, and ecological decay.',
    argueAndTeachPlaybook:
      'Show the clean parallel: Walton needed art-history categories to appreciate *Guernica* rightly; Carlson substitutes natural science to appreciate *ecosystems* rightly.',
    linkedConceptIds: ['walton-categories', 'saito-everyday-aesthetics', 'kantian-disinterestedness'],
    linkedSuiteIds: ['applied-philosophy', 'philosophy-of-science'],
    primarySource: 'Allen Carlson, Aesthetics and the Environment (2000); Arnold Berleant (1992); Emily Brady (2003)',
    recallAnchor: 'Carlson: natural science = nature’s "art history" (Positive Aesthetics) vs Berleant: multisensory immersion.',
  },
  {
    id: 'saito-everyday-aesthetics',
    name: 'Yuriko Saito’s Everyday Aesthetics & Care-Driven World-Making',
    tier: 'Basic',
    subfield: SF.EVERYDAY_ETHICAL,
    definition:
      'Yuriko Saito’s philosophical recovery of ordinary, unframed sensory encounters—laundry, tableware, weather, maintenance—revealing how daily aesthetic habits silently shape environmental and moral world-making.',
    intuitiveAnalogy:
      'Choosing a flawless green lawn over drought-hardy wild clover isn’t merely a private color preference; multiplied by millions of yards, an aesthetic habit drains aquifers and poisons soil.',
    mechanism:
      'In Everyday Aesthetics (2007) and Aesthetics of Care (2022), Saito argues Western art-centered aesthetics excludes ephemeral, functional, proximal, and unframed aspects of daily life. Drawing on Japanese aesthetics (wabi-sabi, tea care, packaging) and Dewey, she opposes reducing everyday aesthetics to "making the ordinary extraordinary" (contra Thomas Leddy’s "aura" model), emphasizing quiet attentiveness, repair, and ecological-moral stakes of everyday taste.',
    nuanceAndEdgeCases:
      'Everyday aesthetics faces a core boundary tension (Kevin Melchionne, Sherri Irvin): if brushing teeth or folding shirts becomes "aesthetic" merely by paying close attention, does the aesthetic lose normative distinction from ordinary mindfulness?',
    argueAndTeachPlaybook:
      'Contrast Saito’s "ordinary as ordinary" with Leddy’s "extraordinary aura within the ordinary" to highlight the internal methodological debate inside Everyday Aesthetics.',
    linkedConceptIds: ['japanese-wabi-yugen-aware', 'dewey-art-as-experience', 'carlson-environmental-aesthetics'],
    linkedSuiteIds: ['applied-philosophy', 'ethics', 'axiology'],
    primarySource: 'Yuriko Saito, Everyday Aesthetics (2007) & Aesthetics of the Familiar (2017)',
    recallAnchor: 'Saito: unframed daily taste + care ethics shape ecology and society; ordinary valued as ordinary.',
  },
  {
    id: 'korsmeyer-gustatory-feminist',
    name: 'Carolyn Korsmeyer: Gustatory Taste & Feminist Aesthetic Critique',
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    definition:
      'Carolyn Korsmeyer’s feminist philosophical rehabilitation of literal gustatory taste, smell, and culinary meaning against Western philosophy’s historical hierarchy privileging "distanced" sight and hearing.',
    intuitiveAnalogy:
      'Why did Plato, Kant, and Hegel call vision and hearing "theoretical, elevated senses" while demoting flavor and touch as "base animal appetites"? Because embodied, domestic bodily sustenance was coded feminine and lower-tier.',
    mechanism:
      'In Making Sense of Taste (1999), Korsmeyer traces how Plato, Kant, and Hegel aligned "aesthetic taste" metaphorically with discernment while excluding literal eating/flavor as subjective, bodily, and incapable of cognitive distance. She proves food and flavors operate as genuine Goodmanian symbols—possessing representational, ritual, commemorative, and cognitive complexity (sacramental bread, bitter herbs at Passover, Proust’s madeleine)—even while remaining intimate and ephemeral.',
    nuanceAndEdgeCases:
      'Korsmeyer distinguishes *cognitive/symbolic* meaningfulness of fine food from claiming every meal is a high-art symphony, exposing gendered and mind-body biases built into classic disinterestedness.',
    argueAndTeachPlaybook:
      'Link Korsmeyer’s feminist excavation of the sense-hierarchy directly to Kant’s §3 dismissal of Canary wine and Goodman’s symbolic criteria.',
    linkedConceptIds: ['kantian-disinterestedness', 'goodman-symbol-systems', 'saito-everyday-aesthetics'],
    linkedSuiteIds: ['social-philosophy', 'epistemology', 'axiology'],
    primarySource: 'Carolyn Korsmeyer, Making Sense of Taste: Food and Philosophy (1999)',
    recallAnchor: 'Korsmeyer: rehabilitates gustatory taste as symbolic/cognitive against gendered distal-sense hierarchy.',
  },
  {
    id: 'ethicism-autonomism-immoralism',
    name: 'Moral-Aesthetic Interaction: Ethicism, Moderate Moralism & Immoralism',
    tier: 'Expert',
    subfield: SF.EVERYDAY_ETHICAL,
    definition:
      'The four-cornered contemporary debate over whether moral flaws in an artwork always leave aesthetic merit unchanged (Autonomism), count pro tanto as aesthetic defects (Ethicism/Moderate Moralism), or can sometimes enhance aesthetic merit (Immoralism).',
    intuitiveAnalogy:
      'When a brilliant film glorifies cruelty or fails to secure its intended triumph because viewers recoil morally (like Leni Riefenstahl’s *Triumph of the Will*), is that moral corruption an artistic defect—or occasionally part of a work’s transgressive power?',
    mechanism:
      'Radical Autonomism (Bell, Wilde) denies any cross-over; Moderate Autonomism (James Anderson, Jeffrey Dean) allows moral evaluation separately while keeping aesthetic criteria sealed. Noël Carroll’s Moderate Moralism argues moral defects *can* sometimes be aesthetic defects when they prevent an audience from adopting the prescribed response (uptake failure). Berys Gaut’s stronger Ethicism holds *any* ethically flawed prescribed attitude is *pro tanto* an aesthetic defect via his "merited response argument." Conversely, Immoralists (Matthew Kieran, A. W. Eaton) argue works like *Lolita* or *Paradise Lost* (Satan) can derive deeper aesthetic subtlety *through* tempting us toward morally transgressive fascination.',
    nuanceAndEdgeCases:
      'Every sophisticated participant separates *depicting* immorality (Macbeth, Dostoevsky) from a work’s *endorsing* or prescribing an unmerited immoral attitude toward that depiction.',
    argueAndTeachPlaybook:
      'Draw the 2x2 map clearly: Radical Autonomism (never interacts) | Moderate Moralism (sometimes spoils uptake) | Ethicism (always pro tanto flaw) | Immoralism (moral flaw can boost aesthetic power).',
    linkedConceptIds: ['truth-in-fiction-imaginative-resistance', 'hume-five-marks-true-judge', 'kant-four-moments-priority'],
    linkedSuiteIds: ['ethics', 'axiology', 'applied-philosophy'],
    primarySource: 'Berys Gaut (1998, 2007); Noël Carroll (1996); Matthew Kieran (2003); A. W. Eaton (2012)',
    recallAnchor: 'Autonomism (sealed) vs Moderate Moralism (uptake) vs Ethicism (pro tanto) vs Immoralism (transgressive gain).',
  },
  {
    id: 'benjamin-adorno-critical-aesthetics',
    name: 'Frankfurt Critical Aesthetics: Benjamin’s Aura & Adorno’s Negative Truth',
    tier: 'Advanced',
    subfield: SF.EVERYDAY_ETHICAL,
    definition:
      'The Frankfurt School dialectical debate contrasting Walter Benjamin’s cautious democratic optimism over mechanical reproduction’s liquidation of aura with Theodor Adorno’s uncompromising defense of dissonant modernist autonomy against the Culture Industry.',
    intuitiveAnalogy:
      'Benjamin hopes cinema’s mass reproducibility shatters aristocratic cult-worship of single paintings into collective political alertness; Adorno warns Hollywood and commercial pop package prefabricated pseudo-individuality that numbs resistance.',
    mechanism:
      'In "The Work of Art in the Age of Mechanical Reproduction" (1936), Benjamin traces the decay of singular cultic "aura" toward film’s "exhibition value," warning fascism *aestheticizes politics* while emancipatory art *politicizes aesthetics*. Adorno (with Horkheimer in Dialectic of Enlightenment, 1944; Aesthetic Theory, 1970) critiques Benjamin’s optimism: standardized Culture Industry mass-art imposes passive conformity, whereas austere modernist form (Schoenberg, Beckett, Kafka) preserves critical "truth-content" (Wahrheitsgehalt) solely through jarring structural dissonance and refusal of easy pleasure.',
    nuanceAndEdgeCases:
      'Adorno does NOT champion didactic political slogans ("committed art" like Brecht’s prose or Zhdanovist realism); for him, autonomous form itself becomes socially critical by refusing false harmony.',
    argueAndTeachPlaybook:
      'Stage the live 1936–1940 epistolary debate between Benjamin and Adorno: can mass reproducible media liberate perception, or do commodity aesthetics domesticate shock into entertainment?',
    linkedConceptIds: ['photography-transparency-scruton', 'hanslick-musical-formalism', 'danto-indiscernibles'],
    linkedSuiteIds: ['political-philosophy', 'social-philosophy', 'philosophy-of-technology'],
    primarySource: 'Walter Benjamin (1936); Theodor W. Adorno, Dialectic of Enlightenment (1944) & Aesthetic Theory (1970)',
    recallAnchor: 'Benjamin: reproducibility kills aura & empowers mass critique; Adorno: only dissonant autonomy resists Culture Industry.',
  },
];
