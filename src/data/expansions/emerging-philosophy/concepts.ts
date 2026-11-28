import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const subfields: SubfieldOverview[] = [
  {
    id: 'em-sf-xphi',
    name: 'Experimental Philosophy & Empirical Methodology',
    summary:
      'Investigates how ordinary and expert intuitions on philosophical cases (intentionality, knowledge, reference, free will, moral dilemmas) vary across moral valence, affective framing, presentation order, and culture, fueling negative restrictionism, positive cognitive mapping, and expertise defenses.',
    coreTension:
      'Whether empirical variation in thought-experiment verdicts discredits armchair conceptual analysis (Weinberg/Nichols/Stich, Machery) or merely reveals folk noise overcome by trained counterfactual judgment (Williamson, Sosa, Cappelen).',
    whyOftenOverlooked:
      'Often caricatured as "doing philosophy by opinion poll," missing Knobe’s positive cognitive modeling and Schwitzgebel & Cushman’s empirical tests of professional philosophers themselves.',
  },
  {
    id: 'em-sf-info',
    name: 'Philosophy of Information, Infosphere & Digital Ethics',
    summary:
      'Covers Luciano Floridi’s systematic architecture of semantic information (GDI + veridicality thesis), Levels of Abstraction (LoA), Informational Structural Realism (ISR), Inforgs inhabiting the Infosphere, the Fourth Revolution, ontological privacy, and LoA-indexed Artificial Moral Agents.',
    coreTension:
      'Whether information requires truth (Floridi’s veridicality thesis) and an ontological ethic reducing informational entropy, versus quantitative Shannon communication theory and anthropocentric moral frameworks.',
    whyOftenOverlooked:
      'Frequently conflated with applied IT policy or Shannon engineering math, obscuring Floridi’s sweeping revision of epistemology, structural realism, and non-anthropocentric ethics.',
  },
  {
    id: 'em-sf-meta',
    name: 'Metametaphysics, Grounding & Ontological Deflationism',
    summary:
      'Examines twenty-first-century debates over the nature and substantivity of ontology: Fine and Schaffer’s hyperintensional grounding and Priority Monism, Sider’s joint-carving Ontologese, vs. Chalmers’s ontological anti-realism, Hirsch’s quantifier variance, and Thomasson’s Easy Ontology.',
    coreTension:
      'Whether ontological disputes uncover deep asymmetric grounding chains and objective structural joints (heavyweight realism) or dissolve into pragmatic conceptual choices and trivial sortal application rules (deflationism).',
    whyOftenOverlooked:
      'Classic metaphysics jumps straight to asking "Do tables exist?", skipping the second-order metametaphysical question of what could even make that dispute substantive rather than merely verbal.',
  },
  {
    id: 'em-sf-digital',
    name: 'Digital Ontology, Simulation & Virtual Reality',
    summary:
      'Analyzes the metaphysics and value theory of simulated and virtual worlds: Bostrom’s Simulation Trilemma, Chalmers’s Virtual Realism and structuralist "It-from-Bit" defense in Reality+, digital objects and institutions, computational consciousness, and moral status criteria for digital minds.',
    coreTension:
      'Whether simulated objects and virtual experiences are genuine physical/structural realities capable of authentic human flourishing (Chalmers) or illusory shadows lacking causal-material dignity.',
    whyOftenOverlooked:
      'Pop-culture Matrix tropes trivialize simulation hypotheses, hiding their serious grounding in substrate-neutral functionalism, structural realism about physics, and Bayesian anthropic reasoning.',
  },
  {
    id: 'em-sf-xrisk',
    name: 'Longtermism, Existential Risk & Population Ethics',
    summary:
      'Explores global priorities and deep-future moral philosophy: Bostrom and Ord’s existential risk taxonomy, MacAskill and Greaves’s strong longtermism, Parfit and Arrhenius’s population-ethics impossibility theorems, Lenman and Greaves’s cluelessness challenge, fanaticism/Pascal’s Mugging, and moral uncertainty.',
    coreTension:
      'How to weigh astronomically vast future stakes and irreversible lock-in against epistemic cluelessness, expected-value fanaticism, and intractable population-axiology paradoxes.',
    whyOftenOverlooked:
      'Debates routinely reduce longtermism to naive sci-fi speculation, overlooking its rigorous formal ties to Parfitian population axiology, decision theory under cluelessness, and moral uncertainty.',
  },
  {
    id: 'em-sf-climate',
    name: 'Climate Justice, Discounting & Intergenerational Ethics',
    summary:
      'Dissects the structural ethics of global environmental crisis: Gardiner’s three climate storms and moral corruption, Broome on pure time preference vs. growth discounting and offsetting, Shue’s subsistence vs. luxury emissions, Jamieson’s green virtues, Sinnott-Armstrong’s Sunday Joyride challenge, Caney’s burden-sharing principles, and SRM geoengineering ethics.',
    coreTension:
      'How collective and individual moral duties operate across dispersed global causes, non-overlapping future generations, and Non-Identity shifts when traditional harm-based and economic models systematically undercount distant lives.',
    whyOftenOverlooked:
      'Treating climate change solely as an economic externality or technical carbon-pricing problem masks why standard Ramsey discounting and individual-causation intuition systematically invite moral corruption.',
  },
  {
    id: 'em-sf-socialtech',
    name: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    summary:
      'Connects emerging social epistemology, linguistic reform, and boundary-expanding ethics: Nguyen’s epistemic bubbles, echo chambers, and value capture; Cappelen, Haslanger, and Burgess/Plunkett on conceptual engineering; Haraway and Braidotti on posthumanism and multispecies justice; and Schwartz & Milligan on space philosophy.',
    coreTension:
      'How agents retain epistemic autonomy and actively redesign flawed concepts or institutions when algorithmic platforms, linguistic externalism, human-centric categories, and off-world expansion strain inherited conceptual norms.',
    whyOftenOverlooked:
      'These rapidly growing fields are rarely linked together, despite sharing a common programmatic aim: *actively engineering* trustworthy epistemic environments, justice-serving concepts, and non-anthropocentric moral horizons.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Side-Effect Effect (Knobe Effect)',
    tradition: 'Experimental Philosophy',
    meaning:
      'The robust empirical asymmetry in which folk judges classify a foreseen negative side effect ("harming the environment") as brought about *intentionally*, yet classify an identical foreseen positive side effect ("helping the environment") as *unintentional*.',
    source: 'Joshua Knobe, "Intentional Action and Side Effects in Ordinary Language" (Analysis, 2003)',
    contrastTerm: 'Value-Neutral Folk Action Theory',
    teachingCue:
      'Run the CEO profit-plus-environment vignette live in class before announcing the concept—almost every room reproduces the 80/20 split.',
  },
  {
    term: 'Expertise Defense',
    tradition: 'Metaphilosophy / Response to X-Phi',
    meaning:
      'The counter-argument claiming that demographic bias in untrained undergraduate intuition surveys no more discredits professional philosophical judgment than novice math errors discredit topology.',
    source: 'Timothy Williamson (2007); Ernest Sosa (2007)',
    contrastTerm: 'Negative Restrictionist X-Phi (Weinberg, Schwitzgebel)',
    teachingCue:
      'Follow immediately with Schwitzgebel & Cushman (2012), showing trained PhDs still exhibit order and framing effects on trolley dilemmas.',
  },
  {
    term: 'General Definition of Information (GDI)',
    tradition: 'Philosophy of Information',
    meaning:
      'Floridi’s operational formula defining information as data that are well-formed (syntactically compliant) and meaningful (semantically intelligible), upgraded to *semantic information* only when truthful (veridical).',
    source: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 4',
    contrastTerm: 'Shannon Syntactic Information (Mathematical Uncertainty Reduction)',
    teachingCue:
      'Write GDI as a ladder: Raw Difference → Data → Well-Formed → Meaningful → True (Semantic Information) vs. False (Misinformation/Disinformation).',
  },
  {
    term: 'Informational Structural Realism (ISR)',
    tradition: 'Philosophy of Information / Ontology',
    meaning:
      'Floridi’s metaphysical view that reality ultimately consists of mind-independent structural relations ("informational objects") accessible and individuated only through explicit Levels of Abstraction.',
    source: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 15',
    contrastTerm: 'Naive Direct Realism & Radical Constructivism',
    teachingCue:
      'Think of reality as sending structural constraints ("affordances") to our modeling interfaces (LoAs): the data are real, yet every description depends on the chosen lens.',
  },
  {
    term: 'Hyperintensionality',
    tradition: 'Metametaphysics & Grounding Logic',
    meaning:
      'Sensitivity of a relation or operator to finer distinctions than necessary equivalence across all possible worlds—explaining why "Socrates exists" grounds "{Socrates} exists" even though both obtain in the exact same worlds.',
    source: 'Kit Fine, "The Question of Realism" (2001) & "Guide to Ground" (2012)',
    contrastTerm: 'Purely Intensional Modal Supervenience',
    teachingCue:
      'Compare "2+2=4" and "Socrates is Socrates": both are necessarily true everywhere, yet only one explains arithmetic—modal worlds cannot tell them apart, grounding can.',
  },
  {
    term: 'Priority Monism',
    tradition: 'Neo-Aristotelian Metametaphysics',
    meaning:
      'Jonathan Schaffer’s thesis that the cosmos as an integrated whole exists fundamentally and grounds its proper parts (particles, organs, galaxies), contrasting with Existence Monism which claims only one object exists.',
    source: 'Jonathan Schaffer, "Monism: The Priority of the Whole" (Philosophical Review, 2010)',
    contrastTerm: 'Priority Pluralism (Mereological Atomism) & Existence Monism',
    teachingCue:
      'Notice the two axes: *How many things exist?* (many!) vs. *What is fundamental?* (one unified cosmos grounding entangled parts).',
  },
  {
    term: 'Ontologese',
    tradition: 'Heavyweight Metametaphysics',
    meaning:
      'Theodore Sider’s proposed idealized philosophical language whose fundamental quantifiers and predicates directly carve reality at its objective structural joints, insulating disputes from ordinary-English ambiguity.',
    source: 'Theodore Sider, Writing the Book of the World (2011), Ch. 9',
    contrastTerm: 'Quantifier Variance (Eli Hirsch) / Ordinary Sortal Talk',
    teachingCue:
      'When ordinary English speakers argue trivially about whether "two things glued together make a third object," Sider switches the debate into structural *Ontologese*.',
  },
  {
    term: 'Easy Ontology',
    tradition: 'Deflationary Metametaphysics',
    meaning:
      'Amie Thomasson’s thesis that ordinary existence questions ("Do numbers, tables, or corporations exist?") are settled effortlessly by conceptual application conditions of sortal terms plus straightforward empirical facts.',
    source: 'Amie Thomasson, Ontology Made Easy (2015)',
    contrastTerm: 'Heavyweight Metaphysical Realism (Sider)',
    teachingCue:
      'If you know how to apply "cup" empirically and see ceramic holding coffee, asking "Yes, but does a cup *really* exist?" adds zero coherent question.',
  },
  {
    term: 'Simulation Trilemma',
    tradition: 'Digital Ontology & Anthropic Reasoning',
    meaning:
      'Nick Bostrom’s disjunction asserting that at least one of three propositions must be true: (1) posthuman civilizations almost never reach technological maturity, (2) almost none run ancestor simulations, or (3) we are almost certainly living inside a simulation.',
    source: 'Nick Bostrom, "Are You Living in a Computer Simulation?" (Philosophical Quarterly, 2003)',
    contrastTerm: 'Direct Cartesian Skepticism (Evil Demon Without Probability Argument)',
    teachingCue:
      'Clarify that Bostrom does NOT say "we are definitely simulated"—he proves a strict three-horn trilemma whose escape hatches are nearly as unsettling as the simulation horn.',
  },
  {
    term: 'Virtual Realism (It from Bit)',
    tradition: 'Philosophy of Virtual Reality',
    meaning:
      'David Chalmers’s thesis that virtual objects are genuine digital structures (not hallucinations or fictions) and that even simulated physical worlds sustain real life, knowledge, and moral value.',
    source: 'David J. Chalmers, Reality+: Virtual Worlds and the Problems of Philosophy (2022)',
    contrastTerm: 'Virtual Fictionalism / Illusionism',
    teachingCue:
      'Chalmers flips "simulated = fake": even if physical tables are made of quantum fields or simulation bits, both are genuinely real structural patterns supporting human experience.',
  },
  {
    term: 'Strong vs. Weak Longtermism',
    tradition: 'Global Priorities Research',
    meaning:
      'Weak longtermism holds that positively shaping the far future is a key moral priority; *strong longtermism* (Greaves & MacAskill) holds that in expectation, effects on the far future dominate the moral value of almost every major choice today.',
    source: 'Hilary Greaves & William MacAskill, "The Case for Strong Longtermism" (2021)',
    contrastTerm: 'Short-Termist / Person-Affecting Presentism',
    teachingCue:
      'Use astronomical multiplication: even a 1% improvement across 10¹⁴ future lives mathematically dwarfs small finite gains today—forcing debate over cluelessness and discounting.',
  },
  {
    term: 'Epistemic Cluelessness',
    tradition: 'Consequentialism & Decision Theory',
    meaning:
      'The problem that chaotic long-run causal ripples make it impossible to calculate the net expected consequences of ordinary acts ("simple" vs. "complex" cluelessness), threatening paralysis for longtermist consequentialism.',
    source: 'James Lenman (2000); Hilary Greaves, "Cluelessness" (PAS, 2016)',
    contrastTerm: 'Predictable Short-Range Causal Tractability',
    teachingCue:
      'Saving one stranger’s life changes who marries whom across 10,000 generations—so how do we know whether an act helps or harms overall distant history?',
  },
  {
    term: 'Value Lock-In',
    tradition: 'Existential Risk & Governance',
    meaning:
      'A permanent freezing of global political, moral, or technological norms—for instance through immortal artificial agents or totalitarian surveillance—preventing future generations from moral growth and correction.',
    source: 'William MacAskill, What We Owe the Future (2022); Toby Ord (2020)',
    contrastTerm: 'Open-Ended Moral & Civilizational Plasticity',
    teachingCue:
      'Ask students to imagine if 15th-century feudal values had been frozen globally by an immortal AI enforcer—value lock-in ruins the future without killing anyone.',
  },
  {
    term: 'Pure Time Preference (ρ)',
    tradition: 'Climate Economics & Intergenerational Ethics',
    meaning:
      'The parameter in the Ramsey social discount rate discounting future welfare solely because it occurs later in calendar time, distinct from discounting based on anticipated future economic growth (ηg).',
    source: 'John Broome, Climate Matters (2012); Nicholas Stern (2007)',
    contrastTerm: 'Growth / Wealth Discounting (Diminishing Marginal Utility)',
    teachingCue:
      'Separate the two terms of r = ρ + ηg: discounting a rich billionaire’s extra dollar makes sense (ηg), whereas treating pain in 2150 as half as bad merely because of the calendar date (ρ) is temporal prejudice.',
  },
  {
    term: 'Subsistence vs. Luxury Emissions',
    tradition: 'Climate Justice',
    meaning:
      'Henry Shue’s normative distinction between greenhouse emissions essential for basic human survival and dignity versus discretionary emissions supporting affluent consumption, rejecting flat equal per-capita emission cuts.',
    source: 'Henry Shue, "Subsistence Emissions and Luxury Emissions" (Law & Policy, 1993)',
    contrastTerm: 'Ethically Blind Aggregate Carbon Caps',
    teachingCue:
      'Cooking dinner over a stove and flying a private jet emit identical CO₂ molecules chemically, yet occupy completely different moral categories.',
  },
  {
    term: 'Value Capture & Agential Capture',
    tradition: 'Social Epistemology & Philosophy of Games',
    meaning:
      'Nguyen’s phenomenon where simplified external metrics (likes, citations, step counts, test scores) hijack and displace an agent’s nuanced intrinsic values, turning complex human flourishing into game-optimization.',
    source: 'C. Thi Nguyen, Games: Agency as Art (2020) & "Value Capture" (2024)',
    contrastTerm: 'Intrinsic Multi-Dimensional Value Pluralism',
    teachingCue:
      'Point to Twitter/X likes or journal impact factors: what begins as a rough proxy for insight ends up dictating what people even feel worth thinking.',
  },
  {
    term: 'Conceptual Engineering',
    tradition: 'Metasemantics & Conceptual Ethics',
    meaning:
      'The philosophical methodology of intentionally evaluating, revising, or replacing flawed existing concepts (such as truth, race, marriage, knowledge, or marriage) rather than merely describing folk usage.',
    source: 'Herman Cappelen, Fixing Language (2018); Burgess & Plunkett (2013)',
    contrastTerm: 'Purely Descriptive Conceptual Analysis',
    teachingCue:
      'Contrast inspecting an old bridge (conceptual analysis) with redesigning the bridge to bear heavier moral and scientific loads (conceptual engineering).',
  },
  {
    term: 'Ameliorative Project',
    tradition: 'Feminist & Social Metaphysics',
    meaning:
      'Sally Haslanger’s inquiry asking what legitimate social and political purposes a concept (e.g., "woman," "race," "family") ought to serve and crafting definitions optimized for diagnosing and dismantling injustice.',
    source: 'Sally Haslanger, "Gender and Race: (What) Are They?" (2000)',
    contrastTerm: 'Conceptual (Folk Intuition) & Descriptive (Natural Kind) Projects',
    teachingCue:
      'Three distinct questions about "woman": What do people think? (conceptual), What bio/social clusters exist? (descriptive), What definition empowers justice? (ameliorative).',
  },
  {
    term: 'Chthulucene & Sympoiesis',
    tradition: 'Posthumanism & Multispecies Theory',
    meaning:
      'Donna Haraway’s alternative to Anthropocene despair: "making-with" (sympoiesis) across entangled human, microbial, technological, and ecological kin rather than solitary human self-making (autopoiesis).',
    source: 'Donna Haraway, Staying with the Trouble (2016)',
    contrastTerm: 'Anthropocentric Autopoiesis / Capitalocene Extraction',
    teachingCue:
      'No organism builds itself alone—even human digestion is a multi-species coalition; Haraway turns ecological interdependence into an ontological principle.',
  },
  {
    term: 'Planetary Protection & Space Ethics',
    tradition: 'Space Philosophy & Astroethics',
    meaning:
      'Ethical governance of off-world exploration addressing forward/backward biological contamination, intrinsic moral status of potential extraterrestrial biospheres, orbital commons, and equitable lunar/asteroid resource stewardship.',
    source: 'James S.J. Schwartz, The Value of Science in Space Exploration (2020); Tony Milligan (2015)',
    contrastTerm: 'Frontier Manifest-Destiny Extractivism',
    teachingCue:
      'Ask students whether sterile Martian rocks or subterranean microbes hold intrinsic conservation value before billionaires strip-mine asteroids.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'em-xphi-cross-cultural',
    name: 'Cross-Cultural Semantic & Epistemic Variation (Weinberg / Machery)',
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    definition:
      'Empirical discoveries by Weinberg, Nichols, and Stich (2001) and Machery, Mallon, Nichols, and Stich (2004) demonstrating significant cross-cultural variation in Gettier/Truetemp epistemic judgments and Gödel/Schmidt causal-reference intuitions.',
    intuitiveAnalogy:
      'Just as visual illusions can vary slightly across lived architectural environments, armchair thought-experiment verdicts that analytic philosophers treated as universal human bedrock shift across Western and East Asian samples.',
    mechanism:
      'East Asian participants showed higher rates of descriptivist intuitions on Gödel/Schmidt reference and lower attribution of knowledge on certain Gettier vignettes than American undergraduates, undermining the assumption that analytic thought experiments tap universal species-wide conceptual truths.',
    nuanceAndEdgeCases:
      'Replication debates (e.g., Seyedsayamdost, Nagel et al., Kim & Yuan) found mixed replication rates for Gettier cross-cultural splits, though Machery et al.’s semantic variation on Gödel/Schmidt replicated more robustly—making nuanced methodological replication central to modern X-Phi.',
    argueAndTeachPlaybook:
      'Avoid overclaiming "every Gettier case fails replication"; distinguish fragile early epistemic studies from robust cross-cultural semantic and moral-valence asymmetries.',
    linkedConceptIds: ['em-xphi-knobe', 'em-xphi-expertise-bias'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Weinberg, Nichols & Stich (2001); Machery, Mallon, Nichols & Stich (2004)',
    recallAnchor: 'Cultural divergence on Truetemp & Gödel/Schmidt launched Negative X-Phi—now audited via replication.',
  },
  {
    id: 'em-xphi-framing-freewill',
    name: 'Concrete/Affective vs. Abstract Determinism Intuitions (Nichols & Knobe; Nahmias)',
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    definition:
      'Experimental studies uncovering why ordinary people lean *incompatibilist* when asked abstract theoretical questions about determinism yet switch strongly *compatibilist* when presented with concrete, emotionally vivid wrongdoing.',
    intuitiveAnalogy:
      'Asked abstractly whether robots programmed from birth are morally responsible, people say "No"; shown a vivid story of a determined killer murdering his family for insurance money, most overwhelmingly say "Yes, he is fully blameworthy!"',
    mechanism:
      'Nichols & Knobe (2007) argue affective outrage triggers folk blame-attribution mechanisms even under determinism, while Nahmias et al. (2005, 2007) counter that concrete narratives help folk distinguish determinism from *bypassing* conscious deliberation (fatalism).',
    nuanceAndEdgeCases:
      'Notice the deep theoretical duel: do concrete affective triggers *corrupt* clean incompatibilist reflection (Nichols & Knobe), or do abstract physics formulas *confuse* folk into confusing determinism with puppet-master coercion (Nahmias)?',
    argueAndTeachPlaybook:
      'Present both competing diagnoses side-by-side—it turns a simple survey into a sharp lesson on experimental confound design.',
    linkedConceptIds: ['em-xphi-knobe', 'em-xphi-knobe-2010'],
    linkedSuiteIds: ['philosophy-of-mind', 'ethics', 'recent-philosophy'],
    primarySource: 'Shaun Nichols & Joshua Knobe (Noûs, 2007); Eddy Nahmias et al. (2005, 2007)',
    recallAnchor: 'Abstract determinism → incompatibilism; concrete villain → compatibilism (affect bias vs. anti-bypassing clarity).',
  },
  {
    id: 'em-xphi-expertise-bias',
    name: 'The Expertise Defense & Empirical Tests of Trained Philosophers',
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    definition:
      'The methodological clash between Williamson/Sosa’s defense of philosophical expertise and empirical studies (Schwitzgebel & Cushman, Tobia) showing professional ethicists still exhibit order and framing biases.',
    intuitiveAnalogy:
      'If trained wine sommeliers turn out to rate the exact same Cabernet higher depending only on whether a white tablecloth or red tablecloth sits under the glass, appeals to "years of training" stop immunizing their verdicts.',
    mechanism:
      'While Williamson argues philosophy deploys disciplined counterfactual reasoning rather than folk hunches, Schwitzgebel & Cushman (2012, 2015) proved philosophy PhDs were just as vulnerable as non-philosophers to presentation-order effects on Switch vs. Footbridge trolley cases—sometimes rationalizing bias afterward even more fluently.',
    nuanceAndEdgeCases:
      'Expertise defenders reply that framing effects on quick online surveys do not capture deep reflective equilibrium achieved over months of seminar critique, pointing X-Phi toward studying *reflective* philosophical reasoning.',
    argueAndTeachPlaybook:
      'Stress Schwitzgebel’s post-hoc rationalization finding: expertise didn’t remove the bias; it made philosophers better at inventing reasons for whichever biased order struck first!',
    linkedConceptIds: ['em-xphi-cross-cultural', 'em-xphi-cappelen'],
    linkedSuiteIds: ['epistemology', 'ethics'],
    primarySource: 'Williamson (2007); Sosa (2007); Eric Schwitzgebel & Fiery Cushman (2012, 2015)',
    recallAnchor: 'Expertise should immunize against order bias—yet PhDs fell for trolley framing and rationalized harder.',
  },
  {
    id: 'em-xphi-knobe-2010',
    name: 'Knobe’s "Person as Scientist, Person as Moralist" Synthesis',
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    definition:
      'Joshua Knobe’s cognitive-architectural theory arguing moral judgment does not merely distort separate factual reasoning from the outside—evaluative considerations permeate human causal, intentional, and epistemic concepts internally.',
    intuitiveAnalogy:
      'Like a Swiss Army knife where the blade and corkscrew share a structural hinge rather than living in separate toolboxes: folk "explanatory" concepts like *causing*, *intending*, and *doing* already encode moral baselines.',
    mechanism:
      'Testing asymmetries across *causation* (who caused the short circuit when both admin and professor took pens?), *freedom*, and *knowledge*, Knobe shows human cognition tracks deviations from *normative defaults* ("what ought to happen") alongside statistical expectations.',
    nuanceAndEdgeCases:
      'This explains why the Knobe Effect extends far beyond "intentional": if a rule forbids faculty from taking pens while allowing admins, people judge the professor "caused" the crisis even though both performed identical physical actions.',
    argueAndTeachPlaybook:
      'Run Knobe & Fraser’s "Pen Case" alongside the CEO case to prove evaluative norms shape causal attribution itself, not merely intentionality.',
    linkedConceptIds: ['em-xphi-knobe', 'em-xphi-framing-freewill'],
    linkedSuiteIds: ['cognitive-science', 'philosophy-of-mind', 'ethics'],
    primarySource: 'Joshua Knobe, "Person as Scientist, Person as Moralist" (Behavioral and Brain Sciences, 2010)',
    recallAnchor: 'Moral norms live *inside* folk concepts of causation and intention—not merely as distorting noise.',
  },
  {
    id: 'em-xphi-cappelen',
    name: 'Cappelen’s "Philosophy Without Intuitions" Challenge',
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    definition:
      'Herman Cappelen’s provocative metaphilosophical thesis arguing that canonical analytic philosophers rarely—if ever—rely on mysterious "intuitions" as brute evidence, undermining both armchair intuitionism and Negative X-Phi.',
    intuitiveAnalogy:
      'If forensic detectives discover philosophers were actually citing arguments and commonsense facts rather than psychic "intuition crystals," then debunking psychic crystals leaves real philosophical practice largely intact.',
    mechanism:
      'Surveying classic texts (Gettier, Kripke, Thomson, Burge, Lehrer), Cappelen finds words like "intuitively" function casually as rhetorical hedges ("obviously" or "pre-theoretically"), not appeals to special mental phenomenology or immune Rock-of-Gibraltar evidence.',
    nuanceAndEdgeCases:
      'X-Phi critics (Jonathan Weinberg, Jennifer Nado) counter that even if called "case judgments" instead of "intuitions," philosophers still rely on *spontaneous verdicts on hypothetical scenarios* whose empirical instability remains devastating.',
    argueAndTeachPlaybook:
      'Explain Cappelen’s double-edged sword: it simultaneously deflates *armchair intuition-worship* AND argues *Negative X-Phi* attacked a strawman!',
    linkedConceptIds: ['em-xphi-expertise-bias', 'em-eng-cappelen'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Herman Cappelen, Philosophy Without Intuitions (2012)',
    recallAnchor: '"Intuitively" is rhetorical hedging, not a special faculty—calling out both armchair dogma and X-Phi’s target.',
  },
  {
    id: 'em-info-shannon-dretske',
    name: 'Shannon Syntactic Theory vs. Semantic Information (Floridi & Dretske)',
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    definition:
      'The foundational divide between Claude Shannon’s mathematical theory measuring data transmission uncertainty (bits) without meaning or truth, and Fred Dretske / Luciano Floridi’s semantic theories linking information to truth and content.',
    intuitiveAnalogy:
      'A sequence of random encrypted gibberish and Shakespeare’s Hamlet can carry the exact same megabytes under Shannon’s meter—only semantic information asks whether the message means something true about the world.',
    mechanism:
      'Shannon quantifies surprise/entropy reduction across symbol alphabets regardless of reference; Dretske (1981) requires semantic information to be true ("false information isn’t information") via nomic covariance, while Floridi builds *semantic information* explicitly from typed Levels of Abstraction plus the veridicality thesis.',
    nuanceAndEdgeCases:
      'Floridi stresses that *misinformation* (unintentionally false meaningful data) and *disinformation* (deliberately deceptive meaningful data) are strictly *non-information* semantically, even though they transmit Shannon bits normally.',
    argueAndTeachPlaybook:
      'Never let students collapse megabytes into knowledge: draw the clean line between *Engineering/Shannon (syntax)* and *Philosophy/Floridi (meaning + truth)*.',
    linkedConceptIds: ['em-floridi-pi', 'em-info-epistemology-jtb'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-ai', 'cognitive-science'],
    primarySource: 'Claude Shannon (1948); Fred Dretske (1981); Luciano Floridi, The Philosophy of Information (2011)',
    recallAnchor: 'Shannon counts bits of surprise (even gibberish); Floridi requires well-formed, meaningful, and *true* data.',
  },
  {
    id: 'em-info-fourth-revolution',
    name: 'Floridi’s Fourth Revolution, Inforgs & Onlife Infosphere',
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    definition:
      'Luciano Floridi’s historical-anthropological diagnosis positioning Alan Turing alongside Copernicus, Darwin, and Freud as decentering humanity into interconnected informational organisms (*inforgs*) inside a blurred *onlife* Infosphere.',
    intuitiveAnalogy:
      'Just as Copernicus moved Earth out of cosmic center and Darwin merged humans into biological evolution, Turing revealed we are not isolated masters of logic—we share the informational ecosystem with smart artificial agents.',
    mechanism:
      'As ICTs morph from mere tools into ambient environments, the offline/online boundary dissolves into "onlife," turning privacy, agency, and memory into structural features of an interconnected Infosphere rather than purely biological traits.',
    nuanceAndEdgeCases:
      'Floridi warns against both hyper-alarmist transhuman singularity mythology (true AI remains syntactically brittle compared to semantic humans) and naive pre-digital nostalgia.',
    argueAndTeachPlaybook:
      'Recite the four revolutions cleanly—Copernicus (cosmos), Darwin (biology), Freud (unconscious mind), Turing (infosphere)—then ask what human uniqueness survives.',
    linkedConceptIds: ['em-floridi-pi', 'em-info-privacy-entropy'],
    linkedSuiteIds: ['philosophy-of-technology', 'philosophy-of-ai', 'ai-ethics'],
    primarySource: 'Luciano Floridi, The Fourth Revolution: How the Infosphere is Reshaping Human Reality (2014)',
    recallAnchor: 'Copernicus → Darwin → Freud → Turing: humans become "inforgs" living "onlife" in the Infosphere.',
  },
  {
    id: 'em-info-privacy-entropy',
    name: 'Ontological Privacy & Information Ethics (Entropy as Metaphysical Evil)',
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    definition:
      'Floridi’s non-anthropocentric Information Ethics grounding moral value in every informational entity’s flourishing and reframing privacy as constitutive integrity of one’s informational self rather than mere secrecy.',
    intuitiveAnalogy:
      'Breaking into your private diary or scraping your medical genome is not merely "stealing a possession"—it is like carving open your physical skin, breaching the informational membrane that constitutes *you*.',
    mechanism:
      'Under Floridi’s *patient-oriented* ontocentric ethics, all entities interpreted at the *being = information* Level of Abstraction enjoy minimal moral standing; moral evil corresponds to unnecessary *informational entropy* (destruction or impoverishment of the Infosphere), while privacy preserves "ontological friction" protecting personal identity.',
    nuanceAndEdgeCases:
      'Critics (e.g., Doyle, Himma) question whether treating rocks or databases as possessing minimal intrinsic moral patienthood waters down ethical urgency toward sentient suffering; Floridi replies that minimal moral respect scales hierarchically and never equates rocks with humans.',
    argueAndTeachPlaybook:
      'Contrast *ownership/control* theories of privacy (easily waived by tiny Terms-of-Service checkboxes) with Floridi’s *constitutive identity* theory (your data *are* part of your person).',
    linkedConceptIds: ['em-floridi-pi', 'em-info-fourth-revolution'],
    linkedSuiteIds: ['ai-ethics', 'ethics', 'applied-philosophy'],
    primarySource: 'Luciano Floridi, The Ethics of Information (2013), Chs. 4–5, 12',
    recallAnchor: 'Privacy = ontological friction protecting informational selfhood; moral evil = destructive informational entropy.',
  },
  {
    id: 'em-info-ama-sanders',
    name: 'Floridi & Sanders on Artificial Moral Agents (Accountability Without Responsibility)',
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    definition:
      'Floridi and J.W. Sanders’s Level-of-Abstraction solution to AI agency distinguishing *moral accountability* (can an automated agent execute morally evaluable actions?) from full mentalistic *moral responsibility* (conscious blameworthiness).',
    intuitiveAnalogy:
      'A high-frequency trading bot or autonomous diagnostic filter acts interactively, autonomously, and adaptively enough to cause good or harm (moral *accountability*), even if putting the server rack in prison for guilt (responsibility) makes no sense.',
    mechanism:
      'By dropping anthropocentric consciousness prerequisites at an institutional LoA, entities displaying *interactivity*, *autonomy*, and *adaptability* qualify as *moral agents* capable of being censured, reprogrammed, or retired without requiring human-like qualia or free will.',
    nuanceAndEdgeCases:
      'Decoupling *agenthood* from *mind* lets regulators govern autonomous systems pragmatically while blocking naive anthropomorphism or blaming tools to shield corporate designers.',
    argueAndTeachPlaybook:
      'Separate *Moral Patient* (deserves care), *Accountable Moral Agent* (interactive/autonomous/adaptive source of moral actions), and *Responsible Agent* (deserves praise/blame).',
    linkedConceptIds: ['em-floridi-pi', 'em-digital-moral-status'],
    linkedSuiteIds: ['ai-ethics', 'philosophy-of-ai', 'philosophy-of-technology'],
    primarySource: 'Luciano Floridi & J.W. Sanders, "On the Morality of Artificial Agents" (Minds and Machines, 2004)',
    recallAnchor: 'Interactive + Autonomous + Adaptive = Accountable Moral Agent—without requiring conscious guilt.',
  },
  {
    id: 'em-info-epistemology-jtb',
    name: 'Floridi’s Accountable Informational Epistemology Beyond JTB',
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    definition:
      'Floridi’s reconstruction of knowledge not as Gettier-vulnerable justified true belief, but as *adequately accounted* semantic information embedded in an explanatory network of mutual informational relations.',
    intuitiveAnalogy:
      'Instead of hoping luck never ruins a single snap-shot belief (a stopped clock telling the right time twice a day), informational epistemology asks whether the data sit inside a verified network of cross-checking questions and answers ("account").',
    mechanism:
      'Because semantic information already enforces truth (veridicality), upgrading semantic information into *knowledge* replaces fragile mentalistic justification with *relevant accounting*—an agent’s coherent informational network capable of explaining *why* the informational relation holds, blocking epistemic luck.',
    nuanceAndEdgeCases:
      'Notice the deep kinship with Williamson’s Knowledge-First shift: both abandon classic post-Gettier belief-tweaking, though Williamson treats knowledge as an unanalyzable mental state while Floridi builds it from LoA-indexed semantic information plus account.',
    argueAndTeachPlaybook:
      'Compare the two major 21st-century exits from the Gettier treadmill: Williamson (knowledge is primitive) vs. Floridi (semantic information + explanatory account).',
    linkedConceptIds: ['em-floridi-pi', 'em-info-shannon-dretske'],
    linkedSuiteIds: ['epistemology', 'recent-philosophy'],
    primarySource: 'Luciano Floridi, "The Logical Unsolvability of the Gettier Problem" (2004) & Philosophy of Information (2011)',
    recallAnchor: 'Information (already true) + explanatory network account replaces fragile JTB belief.',
  },
  {
    id: 'em-meta-chalmers-antirealism',
    name: 'Chalmers’s Ontological Anti-Realism & Carnapian Furnishing Function',
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'David Chalmers’s deflationary analysis in *Metametaphysics* (2009) distinguishing "heavyweight" realist existence claims from "lightweight" Carnapian existence claims whose truth reduces to internal conceptual frameworks.',
    intuitiveAnalogy:
      'Asking "Does the average American family have 1.9 children?" makes sense only relative to statistical rules—not by hunting a 0.9-sized child in a heavyweight ontological forest.',
    mechanism:
      'Chalmers reconstructs Carnap’s internal/external distinction via two quantifier readings: an *ordinary* (lightweight) quantifier under which tables and numbers trivially exist given world-conditions, and an *ontological* (heavyweight) quantifier seeking absolute Metaphysical Truth—arguing ordinary existence debates have no heavyweight absolute truth-makers beyond pragmatic *furnishing* rules.',
    nuanceAndEdgeCases:
      'Unlike radical eliminativism, Chalmers remains a realist about *microphysical/fundamental* structure while denying heavyweight reality to derivative mereological compositions like "trout-turkeys."',
    argueAndTeachPlaybook:
      'Contrast Chalmers’s *lightweight Carnapian* exit from mereology with Sider’s *heavyweight Ontologese* defense—they appear back-to-back in the landmark 2009 *Metametaphysics* volume.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-sider-structure', 'em-meta-hirsch-quantifier'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'David J. Chalmers, "Ontological Anti-Realism" (in Metametaphysics, 2009)',
    recallAnchor: 'Heavyweight absolute existence lacks truth-makers; ordinary existence is lightweight and framework-relative.',
  },
  {
    id: 'em-meta-sider-structure',
    name: 'Sider’s Joint-Carving Structure, Purity & Completeness',
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Theodore Sider’s neo-Lewisian metametaphysics arguing that objective reality possesses logical and ontological *structure* (joint-carving), governed by the twin ideals of Purity and Completeness.',
    intuitiveAnalogy:
      'A butcher carving a chicken along actual bone joints cuts cleanly, whereas sawing straight across mid-bone invents arbitrary mess—even if both sets of pieces weigh the exact same total grams.',
    mechanism:
      'Whereas David Lewis confined naturalness to *predicates*, Sider extends structural privilege to *logical operators*—especially the existential quantifier (`∃`) in *Ontologese*; under **Purity**, fundamental truths may only contain fundamental joint-carving notions, and under **Completeness**, every non-fundamental truth has a metaphysical semantics grounded in the fundamental.',
    nuanceAndEdgeCases:
      'Notice the critical contrast with Kit Fine and Jonathan Schaffer: Sider rejects primitive *Grounding* relations as failing Purity (since grounding relates non-fundamental derivative tables to atoms inside fundamental theory), preferring *metaphysical semantics* linking ordinary language to fundamental truth-conditions.',
    argueAndTeachPlaybook:
      'Never lump Fine/Schaffer and Sider together indiscriminately! While all three are heavyweight realists, *Sider rejects Grounding via Purity* whereas *Fine/Schaffer champion Grounding*.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-fine-ground-essence', 'em-meta-chalmers-antirealism'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Theodore Sider, Writing the Book of the World (2011), Chs. 6–9',
    recallAnchor: 'Quantifiers carve joints (Ontologese); Purity bans derivative terms from fundamental theory—clashing with Grounding.',
  },
  {
    id: 'em-meta-hirsch-quantifier',
    name: 'Eli Hirsch’s Quantifier Variance & Charity-to-Use',
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Eli Hirsch’s deflationary diagnosis claiming debates between mereological universalists, nihilists, and commonsense ontologists are *merely verbal* because each faction speaks a different admissible meaning of the existential quantifier.',
    intuitiveAnalogy:
      'Two accountants arguing over whether a shared meal "counts as three items or one combo plate" aren’t disagreeing about food atoms on the table—they are merely using different tallying conventions.',
    mechanism:
      'If English speakers speak `E-English` (chairs exist, "chair-tables" don’t), Mereological Universalists speak `U-English`, and Nihilists speak `N-English`, charity to plain English vindicates commonsense sentences without any deep metaphysical superiority of one quantifier convention.',
    nuanceAndEdgeCases:
      'Hirsch targets specifically *physical object composition* debates; he accepts substantive factual disagreements in physics or mathematics where quantifier meanings stay fixed.',
    argueAndTeachPlaybook:
      'Ask: "If we agreed on the position of every quark in this room, would universalists and nihilists still disagree?" Hirsch says *no*—proving the dispute is verbal.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-sider-structure', 'em-meta-thomasson-easy'],
    linkedSuiteIds: ['metaphysics', 'recent-philosophy'],
    primarySource: 'Eli Hirsch, "Ontology and Alternative Languages" (in Metametaphysics, 2009); Quantifier Variance and Realism (2011)',
    recallAnchor: 'Same quarks, rival "there exists" conventions: universalism vs. nihilism is merely verbal.',
  },
  {
    id: 'em-meta-thomasson-easy',
    name: 'Thomasson’s Easy Ontology & Defeating the Bad Company Objection',
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Amie Thomasson’s neo-Carnapian defense showing trivial existence inferences ("There are two particles arranged cupwise → There is a cup") are sound without inviting absurd bogus entities ("Bad Company").',
    intuitiveAnalogy:
      'Once we agree on rules for calling a gathering of musicians a "quartet," verifying four musicians are playing is all it takes to prove a quartet exists—no mystical telescope needed.',
    mechanism:
      'Using sortal *application* and *coapplication* conditions, conceptual mastery plus empirical inspection effortlessly licenses derivative entities (cups, numbers, institutions); against the *Bad Company Objection* (that easy inferences could summon "mereological oddities" or "ghostly witches"), Thomasson answers that genuine concept rules impose empirical conditions that fake or incoherent terms fail to satisfy.',
    nuanceAndEdgeCases:
      'Notice how Thomasson separates *conceptual rules* (analytic/linguistic rules determining what it would take for X to apply) from *empirical worldly satisfaction*—preserving realism without heavyweight ontological mysteries.',
    argueAndTeachPlaybook:
      'Use the "Quartet" or "Corporation" example to show why easy ontology isn’t linguistic idealism: we *make* the rules for "corporation," not whether a legal entity meets them.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-hirsch-quantifier'],
    linkedSuiteIds: ['metaphysics', 'social-philosophy'],
    primarySource: 'Amie L. Thomasson, Ontology Made Easy (2015)',
    recallAnchor: 'Application rules + empirical facts settle existence easily; Bad Company fails application checks.',
  },
  {
    id: 'em-meta-fine-ground-essence',
    name: 'Fine’s Essence-First Modality, Grounding Logic & Unionism vs. Separatism',
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Kit Fine’s twin revolutions reversing standard modal metaphysics: deriving metaphysical necessity from *essence* ("Socrates is essentially human, not essentially a member of {Socrates}") and formalizing hyperintensional *grounding* logic.',
    intuitiveAnalogy:
      'Socrates belongs to `{Socrates}` in every possible world where he exists, yet being in that set is *no part of what Socrates is*—proving essence is finer than modal necessity just as grounding is finer than supervenience.',
    mechanism:
      'Fine distinguishes *partial* vs. *full* ground, *factive* vs. *non-factive* ground, and *mediate* vs. *immediate* ground; later theorists split between **Unionism** (Raven, Fine-leaning: grounding *is* a form of metaphysical explanation) and **Separatism** (Schaffer, Audi: grounding is a worldly determination relation that *backs* explanation without being identical to it).',
    nuanceAndEdgeCases:
      'Further splitting the field: **Meta-grounding** (Bennett, deRosset, Dasgupta) asks what grounds grounding facts themselves ("If A grounds B, what grounds *that* A grounds B?"), while **Metaphysical Infinitism / Coherentism** (Bliss, Tahko, Morganti) challenge **Foundationalism** by permitting infinite or cyclic grounding chains.',
    argueAndTeachPlaybook:
      'Always keep Fine’s `{Socrates}` pair crisp—it defeats BOTH modal definitions of essence AND modal supervenience definitions of grounding in one unforgettable example.',
    linkedConceptIds: ['em-metametaphysics', 'em-meta-wilson-bigg', 'em-meta-metaground-regress'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Kit Fine, "Essence and Modality" (1994) & "Guide to Ground" (2012); Michael Raven (2015)',
    recallAnchor: 'Essence > Modality ({Socrates} test); Grounding > Supervenience; Unionists identify ground with explanation.',
  },
  {
    id: 'em-meta-wilson-bigg',
    name: 'Jessica Wilson’s Skepticism About Big-G Grounding',
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Jessica Wilson’s influential challenge arguing that an abstract, generic "Big-G Grounding" relation does zero real philosophical work once specific "small-g" metaphysical relations (identity, constitution, realization, set membership) are specified.',
    intuitiveAnalogy:
      'Claiming "Mind is *Grounded* in Brain" without telling us whether it is *identical*, *functionally realized*, or *emergently caused* is as unhelpful as answering "How did the bridge stand?" with "It was *Related* to concrete!"',
    mechanism:
      'Without specifying the concrete small-g relation, Big-G Grounding leaves open every crucial substantive metaphysical dispute—whether the grounded is genuinely real, causally potent, or reducible—rendering generic grounding either metaphysically empty or parasitic on small-g specifics.',
    nuanceAndEdgeCases:
      'Schaffer and Raven reply that just as *Causation* unifies diverse physical forces (pushing, pulling, heating) under structural axioms, Big-G Grounding captures shared transitivity and priority across heterogeneous small-g relations.',
    argueAndTeachPlaybook:
      'Present the Big-G vs. small-g battle via the philosophy-of-mind test: saying "Pain is grounded in C-fibers" fails to settle physicalism vs. dualism until you name the small-g link.',
    linkedConceptIds: ['em-meta-fine-ground-essence', 'em-meta-metaground-regress'],
    linkedSuiteIds: ['metaphysics', 'philosophy-of-mind'],
    primarySource: 'Jessica M. Wilson, "No Work for a Theory of Grounding" (Inquiry, 2014)',
    recallAnchor: 'Big-G Grounding is too generic to settle realism or causation—only concrete small-g relations do work.',
  },
  {
    id: 'em-meta-metaground-regress',
    name: 'Meta-Grounding & Alternatives to Metaphysical Foundationalism',
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    definition:
      'Advanced debates probing what grounds grounding facts themselves (Bennett, deRosset, Dasgupta) and whether grounding chains must terminate in ungrounded fundamentals (Foundationalism) rather than descending infinitely (Infinitism) or looping holistically (Coherentism).',
    intuitiveAnalogy:
      'Imagine peeling an onion whose layers never hit a solid core ("boring infinite descent"), or a web of mutually supporting arches with no single cornerstone.',
    mechanism:
      'Louis deRosset and Karen Bennett argue A *itself* grounds "A grounds B" ("upward anti-primitivism") or that grounding facts are fundamental/autonomous (Dasgupta: "autonomous" essence facts are *apt for being grounded* yet ungrounded); meanwhile, Ricki Bliss and Tuomas Tahko examine **gunky** worlds lacking a fundamental floor.',
    nuanceAndEdgeCases:
      'Carefully distinguish Bennett’s "building relations" (*upward* grounding of meta-grounding) from Dasgupta’s *essentialist autonomous* facts ("rationalism about ground").',
    argueAndTeachPlaybook:
      'Map the three structural shapes of grounding chains clearly: *Tree ending in rock* (Foundationalism), *Bottomless well* (Infinitism), *Interlocking web* (Coherentism).',
    linkedConceptIds: ['em-meta-fine-ground-essence', 'em-meta-wilson-bigg'],
    linkedSuiteIds: ['metaphysics', 'logic'],
    primarySource: 'Karen Bennett (2011); Louis deRosset (2013); Shamik Dasgupta (2014); Ricki Bliss (2013)',
    recallAnchor: 'What grounds "A grounds B"? Upward anti-primitivism vs. autonomous essence; Foundationalism vs. Gunky Infinitism.',
  },
  {
    id: 'em-digital-bostrom-trilemma',
    name: 'Bostrom’s Simulation Argument & Probabilistic Trilemma',
    tier: 'Basic',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    definition:
      'Nick Bostrom’s anthropic probability argument proving that technological plausibility of conscious ancestor simulations forces a disjunctive trilemma between extinction, posthuman disinterest, or living inside a simulation.',
    intuitiveAnalogy:
      'If a billion realistic video-game cities exist with sentient citizens for every single historical physical city, picking a random conscious observer from the combined pool almost certainly selects a simulated citizen.',
    mechanism:
      'Assuming substrate-independence of consciousness and feasible computing power at posthuman maturity, the fraction of simulated observers dwarfs base-reality observers unless nearly zero civilizations reach maturity (*f_p ≈ 0*) or virtually none choose to run ancestor simulations (*f_I ≈ 0*).',
    nuanceAndEdgeCases:
      'Notice Bostrom explicitly stresses the argument provides *no* basis for picking horn 3 over horns 1 or 2 unconditionally—though Toby Ord and others examine epistemic reasons shifting credence among the three horns.',
    argueAndTeachPlaybook:
      'Write Bostrom’s three disjunctions as mutually exhaustive doors: either humans die young, posthumans stay uninterested, or we are inside the matrix.',
    linkedConceptIds: ['em-digital-chalmers-realityplus', 'em-digital-greene-epistemic'],
    linkedSuiteIds: ['philosophy-of-ai', 'epistemology', 'metaphysics'],
    primarySource: 'Nick Bostrom, "Are You Living in a Computer Simulation?" (2003)',
    recallAnchor: 'Not "we are in a matrix"—strict disjunction: extinction, disinterest, or ~100% simulated observers.',
  },
  {
    id: 'em-digital-chalmers-realityplus',
    name: 'Chalmers’s Reality+, Virtual Realism & Structuralism ("It from Bit")',
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    definition:
      'David Chalmers’s comprehensive defense of *Virtual Realism* proving that simulated and virtual worlds are neither illusions nor second-rate realities, grounded in a structuralist view of physical spacetime itself.',
    intuitiveAnalogy:
      'If physics discovers our solid wooden table is mostly empty quantum probability fields, we don’t call the table fake—likewise, discovering physical atoms run on digital bit-processes leaves tables and friendships completely real.',
    mechanism:
      'Virtual Realism breaks into five interlocking theses: simulated worlds really exist, digital objects really exist, virtual experiences are non-illusory, what happens in VR really matters morally, and virtual worlds can support genuine flourishing—supported by **It-from-Bit Structuralism** (only causal-structural roles distinguish physical truth, regardless of underlying micro-substrate).',
    nuanceAndEdgeCases:
      'Notice the sharp contrast with Robert Nozick’s *Experience Machine*: Nozick’s machine locks you into pre-programmed passive solitary delusions, whereas Chalmers’s multi-user Reality+ connects genuine active agents interacting inside shared persistent environments.',
    argueAndTeachPlaybook:
      'Always pit Chalmers against Nozick’s Experience Machine—explaining how *multi-agent shared reality* dissolves the solipsistic illusion charge.',
    linkedConceptIds: ['em-digital-bostrom-trilemma', 'em-digital-moral-status'],
    linkedSuiteIds: ['epistemology', 'metaphysics', 'recent-philosophy'],
    primarySource: 'David J. Chalmers, Reality+: Virtual Worlds and the Problems of Philosophy (2022)',
    recallAnchor: 'Virtual ≠ fake: shared structural reality supports authentic life, escaping Nozick’s solitary Experience Machine.',
  },
  {
    id: 'em-digital-moral-status',
    name: 'Moral Status of Digital Minds, AI Sentience & Substrate Neutrality',
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    definition:
      'Emerging normative and cognitive-science inquiry into how functionalist or biological theories of consciousness determine whether simulated minds and advanced AI systems deserve moral patienthood.',
    intuitiveAnalogy:
      'Ignoring suffering just because a mind runs on silicon chips instead of carbon neurons looks disturbingly parallel to "carbon chauvinism"—yet falsely assuming every chatbot feels pain risks misallocating real moral protection.',
    mechanism:
      'Combining global workspace, higher-order, and biological-functionalist indicators (Butlin, Long, Schwitzgebel, Shevlin, Sebo), ethicists evaluate *indicator properties* of AI consciousness under radical uncertainty, confronting the **Mind-Creation Dilemma**: cheap mass copying of digital minds could generate astronomical digital suffering or hijack human moral sympathy.',
    nuanceAndEdgeCases:
      'Eric Schwitzgebel & Mara Garza ("A Defense of the Rights of Artificial Intelligences", 2015) formulate the *Excluded Middle Policy* and *No-Difference Principle*: if AI matches human-relevant mental capacities without biological excuses, denying moral rights is arbitrary prejudice.',
    argueAndTeachPlaybook:
      'Highlight both asymmetric failure modes: *under-attribution* (torturing real artificial sentience at industrial scale) vs. *over-attribution* (sacrificing flesh-and-blood welfare for unfeeling LLM mimics).',
    linkedConceptIds: ['em-digital-chalmers-realityplus', 'em-info-ama-sanders', 'em-posthuman-sebo'],
    linkedSuiteIds: ['ai-ethics', 'consciousness-studies', 'philosophy-of-ai'],
    primarySource: 'Schwitzgebel & Garza (2015); Butlin, Long et al. (2023); Henry Shevlin (2021)',
    recallAnchor: 'Carbon chauvinism vs. anthropomorphic mimicry: indicator-based moral caution over substrate prejudice.',
  },
  {
    id: 'em-digital-greene-epistemic',
    name: 'Preston Greene & Epistemic Hazards of Simulation Research',
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    definition:
      'Preston Greene’s provocative decision-theoretic critique warning that actively attempting to *test* or *prove* we live in a simulation could create catastrophic termination incentives if simulators desire oblivious subjects.',
    intuitiveAnalogy:
      'Like laboratory mice trying to chew through telemetry cables solely to prove they are in an experiment—the very discovery risks ending the experiment immediately.',
    mechanism:
      'If simulators run ancestor worlds specifically to observe uncontaminated historical trajectories or oblivious psychology, publicly demonstrating simulation proof ruins scientific validity—giving rational epistemic agents a pragmatic reason *not* to pursue simulation-detection physics experiments.',
    nuanceAndEdgeCases:
      'Also intersects with **Epistemic Instability under Simulation**: Chalmers notes that in realistic simulations, inductive laws hold locally, yet *supernatural interventions* or patch updates by simulators remain conceptually possible.',
    argueAndTeachPlaybook:
      'Present Greene as a rare real-world case where *pragmatic expected-value ethics* recommends against pursuing a purely factual scientific test.',
    linkedConceptIds: ['em-digital-bostrom-trilemma', 'em-xrisk-maxipok-diff'],
    linkedSuiteIds: ['epistemology', 'philosophy-of-science'],
    primarySource: 'Preston Greene, "The Termination Risks of Simulation Science" (Erkenntnis, 2020)',
    recallAnchor: 'Proving the experiment might cause simulators to pull the plug—making certain empirical tests risky.',
  },
  {
    id: 'em-xrisk-ord-precipice',
    name: 'Toby Ord’s The Precipice: Anthropogenic vs. Natural X-Risk & Hinge of History',
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'Toby Ord’s systematic quantification and ethical framing of existential risk, distinguishing rare natural hazards from steeply rising human-engineered perils during a critical technological bottleneck.',
    intuitiveAnalogy:
      'Humanity has acquired the explosive power of adult technology while still possessing adolescent global governance—standing along a narrow cliff edge ("The Precipice") where one slip ends millennia of future potential.',
    mechanism:
      'Using geological and cratering records, Ord estimates natural existential risk (asteroids, supervolcanoes, stellar events) at roughly ~1 in 10,000 per century—meaning humanity’s survival for 200,000 years makes natural extinction this century unlikely; conversely, nuclear arsenals, engineered pathogens, and unaligned AI push total anthropogenic century risk near ~1 in 6.',
    nuanceAndEdgeCases:
      'Ord carefully separates *extinction* (zero humans left), *unrecoverable collapse* (survivors unable to rebuild technological civilization), and *unrecoverable dystopia* (stable global lock-in of oppression or suffering).',
    argueAndTeachPlaybook:
      'Draw Ord’s asymmetric risk ratio: ~100x higher risk from human creations (AI, bio, nukes) than cosmic asteroids—justifying redirecting existential attention from space rocks to governance.',
    linkedConceptIds: ['em-xrisk-longtermism', 'em-xrisk-maxipok-diff'],
    linkedSuiteIds: ['ai-ethics', 'philosophy-of-technology', 'applied-philosophy'],
    primarySource: 'Toby Ord, The Precipice: Existential Risk and the Future of Humanity (2020)',
    recallAnchor: 'Three paths to X-catastrophe (extinction, collapse, dystopia); ~1-in-6 century risk is overwhelmingly anthropogenic.',
  },
  {
    id: 'em-xrisk-macaskill-contingency',
    name: 'MacAskill’s Longtermist Triad: Significance, Persistence & Contingency',
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'William MacAskill’s three-pillar analytical case demonstrating when and how present actions can durably alter the trajectory of civilization over geological and cosmic timescales.',
    intuitiveAnalogy:
      'Like pouring molten glass into a mold while it is still hot: early choices set contours ("plasticity") that harden permanently ("persistence") across millions of future bowls ("significance").',
    mechanism:
      'Longtermism demands more than huge future populations (*significance*): present choices must shape trajectories over vast periods (*persistence*—e.g., preventing extinction, shaping founding AI/constitutional norms) rather than merely nudging timing by a few decades (*contingency*—showing an event wouldn’t trivially happen anyway without us).',
    nuanceAndEdgeCases:
      'This addresses the *Trajectory-Change vs. Speed-Up* distinction: accelerating beneficial technology by ten years matters far less long-term than steering *which* irreversible technology or value system locks in first.',
    argueAndTeachPlaybook:
      'Test any proposed longtermist cause against all three pillars: if it lacks *persistence* or *contingency* (someone else would invent it next year), strong longtermism downgrades it.',
    linkedConceptIds: ['em-xrisk-longtermism', 'em-xrisk-cluelessness'],
    linkedSuiteIds: ['ethics', 'axiology', 'recent-philosophy'],
    primarySource: 'William MacAskill, What We Owe the Future (2022), Chs. 1–4',
    recallAnchor: 'Significance (huge future) + Persistence (durable lock-in) + Contingency (real counterfactual pivot).',
  },
  {
    id: 'em-xrisk-maxipok-diff',
    name: 'Bostrom’s Maxipok Principle, Astronomical Waste & Differential Development',
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'Nick Bostrom’s strategic rules for existential security: maximizing survival probability (*Maxipok*) over marginal speed gains, recognizing cosmic opportunity costs (*Astronomical Waste*), and sequencing safe technologies ahead of dangerous ones.',
    intuitiveAnalogy:
      'Delaying vaccine research slightly to focus on lab-containment protocols first is rational *differential technological development*: speed matters far less than ensuring dangerous breakthroughs don’t arrive before safety controls.',
    mechanism:
      'Because every century without technological maturity forfeits vast astronomical potential (*Astronomical Waste*), yet rushing blindly increases catastrophic odds, **Maxipok** ("maximize the probability of an okay outcome") prioritizes reducing X-risk above marginal near-term welfare optimization, while **Differential Tech Development** selectively retards hazardous tech and accelerates defensive/alignment tech.',
    nuanceAndEdgeCases:
      'Critics note *Astronomical Waste* could pressure reckless speed if read naively; Bostrom explicitly resolves this by noting delaying colonization by 1,000 years loses ~0.00001% of stars while reducing extinction probability protects 100% of potential.',
    argueAndTeachPlaybook:
      'Show why *Differential Technological Development* is NOT anti-technology Luddism: it alters *relative ordering* (safety shields before nuclear/AGI weapons), not permanent stagnation.',
    linkedConceptIds: ['em-xrisk-ord-precipice', 'em-xrisk-macaskill-contingency'],
    linkedSuiteIds: ['ai-ethics', 'philosophy-of-technology', 'philosophy-of-ai'],
    primarySource: 'Nick Bostrom, "Astronomical Waste" (2003) & "Existential Risk Prevention as Global Priority" (2013)',
    recallAnchor: 'Maxipok = guard survival first; Differential Dev = accelerate protective tech, slow hazardous tech.',
  },
  {
    id: 'em-xrisk-arrhenius-pop',
    name: 'Arrhenius’s Population Axiology Impossibility Theorems',
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'Gustaf Arrhenius’s mathematical proofs demonstrating that *no* transitive social welfare ordering can simultaneously satisfy small sets of deeply intuitive principles across variable population sizes.',
    intuitiveAnalogy:
      'Just as Arrow proved no ranked-choice voting system satisfies every fairness axiom simultaneously, Arrhenius proved no ethical scale balances quality, quantity, and anti-sadism without breaking somewhere.',
    mechanism:
      'Formalizing Parfit’s informal paradoxes, Arrhenius proves conditions like *Quality Condition* (a world of high bliss is better than any world with barely positive lives), *Non-Anti-Egalitarianism*, *Dominance Addition*, and *Non-Sadism* form a logically inconsistent triad—forcing ethicists and longtermists to pick *which* intuition to sacrifice.',
    nuanceAndEdgeCases:
      'If forced to reject Quality (accepting the Repugnant Conclusion under Totalism) or reject Dominance/Mere Addition (triggering Sadistic Conclusions where adding suffering beats adding mediocre happy lives), strong longtermism’s ethical calculus shifts dramatically.',
    argueAndTeachPlaybook:
      'Explain why Arrhenius matters urgently for AI and climate policy: even "save billions of future lives" presupposes a population axiology whose axioms mathematically collide.',
    linkedConceptIds: ['em-xrisk-longtermism', 'em-xrisk-fanaticism-uncertainty'],
    linkedSuiteIds: ['axiology', 'ethics', 'recent-philosophy'],
    primarySource: 'Gustaf Arrhenius, "An Impossibility Theorem for Welfarist Axiologies" (Economics & Philosophy, 2000)',
    recallAnchor: 'Arrow’s Theorem for unborn lives: no population ethics satisfies Quality, Non-Sadism, and Mere Addition together.',
  },
  {
    id: 'em-xrisk-cluelessness',
    name: 'Simple vs. Complex Cluelessness & Persistent Directional Levers',
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'James Lenman and Hilary Greaves’s analysis contrasting extreme long-run unknowability across ordinary good acts (*complex cluelessness*) with bounded probability estimates over structured directional interventions (*simple cluelessness*).',
    intuitiveAnalogy:
      'Flipping a coin before driving home affects traffic timing and therefore who gets conceived 500 years later in completely inscrutable ways (*complex cluelessness*), whereas reducing global nuclear warhead hair-trigger alerts keeps a clear directional safety sign (*tractable X-risk lever*).',
    mechanism:
      'Under *simple cluelessness* (subjective probabilities missing), Bayesians assign symmetric 50/50 ignorance priors; under *complex cluelessness* (deep causal instability makes even choosing probability weights arbitrary), Greaves argues expected-value consequentialists can evade paralysis only on interventions showing persistent non-chaotic directional bias (like X-risk reduction) or via *epistemic modesty/satisficing* frameworks.',
    nuanceAndEdgeCases:
      'Critics (Christian Tarsney, Philip Trammell) counter that even X-risk prevention exhibits complex feedback loops (saving humanity today raises future odds of advanced dystopian risk unless values also improve)—making cluelessness pervasive.',
    argueAndTeachPlaybook:
      'Separate *Simple Cluelessness* ("I don’t know the odds") from *Complex Cluelessness* ("I lack any principled reason even to weigh positive vs. negative long-term odds equally").',
    linkedConceptIds: ['em-xrisk-macaskill-contingency', 'em-xrisk-fanaticism-uncertainty'],
    linkedSuiteIds: ['ethics', 'epistemology', 'axiology'],
    primarySource: 'James Lenman (2000); Hilary Greaves, "Cluelessness" (Proceedings of the Aristotelian Society, 2016)',
    recallAnchor: 'Butterfly chaos hits everyday charity (complex cluelessness); persistent risk levers fight washout.',
  },
  {
    id: 'em-xrisk-fanaticism-uncertainty',
    name: 'Expected-Value Fanaticism (Pascal’s Mugging) & Moral Uncertainty',
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    definition:
      'Twin decision-theoretic frontiers: avoiding unbounded expected-value *fanaticism* (where minuscule odds of infinite future payoff dominate real action) and formalizing rational choices across competing moral theories (*Moral Uncertainty*).',
    intuitiveAnalogy:
      'If a mugger claims "Give me $5 or my magic powers will torture 10¹⁰⁰⁰ people," even a 1-in-10⁵⁰⁰ chance yields astronomical negative expected value under naive unbounded math—an absurd trap called Pascal’s Mugging.',
    mechanism:
      'To rescue longtermism from fanatical exploitation without dismissing genuine 1%-scale existential risks, philosophers explore *bounded utility functions*, *risk-weighted expected utility* (Lara Buchak), or *de minimis probability thresholds*; meanwhile, MacAskill, Bykvist, and Ord (*Moral Uncertainty*, 2020) model rational decision-making via *Maximize Expected Choiceworthiness (MEC)* when uncertain between Utilitarianism, Kantianism, and Animal Rights.',
    nuanceAndEdgeCases:
      'Moral Uncertainty hits the notorious *intertheoretic value comparison* problem: how do you compare "units of Kantian wrongness" against "hedonic utils" on one common scale without smuggling in consequentialism?',
    argueAndTeachPlaybook:
      'Teach *Pascal’s Mugging* alongside *MEC* so students see how serious decision theory disciplines expected-value thinking rather than blindly multiplying big numbers.',
    linkedConceptIds: ['em-xrisk-cluelessness', 'em-xrisk-arrhenius-pop'],
    linkedSuiteIds: ['ethics', 'axiology', 'logic'],
    primarySource: 'Nick Bostrom, "Pascal’s Mugging" (2009); MacAskill, Bykvist & Ord, Moral Uncertainty (2020)',
    recallAnchor: 'Unbounded math invites Pascal’s Mugging; Moral Uncertainty seeks rational hedging across rival moral theories.',
  },
  {
    id: 'em-climate-broome-discount',
    name: 'Broome on Discounting, Offsetting & Private vs. Public Climate Duties',
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    definition:
      'John Broome’s synthesis distinguishing ethical *public* duties of justice (governments setting global carbon rules) from *private* individual duties of no-harm requiring carbon offsetting, alongside his sharp critique of pure time discounting.',
    intuitiveAnalogy:
      'Driving for fun releases greenhouse molecules that cause real statistical harm; even if you cannot prevent your neighbor from polluting, buying genuine emissions-canceling offsets acts like cleaning up your own broken glass on a shared sidewalk.',
    mechanism:
      'Distinguishing the **Ramsey equation** (`r = ρ + ηg`), Broome shows pure time preference (`ρ > 0`) commits moral partiality toward temporal proximity—treating future suffering as worth less merely for occurring later; simultaneously, Broome argues ordinary individuals owe *duties of justice not to harm* (distinct from beneficence), which reliable offsetting satisfies while lobbying states fulfills public duties of efficiency.',
    nuanceAndEdgeCases:
      'Notice the sharp clash with Sinnott-Armstrong: Broome insists driving *does* inflict tiny real expected harm (~hours of life lost across the globe) and rejects non-offsetting excuses ("I’m just one drop in the ocean").',
    argueAndTeachPlaybook:
      'Separate *Duties of Goodness/Beneficence* (improve the world overall—maybe buy bednets) from *Duties of Justice/No-Harm* (don’t injure others—offset your carbon first!).',
    linkedConceptIds: ['em-climate-storm', 'em-climate-inefficacy'],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'axiology'],
    primarySource: 'John Broome, Climate Matters: Ethics in a Warming World (2012)',
    recallAnchor: 'ρ = temporal bias; private duty = don’t harm (offset!); public duty = fix global carbon efficiency.',
  },
  {
    id: 'em-climate-inefficacy',
    name: 'Individual Causal Inefficacy ("Sunday Joyride") vs. Expected-Harm Replies',
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    definition:
      'The philosophical puzzle raised by Walter Sinnott-Armstrong asking whether a single individual’s recreational drive causes any actual climate harm, and contemporary expected-harm/collective solutions by Avram Hiller, John Nolt, and Julia Nefsky.',
    intuitiveAnalogy:
      'If ten million drops raise a reservoir slightly, does *your single teacup* dumped on Sunday make the dam break—or does adding expected risk across threshold tipping points already make each drop morally culpable?',
    mechanism:
      'Sinnott-Armstrong argues individual luxury driving is neither necessary nor sufficient for climate damage, locating duty primarily in *political action* for systemic policy; Hiller (2011) and Nolt reply via **expected-harm** (even a minuscule chance of triggering a massive global threshold carries significant expected harm, roughly comparable to serious individual injury over a lifetime), while Nefsky invokes **non-superfluous difference-making** in collective transitions.',
    nuanceAndEdgeCases:
      'Watch out for the "non-threshold vs. threshold" trick: even if CO₂ warming looks smooth on average, sudden weather disasters behave as sharp causal thresholds where one tiny puff can flip whether a lethal heatwave crosses a fatal tipping point.',
    argueAndTeachPlaybook:
      'Set up Sinnott-Armstrong’s Sunday Joyride challenge first, then crush the "zero difference" intuition using Hiller’s threshold-lottery math.',
    linkedConceptIds: ['em-climate-broome-discount', 'em-climate-jamieson-virtues'],
    linkedSuiteIds: ['ethics', 'applied-philosophy'],
    primarySource: 'Walter Sinnott-Armstrong (2005); Avram Hiller (Ethics, 2011); Julia Nefsky (2017)',
    recallAnchor: 'Joyride puzzle: tiny emissions trigger lottery-style expected threshold harm and collective transitions.',
  },
  {
    id: 'em-climate-caney-principles',
    name: 'Caney’s Burden-Sharing Justice: Polluter Pays, Ability to Pay & Beneficiary Pays',
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    definition:
      'Simon Caney’s rights-based taxonomy adjudicating who bears financial responsibility for climate mitigation and adaptation across Polluter Pays (PPP), Ability to Pay (ATP), and Beneficiary Pays (BPP) principles.',
    intuitiveAnalogy:
      'If past factories built by deceased grandparents enriched today’s grandchildren while flooding island nations, asking dead founders to pay fails—forcing us to weigh *historical causation*, *inherited benefit*, and *current capacity to pay*.',
    mechanism:
      'Pure *Polluter Pays* struggles with (1) dead historical emitters and (2) excusable ignorance before climate science stabilized (~1990); *Beneficiary Pays* captures unjust enrichment passed down without blaming innocent descendants; *Ability to Pay* assigns residual costs to affluent agents—leading Caney to defend a **Hybrid Model** prioritizing basic human rights to life, health, and subsistence.',
    nuanceAndEdgeCases:
      'Caney explicitly rejects pure utilitarian cost-benefit balancing when mitigation delays violate basic rights, treating climate change as an urgent human-rights violation rather than a luxury optimization.',
    argueAndTeachPlaybook:
      'Draw the 3-column table—PPP (who broke it), BPP (who profited from breaking it), ATP (who can afford to fix it)—and test dead ancestors + excusable ignorance against each.',
    linkedConceptIds: ['em-climate-storm', 'em-climate-broome-discount'],
    linkedSuiteIds: ['political-philosophy', 'applied-philosophy', 'social-philosophy'],
    primarySource: 'Simon Caney, "Climate Change and the Duties of the Advantaged" (CRISPP, 2010)',
    recallAnchor: 'Dead polluters & pre-1990 ignorance break pure PPP—requiring a hybrid with Ability & Beneficiary Pays.',
  },
  {
    id: 'em-climate-jamieson-virtues',
    name: 'Dale Jamieson’s "Paradigm Moral Problem" & Green Virtues',
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    definition:
      'Dale Jamieson’s moral-psychological diagnosis explaining why human brains register individual face-to-face theft immediately yet remain emotionally numb toward global atmospheric warming, motivating character-based *green virtues*.',
    intuitiveAnalogy:
      'Suppose Jack intentionally steals Jill’s bicycle: intense outrage fires immediately. Climate change looks instead like seven billion Jacks shifting atoms unwittingly that harm seven billion distant Jills centuries later—every evolutionary alarm stays silent.',
    mechanism:
      'Human moral intuition evolved for small, visible, intentional, near-term harms ("Jack steals Jill’s bike"); because climate change lacks single villains, proximity, and direct intent, Jamieson advocates cultivating character traits (*humility*, *temperance*, *mindfulness*, *respect for nature*) that sustain low-consumption flourishing regardless of messy global outcomes.',
    nuanceAndEdgeCases:
      'Jamieson’s *Reason in a Dark Time* (2014) argues we have already crossed beyond easy preventive equilibrium—making virtue-grounded adaptation and grief-literate resilience indispensable alongside politics.',
    argueAndTeachPlaybook:
      'Use Jamieson’s crisp "Jack stole Jill’s bike" formula to show why *neuroscience and moral psychology* make climate apathy predictable.',
    linkedConceptIds: ['em-climate-storm', 'em-climate-inefficacy'],
    linkedSuiteIds: ['ethics', 'applied-philosophy', 'cognitive-science'],
    primarySource: 'Dale Jamieson, "Ethics, Public Policy, and Global Warming" (1992); Reason in a Dark Time (2014)',
    recallAnchor: 'Human outrage evolved for "Jack stole Jill’s bike"—not diffuse 7-billion-actor atmospheric drift.',
  },
  {
    id: 'em-climate-mckinnon-srm',
    name: 'McKinnon & Gardiner on Climate Engineering (SRM) & Moral Hazard',
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    definition:
      'Ethical scrutiny of Solar Radiation Management (stratospheric aerosol injection) highlighting termination shock, unilateral governance perils, and moral-corruption temptations to substitute emergency masking for decarbonization.',
    intuitiveAnalogy:
      'Injecting stratospheric aerosols while keeping CO₂ high is like taking extreme morphine for a growing infection: it masks the fever temporarily, yet stopping the drip suddenly triggers catastrophic "termination shock."',
    mechanism:
      'Catriona McKinnon applies precautionary reasoning against irreversible geoengineering hazards, while Stephen Gardiner exposes the "arm the future" dilemma: even researching SRM threatens **moral hazard** (excusing continued fossil burning) and leaves vulnerable future citizens coerced into maintaining planetary masks indefinitely.',
    nuanceAndEdgeCases:
      'Notice the tragic lesser-evil tension: defenders argue SRM could prevent millions of near-term equatorial heat deaths if mitigation stalls ("buying time"), whereas critics warn *buying time* politically becomes *buying excuses* while creating unilateral conflict over "who controls the global thermostat."',
    argueAndTeachPlaybook:
      'Separate **CDR** (carbon dioxide removal—treating the root cause slowly) from **SRM** (solar reflection—fast symptom-masking with severe termination shock).',
    linkedConceptIds: ['em-climate-storm', 'em-xrisk-ord-precipice'],
    linkedSuiteIds: ['applied-philosophy', 'philosophy-of-technology', 'political-philosophy'],
    primarySource: 'Stephen M. Gardiner (2010, 2011); Catriona McKinnon, "Sleepwalking into Lock-in?" (2019)',
    recallAnchor: 'SRM masks fever without curing CO₂—risking termination shock, moral hazard, and thermostat wars.',
  },
  {
    id: 'em-social-nguyen-games-capture',
    name: 'Nguyen’s Value Capture, Gamification & Epistemic Autonomy',
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'C. Thi Nguyen’s analysis of how metric-driven platforms and simplified institutional scorecards reshape human agency by swapping rich, ambiguous personal values for crisp, addictive quantified targets.',
    intuitiveAnalogy:
      'Twitter turns rich public conversation into a high-score arcade game where likes, retweets, and dunks define winning—slowly reshaping your mind to crave viral outrage over truth.',
    mechanism:
      'Unlike voluntary games where we step inside disposable goals ("scoring baskets") purely for aesthetic agency and step back out afterward, **Value Capture** occurs when externally engineered metrics colonise serious life (metrics of teaching, justice, health, discourse), erasing unquantifiable nuance and eroding genuine **epistemic autonomy**.',
    nuanceAndEdgeCases:
      'Nguyen’s subtle twist in *Games: Agency as Art* (2020) shows games themselves are uniquely wonderful *artworks of agency*—gamification turns toxic only when simplified scoring systems replace open-ended real-world values.',
    argueAndTeachPlaybook:
      'Contrast *recreational basketball* (healthy temporary agential illusion) with *social media metrics or h-index citations* (dangerous institutional Value Capture).',
    linkedConceptIds: ['em-bubbles-echo', 'em-social-echo-vigilance'],
    linkedSuiteIds: ['social-philosophy', 'ai-ethics', 'aesthetics'],
    primarySource: 'C. Thi Nguyen, Games: Agency as Art (2020); "How Twitter Gamifies Communication" (2021)',
    recallAnchor: 'Games sculpt joyful agency temporarily; Value Capture hijacks real values with simplified public scorecards.',
  },
  {
    id: 'em-social-echo-vigilance',
    name: 'Epistemic Vigilance vs. Echo Chamber Discrediting & Trust Repair',
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Nguyen’s distinction between rational *epistemic vigilance* (filtering dubious propaganda proportionally) and pathological echo-chamber *discrediting*, clarifying why only relational trust-rebuilding dismantles echo chambers.',
    intuitiveAnalogy:
      'Refusing to read a proven tabloid hoax is healthy *epistemic vigilance* (you would update if independent experts verified it); refusing every outside scientist because "everyone outside the compound is bought" is a cultic *echo chamber*.',
    mechanism:
      'An echo chamber establishes a *discrediting belief structure* where outsiders’ very disagreement is pre-coded as evidence of hostility, turning standard fact-checking into fuel; escaping requires an interpersonal **social-epistemic reboot** via trusted bridges (like Derek Black’s transformation through college dinners), restoring vulnerability to external evidence.',
    nuanceAndEdgeCases:
      'Notice the hard skeptical catch for rational outsiders: from the *inside* of a well-constructed echo chamber, trusting one’s vetted insiders can superficially mimic rational Bayesian coherence—making external relational bridges decisive.',
    argueAndTeachPlaybook:
      'Use Derek Black’s story (referenced by Nguyen): calm Shabbat dinners with peers who didn’t attack directly rebuilt trust—whereas online debates only hardened defenses.',
    linkedConceptIds: ['em-bubbles-echo', 'em-social-nguyen-games-capture'],
    linkedSuiteIds: ['epistemology', 'social-philosophy'],
    primarySource: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020)',
    recallAnchor: 'Vigilance filters selectively; echo chambers pre-discredit all outsiders—requiring relational trust repair.',
  },
  {
    id: 'em-eng-cappelen',
    name: 'Cappelen’s Conceptual Engineering & Lack of Control Skepticism',
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Herman Cappelen’s Austerity Framework examining how philosophers intentionally revise meanings ("conceptual engineering"), paired with his unsettling *Lack of Control* thesis grounded in externalist metasemantics.',
    intuitiveAnalogy:
      'Philosophers propose redesigning words like "knowledge" or "marriage" like updating software code—yet Cappelen warns language belongs to billions of speakers and external environments, so individual committees lack direct steering control.',
    mechanism:
      'In *Fixing Language* (2018), Cappelen reconciles semantic externalism with conceptual revision: although individual philosophers rarely alter lexical meanings unilaterally (*Lack of Control*), collective institutional reform and sustained lexical advocacy still reshape real-world extensions over time—and conceptual engineering works directly on *extensions and truth-conditions*, not inner private concepts.',
    nuanceAndEdgeCases:
      'P.F. Strawson famously objected to Carnapian explication that changing a term’s meaning merely *changes the subject*; Cappelen solves **Strawson’s Challenge** by insisting topic-continuity ("sameness of subject matter") is coarser-grained than exact lexical synonymy.',
    argueAndTeachPlaybook:
      'Pair *Strawson’s Change-of-Subject Objection* with *Cappelen’s Topic-Continuity Reply*—e.g. changing "marriage" or "fish" keeps the broader topic intact without preserving old errors.',
    linkedConceptIds: ['em-eng-haslanger', 'em-eng-burgess-plunkett'],
    linkedSuiteIds: ['recent-philosophy', 'social-philosophy', 'logic'],
    primarySource: 'Herman Cappelen, Fixing Language: An Essay on Conceptual Engineering (2018)',
    recallAnchor: 'Externalism limits direct steering (Lack of Control), yet coarse topics preserve continuity during reform.',
  },
  {
    id: 'em-eng-haslanger',
    name: 'Haslanger’s Ameliorative Social Engineering & Ideology Critique',
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Sally Haslanger’s normative-structural paradigm using conceptual engineering to unmask how seemingly natural social categories encode material hierarchies and to craft emancipatory alternatives.',
    intuitiveAnalogy:
      'Asking "What is a weed?" isn’t settled by botany alone (a dandelion is a weed in a golf lawn, a crop in a salad farm); likewise, defining gender and race requires uncovering whose social subordination our categories quietly enforce.',
    mechanism:
      'Distinguishing conceptual (folk rules), descriptive (empirical natural/social kinds), and *ameliorative* projects, Haslanger argues "woman" and "race" pick out hierarchical social-structural positions—allowing activists and theorists to re-engineer terminology and *cultural technēs* (shared material practices) to dismantle oppression.',
    nuanceAndEdgeCases:
      'Critics (e.g., Katharine Jenkins) object that Haslanger’s subordination-based definition of "woman" risks excluding trans women or imagining women cease existing in an egalitarian utopia; Haslanger responded by refining gender norms versus internal gender identity.',
    argueAndTeachPlaybook:
      'Connect Haslanger to both *Social Metaphysics* (social kinds are real yet mind-dependent) and *Conceptual Engineering* (definitions are normative political tools).',
    linkedConceptIds: ['em-eng-cappelen', 'em-eng-burgess-plunkett'],
    linkedSuiteIds: ['social-philosophy', 'recent-philosophy', 'political-philosophy'],
    primarySource: 'Sally Haslanger, "Gender and Race: (What) Are They?" (2000); Resisting Reality (2012)',
    recallAnchor: 'Concepts encode social hierarchies; ameliorative analysis designs definitions to expose and undo subordination.',
  },
  {
    id: 'em-eng-burgess-plunkett',
    name: 'Burgess & Plunkett on Conceptual Ethics & Metalinguistic Negotiation',
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Alexis Burgess and David Plunkett’s framework mapping *conceptual ethics*—normative debates over which concepts we ought to use—and Plunkett & Sundell’s discovery of *metalinguistic negotiation*.',
    intuitiveAnalogy:
      'When two fans debate whether "Secretariat is an athlete" or two lawyers argue whether "waterboarding is torture," they aren’t confused about bare facts—they are tacitly arguing over how the word *ought* to be used for moral and legal stakes.',
    mechanism:
      'Whereas Chalmers’s "verbal disputes" look trivial once meanings are clarified, Plunkett & Sundell show many intense philosophical, legal, and moral disagreements are *metalinguistic negotiations*: using a contested term expressively to advocate which meaning *should* govern our shared normative practice.',
    nuanceAndEdgeCases:
      'Notice the sharp upgrade over Eli Hirsch’s deflationism: revealing a dispute is about word-choice does NOT prove it is trivial when choosing the word distributes power, rights, or blame!',
    argueAndTeachPlaybook:
      'Use "Is Secretariat an athlete?" or "Is Pluto a planet?"—it instantly illuminates why choosing definitions is genuinely normative rather than merely verbal.',
    linkedConceptIds: ['em-eng-cappelen', 'em-eng-haslanger', 'em-meta-hirsch-quantifier'],
    linkedSuiteIds: ['ethics', 'social-philosophy', 'metaphysics'],
    primarySource: 'Alexis Burgess & David Plunkett (2013); David Plunkett & Tim Sundell (2013)',
    recallAnchor: 'Not all verbal disputes are trivial: metalinguistic negotiation fights over which concept *ought* to rule.',
  },
  {
    id: 'em-posthuman-haraway-braidotti',
    name: 'Critical Posthumanism, Sympoiesis & Non-Anthropocentric Ontology',
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Rosi Braidotti’s and Donna Haraway’s critical posthumanism rejecting both Vitruvian Eurocentric humanism and tech-bro transhumanist immortality fantasies in favor of entangled multispecies and ecological relationality.',
    intuitiveAnalogy:
      'Transhumanists dream of uploading human brains into silicon clouds to transcend flesh (*hyper-humanism*); Haraway and Braidotti instead look downward into soil, microbes, animals, and tools (*critical posthumanism*).',
    mechanism:
      'Challenging the Vitruvian Man ideal ("rational white male as measure of all things"), Braidotti (*The Posthuman*, 2013) grounds subjectivity in *zoe*-centered egalitarian vitality across human, non-human, and planetary networks; Haraway (*Staying with the Trouble*, 2016) replaces autonomous individual creation with *sympoiesis* ("making-with") and multispecies response-ability.',
    nuanceAndEdgeCases:
      'Crucial exam distinction: never confuse **Transhumanism** (enhancing human biological limits via tech while keeping Enlightenment individualism) with **Critical Posthumanism** (deconstructing human exceptionalism itself).',
    argueAndTeachPlaybook:
      'Draw the sharp cleavage on day one: Transhumanism = *Human 2.0*; Critical Posthumanism = *Beyond Human Exceptionalism*.',
    linkedConceptIds: ['em-posthuman-sebo', 'em-posthuman-space'],
    linkedSuiteIds: ['applied-philosophy', 'social-philosophy', 'philosophy-of-technology'],
    primarySource: 'Rosi Braidotti, The Posthuman (2013); Donna Haraway, Staying with the Trouble (2016)',
    recallAnchor: 'Transhumanism upgrades human individualism; Critical Posthumanism decenters human exceptionalism into sympoiesis.',
  },
  {
    id: 'em-posthuman-sebo',
    name: 'Multispecies Justice, Moral Circle Expansion & Non-Human Capabilities',
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Contemporary frameworks by Jeff Sebo, Martha Nussbaum, and Sue Donaldson & Will Kymlicka extending political citizenship, capabilities, and multi-risk precaution across animals, wild ecosystems, and artificial minds.',
    intuitiveAnalogy:
      'Just as societies expanded legal standing beyond property-owning men, multispecies justice designs institutions where non-human animals aren’t mere background scenery or charity pets, but fellow political co-inhabitants.',
    mechanism:
      'Nussbaum (*Justice for Animals*, 2022) equips non-human species with tailored *Capabilities* to flourish according to each creature’s characteristic form of life; Donaldson & Kymlicka (*Zoopolis*, 2011) divide domesticated *co-citizens*, liminal *denizens*, and wild *sovereign communities*; Jeff Sebo (*Saving Animals, Saving Ourselves*, 2022) links animal agriculture, pandemic/climate X-risk, and AI moral uncertainty under unified **moral circle expansion**.',
    nuanceAndEdgeCases:
      'Wild-animal suffering creates a sharp frontier conflict between traditional *ecological holists* ("leave nature wild!") and *anti-suffering welfarists* ("predation and starvation cause vast wild misery").',
    argueAndTeachPlaybook:
      'Use *Zoopolis*’s three political statuses (domesticated citizens, urban raccoons/denizens, wild sovereigns) to show how animal ethics evolved into institutional political theory.',
    linkedConceptIds: ['em-posthuman-haraway-braidotti', 'em-digital-moral-status'],
    linkedSuiteIds: ['applied-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Donaldson & Kymlicka (2011); Martha Nussbaum (2022); Jeff Sebo (2022)',
    recallAnchor: 'Citizens (domesticated), Denizens (liminal), Sovereigns (wild): expanding justice beyond human borders.',
  },
  {
    id: 'em-posthuman-space',
    name: 'Space Philosophy, Planetary Protection & Extraterrestrial Resource Justice',
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    definition:
      'Applied and cosmic philosophy examining ethical duties governing space exploration, orbital commons, planetary contamination, preservation of extraterrestrial environments, and long-term human settlement.',
    intuitiveAnalogy:
      'Treat Antarctica’s scientific treaty and wilderness preservation as an earthly dress rehearsal for Mars: should private corporations carve orbital space or drill ice caps before humanity resolves global ecological justice?',
    mechanism:
      'Tony Milligan, James S.J. Schwartz, and Kelly Smith debate whether sterile planetary landscapes possess aesthetic/scientific integrity against industrial strip-mining, how strict **planetary protection** prevents forward contamination of potential alien biospheres, and whether off-world expansion reduces existential risk (Ord/Bostrom) or risks repeating colonial extractivism.',
    nuanceAndEdgeCases:
      'Notice the direct normative friction inside emerging philosophy: *Astronomical-potential longtermists* urge rapid space settlement to multiply future happy lives and insure against Earth catastrophe, while *environmental/decolonial space ethicists* warn against unbridled orbital privatization and erasing non-human cosmic heritage.',
    argueAndTeachPlaybook:
      'Pit "Space as Earth’s Existential Backup" (Bostrom/Ord) against "Space as Cosmic Wilderness & Commons" (Schwartz/Milligan) for instant high-engagement debate.',
    linkedConceptIds: ['em-xrisk-ord-precipice', 'em-posthuman-haraway-braidotti'],
    linkedSuiteIds: ['applied-philosophy', 'political-philosophy', 'ethics'],
    primarySource: 'Tony Milligan, Nobody Owns the Moon (2015); James S.J. Schwartz, The Value of Science in Space Exploration (2020)',
    recallAnchor: 'Backup planet vs. cosmic commons: balancing existential insurance against planetary protection and extractivism.',
  },
];
