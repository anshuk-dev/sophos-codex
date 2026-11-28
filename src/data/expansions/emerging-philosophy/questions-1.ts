import type { ExamQuestion } from '../../../types/philosophy';

export const addedQuestionsPart1: ExamQuestion[] = [
  // ==================== BASIC (Q51-Q69, 19 Qs) ====================
  {
    id: 'em-q51',
    number: 51,
    tier: 'Basic',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Expertise Defense Core Claim',
    sourceAnchor: 'Timothy Williamson (2007); Ernest Sosa (2007)',
    stem: 'What is the central contention of the "Expertise Defense" raised by Timothy Williamson and Ernest Sosa against Negative Experimental Philosophy?',
    options: [
      'Trained philosophers’ disciplined case judgments cannot be discredited by surveys of untrained lay undergraduates',
      'Philosophical problems should be resolved strictly by majority public opinion polls',
      'Experimental psychologists have proven that professional philosophers never suffer cognitive biases',
      'Moral intuitions are genetically hardwired and completely immune to cultural variation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Williamson and Sosa argue that just as physicists’ instrument readings or mathematicians’ proof assessments rely on specialized training, philosophers’ trained counterfactual judgments should not be equated with novice undergraduate responses.',
    teachingTakeaway:
      'The Expertise Defense claims philosophical training filters out novice conceptual noise—a claim Schwitzgebel & Cushman later tested empirically on PhDs.',
    distractorAnalysis: {
      1: {
        trapName: 'X-Phi Caricature Inversion',
        whyTempting: 'Critics accuse X-Phi of polling truth.',
        refutation: 'Williamson and Sosa defend expert philosophical judgment *against* popular survey appeals.',
      },
      2: {
        trapName: 'Empirical Overclaim',
        whyTempting: 'Defends philosophical expertise.',
        refutation: 'Psychologists like Schwitzgebel & Cushman actually found biases *persisting* among philosophers, not zero bias.',
      },
      3: {
        trapName: 'Nativist Non-Sequitur',
        whyTempting: 'Talks about cross-cultural stability.',
        refutation: 'The Expertise Defense rests on acquired *professional skill*, not biological genetic hardwiring.',
      },
    },
  },
  {
    id: 'em-q52',
    number: 52,
    tier: 'Basic',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Folk Compatibilism vs. Bypassing',
    sourceAnchor: 'Eddy Nahmias et al., Philosophical Psychology (2005, 2006)',
    stem: 'In Eddy Nahmias and colleagues’ experimental studies on free will, what did concrete scenarios of determined agents reveal about folk intuitions?',
    options: [
      'Ordinary participants overwhelmingly treat determinism as identical to external brain-control coercion',
      'Most participants judge a deterministic agent morally responsible so long as determinism does not bypass the agent’s own beliefs and desires',
      'Laypeople reject moral responsibility completely whenever any prior cause is mentioned',
      'Only participants with formal physics degrees can understand compatibilist agency',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nahmias et al. found that when deterministic scenarios avoid fatalistic "bypassing" (mind-control/magical predestination) and preserve conscious deliberation, a clear majority of ordinary subjects judge agents both free and morally responsible.',
    teachingTakeaway:
      'Nahmias argues folk incompatibilism in abstract prompts often reflects confusing determinism with *bypassing* conscious deliberation.',
    distractorAnalysis: {
      0: {
        trapName: 'Position Reversal',
        whyTempting: 'Fatalistic misunderstanding is Nahmias’s diagnostic hypothesis for *abstract* prompts.',
        refutation: 'Nahmias shows that in clear *concrete* cases without bypassing, people do *not* collapse determinism into coercion.',
      },
      2: {
        trapName: 'Universal Hard Determinism Error',
        whyTempting: 'People often assume "cause = no free will."',
        refutation: 'Experimental studies show high compatibilist verdicts when mental states play causal roles.',
      },
      3: {
        trapName: 'Elitist Restriction Error',
        whyTempting: 'Determinism involves physics vocabulary.',
        refutation: 'Nahmias tested ordinary non-philosopher undergraduates successfully.',
      },
    },
  },
  {
    id: 'em-q53',
    number: 53,
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Misinformation vs. Disinformation',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 4',
    stem: 'Within Luciano Floridi’s Philosophy of Information, how do "misinformation" and "disinformation" differ from each other and from semantic information?',
    options: [
      'Both fail veridicality (so neither is semantic information), with disinformation being *deliberately* deceptive while misinformation is *unintentionally* false',
      'Misinformation refers to digital computer errors, whereas disinformation refers solely to printed newspapers',
      'Misinformation is partially true semantic information, whereas disinformation is purely syntactic Shannon noise',
      'Disinformation is protected by the General Definition of Information so long as it is syntactically well-formed',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Floridi’s veridicality thesis, semantic information must be truthful; any false meaningful data is *non-information*—specifically *misinformation* if accidental/honest and *disinformation* when intentionally engineered to deceive.',
    teachingTakeaway:
      'Two checks: True? (If no, not semantic info.) Intentional deception? (Yes = disinformation; No = misinformation.)',
    distractorAnalysis: {
      1: {
        trapName: 'Medium Confusion',
        whyTempting: 'Distinguishes digital vs. print.',
        refutation: 'Floridi’s distinction rests on *communicative intent to deceive*, not analog vs. digital hardware.',
      },
      2: {
        trapName: 'Partial Truth Fabrication',
        whyTempting: 'Sounds like a neat middle category.',
        refutation: 'False meaningful data isn’t "partially semantic information" under strict veridicality—it is non-information.',
      },
      3: {
        trapName: 'GDI Omission Trap',
        whyTempting: 'Well-formedness and meaningfulness are part of GDI.',
        refutation: 'Semantic information adds the *truth/veridicality* requirement beyond syntax and meaning.',
      },
    },
  },
  {
    id: 'em-q54',
    number: 54,
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Shannon vs. Semantic Information',
    sourceAnchor: 'Claude Shannon (1948); Luciano Floridi (2011)',
    stem: 'What fundamentally separates Claude Shannon’s Mathematical Theory of Communication from Luciano Floridi’s semantic Philosophy of Information?',
    options: [
      'Shannon applies only to analog telegraph cables, whereas Floridi studies quantum computing exclusively',
      'Shannon equates information strictly with moral truth, whereas Floridi treats information as value-neutral',
      'Shannon measures quantitative uncertainty/surprise in symbol transmission regardless of meaning or truth, whereas Floridi analyzes well-formed, meaningful, veridical content',
      'Shannon requires human linguistic speakers, whereas Floridi excludes human communication entirely',
    ],
    correctIndex: 2,
    correctExplanation:
      'Shannon’s engineering theory deliberately abstracts away semantic meaning and truth-value—assigning high bit-entropy even to encrypted gibberish—whereas Floridi requires semantic intelligibility and truthfulness.',
    teachingTakeaway:
      'Random static carries lots of Shannon bits yet zero Floridian semantic information.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Reduction',
        whyTempting: 'Shannon worked at Bell Labs on telecommunications.',
        refutation: 'Shannon’s entropy metric applies universally to any probability distribution over symbol strings.',
      },
      1: {
        trapName: 'Total Inversion',
        whyTempting: 'Mentions truth and value.',
        refutation: 'It is *Floridi* who ties semantic information to truth and ethical value; Shannon stays strictly syntactic.',
      },
      3: {
        trapName: 'Audience Flip',
        whyTempting: 'Human vs. machine contrast.',
        refutation: 'Shannon applies directly to raw symbol channels without semantics; Floridi covers both human and artificial inforgs.',
      },
    },
  },
  {
    id: 'em-q55',
    number: 55,
    tier: 'Basic',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Inforgs & Onlife Condition',
    sourceAnchor: 'Luciano Floridi, The Fourth Revolution (2014)',
    stem: 'What do Luciano Floridi’s terms "inforgs" and "onlife" capture about contemporary human existence in the Infosphere?',
    options: [
      'That human consciousness has already been fully uploaded onto cloud servers',
      'That interconnected informational organisms (humans and smart agents) increasingly live in a blended continuum where offline and online boundaries dissolve',
      'That biological life should be replaced ethically by zero-maintenance autonomous machines',
      'That internet privacy laws apply strictly during active web-browsing sessions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Floridi defines humans as *inforgs* (informational organisms) co-evolving with artificial agents inside an *onlife* Infosphere where digital connectivity weaves seamlessly into offline physical life.',
    teachingTakeaway:
      'Onlife = neither purely offline nor purely virtual cyberspace; digital and physical environments now fuse continuously.',
    distractorAnalysis: {
      0: {
        trapName: 'Transhuman Sci-Fi Overreach',
        whyTempting: 'Associates digital humanity with mind-uploading.',
        refutation: 'Floridi explicitly critiques sci-fi mind-uploading and strong-AI hype in *The Fourth Revolution*.',
      },
      2: {
        trapName: 'Anti-Biological Error',
        whyTempting: 'Highlights smart machines.',
        refutation: 'Floridi’s Information Ethics protects *all* informational entities, valuing biological dignity alongside infospheric ecology.',
      },
      3: {
        trapName: 'Session-Limited Privacy Trap',
        whyTempting: 'Uses "online" boundary.',
        refutation: 'The whole point of *onlife* is that ambient sensors erase crisp offline/online isolation.',
      },
    },
  },
  {
    id: 'em-q56',
    number: 56,
    tier: 'Basic',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Essence Finer Than Modality',
    sourceAnchor: 'Kit Fine, "Essence and Modality" (Philosophical Perspectives, 1994)',
    stem: 'How does Kit Fine’s famous "{Socrates}" example show that *essence* cannot be defined simply as what holds of an object in every possible world where it exists?',
    options: [
      'Socrates exists in fewer possible worlds than the singleton set {Socrates}',
      'Socrates belongs to {Socrates} necessarily whenever he exists, yet belonging to that set is not part of what Socrates *is* (his essence)',
      'Singleton sets exist contingently even when their members exist necessarily',
      'Names of human beings fail to act as rigid designators across modal contexts',
    ],
    correctIndex: 1,
    correctExplanation:
      'In every possible world where Socrates exists, `{Socrates}` exists and contains him; yet intuitively it belongs to `{Socrates}`’s essence to contain Socrates, NOT to Socrates’s essence to belong to `{Socrates}`—showing essence is asymmetric and finer-grained than modal necessity.',
    teachingTakeaway:
      'Fine reverses Kripkean modal reduction: *modality derives from essence*, never essence from modality.',
    distractorAnalysis: {
      0: {
        trapName: 'World-Count Error',
        whyTempting: 'Questions existence across worlds.',
        refutation: 'In standard modal set theory, Socrates and `{Socrates}` inhabit the *exact same* worlds.',
      },
      2: {
        trapName: 'Modal Law Violation',
        whyTempting: 'Sounds like a clever modal loophole.',
        refutation: 'Set existence tracks member existence rigidly across worlds.',
      },
      3: {
        trapName: 'Anti-Kripke Confusion',
        whyTempting: 'Modality and names appear together.',
        refutation: 'Fine retains rigid designation; he rejects reducing *essence* to bare necessary coincidence.',
      },
    },
  },
  {
    id: 'em-q57',
    number: 57,
    tier: 'Basic',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Ontologese & Joint-Carving',
    sourceAnchor: 'Theodore Sider, Writing the Book of the World (2011)',
    stem: 'Why does Theodore Sider introduce the technical philosophical language "Ontologese" in his defense of heavyweight metaphysics?',
    options: [
      'To translate ancient Greek Plato dialogues without using English verbs',
      'To stipulate an existential quantifier whose meaning directly tracks objective joint-carving reality, bypassing ordinary-English ambiguity',
      'To eliminate every predicate from science except mathematical set membership',
      'To prove that everyday objects like chairs and tables do not exist in any sense',
    ],
    correctIndex: 1,
    correctExplanation:
      'To counter Eli Hirsch’s claim that ontological disputes merely reflect rival English dialects of "exists," Sider proposes speaking *Ontologese*—where the quantifier is stipulated to mean the single maximally structural joint-carving concept.',
    teachingTakeaway:
      'Ontologese isolates fundamental ontology from casual English dictionary conventions.',
    distractorAnalysis: {
      0: {
        trapName: 'Etymological Misreading',
        whyTempting: '"Onto-" sounds Greek.',
        refutation: 'Ontologese is an idealized analytic regimentation of fundamental quantification, not classical philology.',
      },
      2: {
        trapName: 'Pythagorean Caricature',
        whyTempting: 'Sider emphasizes formal structure.',
        refutation: 'Sider insists fundamental physics predicates (mass, charge, spacetime) carve joints alongside logic.',
      },
      3: {
        trapName: 'Nihilist Assumption',
        whyTempting: 'Many heavyweight metaphysicians debate nihilism.',
        refutation: 'Ontologese sets a *neutral structural arena* for debating nihilism vs. universalism substantively—not assuming nihilism automatically.',
      },
    },
  },
  {
    id: 'em-q58',
    number: 58,
    tier: 'Basic',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Simulation Trilemma Three Horns',
    sourceAnchor: 'Nick Bostrom, "Are You Living in a Computer Simulation?" (2003)',
    stem: 'Which three propositions form the exhaustive disjunction of Nick Bostrom’s famous Simulation Argument?',
    options: [
      '(1) AI is mathematically impossible, (2) quantum mechanics forbids computation, OR (3) physics is a dream',
      '(1) Civilizations almost never reach posthuman maturity, (2) almost no posthuman civilizations run ancestor simulations, OR (3) we are almost certainly living in a simulation',
      '(1) Humans created the universe, (2) aliens control Earth’s politics, OR (3) virtual reality lacks moral value',
      '(1) Every possible world is simulated, (2) consciousness requires carbon, OR (3) simulation proves God exists',
    ],
    correctIndex: 1,
    correctExplanation:
      'Assuming substrate-independent minds and high posthuman computing capacity, Bostrom proves mathematically that unless either *f_p ≈ 0* (extinction/stagnation before maturity) or *f_I ≈ 0* (disinterest in ancestor sims), simulated observers vastly outnumber base-level observers.',
    teachingTakeaway:
      'Bostrom proves a *trilemma*, not unconditionally "we are simulated": rejecting Horn 3 forces accepting Horn 1 (doom) or Horn 2 (universal disinterest).',
    distractorAnalysis: {
      0: {
        trapName: 'Unfounded Premise Swap',
        whyTempting: 'Mentions AI and physics limits.',
        refutation: 'Bostrom explicitly builds *substrate independence* into his baseline assumptions rather than listing AI impossibility as a trilemma horn.',
      },
      2: {
        trapName: 'Pop-Conspiracy Substitution',
        whyTempting: 'Sounds like sci-fi tropes.',
        refutation: 'Bostrom’s argument relies strictly on anthropic statistics of posthuman computing, not alien conspiracies.',
      },
      3: {
        trapName: 'Theological/Modal Misfit',
        whyTempting: 'Links simulation to creator gods.',
        refutation: 'Horn 1–3 concern technological survival, simulation frequency, and self-locating probability.',
      },
    },
  },
  {
    id: 'em-q59',
    number: 59,
    tier: 'Basic',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers Virtual Realism Core Thesis',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022)',
    stem: 'What does David Chalmers’s "Virtual Realism" assert about virtual worlds and simulated environments?',
    options: [
      'Virtual reality is an addictive hallucination lacking any genuine social or moral significance',
      'Virtual objects are real digital structures, virtual experiences are non-illusory, and life in virtual worlds can be genuinely meaningful',
      'Only physical objects made of biological carbon atoms possess authentic causal reality',
      'Discovering we live in a simulation would mean chairs, trees, and human friends do not exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Reality+*, Chalmers defends five core theses of Virtual Realism: simulated worlds really exist, digital objects are real causal-informational patterns, transparent VR isn’t illusory, and meaningful human life and morality operate inside virtual realities.',
    teachingTakeaway:
      'Virtual ≠ fake: digital realities are genuine structural environments rather than hallucinations.',
    distractorAnalysis: {
      0: {
        trapName: 'Virtual Fictionalism Trap',
        whyTempting: 'Reflects common skeptical bias against VR.',
        refutation: 'Chalmers explicitly attacks virtual fictionalism and illusionism throughout *Reality+*.',
      },
      2: {
        trapName: 'Carbon Chauvinism Error',
        whyTempting: 'Contrasts biological vs. silicon media.',
        refutation: 'Chalmers argues causal-structural role—not carbon substrate—defines physical and experiential reality.',
      },
      3: {
        trapName: 'Skeptical Collapse Confusion',
        whyTempting: 'Descartes/Matrix movie instinct.',
        refutation: 'Chalmers uses the Simulation Hypothesis constructively to prove everyday tables remain real even if implemented on digital bits ("It from Bit").',
      },
    },
  },
  {
    id: 'em-q60',
    number: 60,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Three Paths to Existential Catastrophe',
    sourceAnchor: 'Toby Ord, The Precipice (2020), Ch. 2',
    stem: 'Besides complete human extinction, which two additional pathways qualify as "existential catastrophes" in Toby Ord’s framework?',
    options: [
      'Temporary global recessions and localized regional earthquakes',
      'Unrecoverable civilizational collapse and permanent unrecoverable dystopian lock-in',
      'Routine demographic aging and peaceful cultural secularization',
      'Any asteroid impact causing temporary crop losses across one continent',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ord defines existential catastrophe as the permanent, irreversible destruction of humanity’s long-term potential—occurring via (1) extinction, (2) unrecoverable collapse preventing technological rebuilding, or (3) locked-in global dystopia.',
    teachingTakeaway:
      'X-risk isn’t just biological extinction—permanent collapse or eternal tyranny destroys our future potential equally.',
    distractorAnalysis: {
      0: {
        trapName: 'Recoverable Setback Error',
        whyTempting: 'Both involve serious human hardship.',
        refutation: 'Ord restricts existential catastrophes strictly to *permanent, irreversible* destruction of future potential.',
      },
      2: {
        trapName: 'Non-Catastrophic Social Trend',
        whyTempting: 'Demographic shifts worry economists.',
        refutation: 'Peaceful social/demographic shifts neither destroy civilization nor lock in permanent ruin.',
      },
      3: {
        trapName: 'Regional vs. Existential Scale',
        whyTempting: 'Asteroids are famous X-risk icons.',
        refutation: 'A regional crop shock from which global society recovers is a severe catastrophe, not an existential catastrophe.',
      },
    },
  },
  {
    id: 'em-q61',
    number: 61,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'MacAskill Longtermism Three Pillars',
    sourceAnchor: 'William MacAskill, What We Owe the Future (2022), Ch. 1',
    stem: 'In *What We Owe the Future*, which three analytical criteria form William MacAskill’s core case that positively shaping the far future is a key moral priority?',
    options: [
      'Significance (vast future stakes), Persistence (durable impacts), and Contingency (counterfactual difference-making)',
      'Proximity (near-term visibility), Certainty (100% probability), and Reciprocity (mutual contracts)',
      'Sovereignty (national borders), Utility (present consumption), and Hedonism (instant pleasure)',
      'Simplicity (easy fixes), Novelty (recent inventions), and Nostalgia (historical preservation)',
    ],
    correctIndex: 0,
    correctExplanation:
      'MacAskill argues our choices shape the far future morally when future people matter immensely (*Significance*), present interventions endure for long eras (*Persistence*), and our choices genuinely shift outcomes relative to what would happen anyway (*Contingency*).',
    teachingTakeaway:
      'Significance (scale) + Persistence (durability) + Contingency (real counterfactual pivot) = MacAskill’s longtermist triad.',
    distractorAnalysis: {
      1: {
        trapName: 'Presentist Criteria Swap',
        whyTempting: 'Sounds like common-sense ethics.',
        refutation: 'Proximity, certainty, and reciprocity are actually standard *anti-longtermist* barriers that climate/future ethicists critique.',
      },
      2: {
        trapName: 'Political/Hedonic Mismatch',
        whyTempting: 'Mixes familiar ethical vocabulary.',
        refutation: 'National borders and instant pleasure directly conflict with impartial cosmic longtermism.',
      },
      3: {
        trapName: 'Irrelevant Traits',
        whyTempting: 'Uses nice-sounding English nouns.',
        refutation: 'MacAskill explicitly organizes Chapters 1–4 around Significance, Persistence, and Contingency.',
      },
    },
  },
  {
    id: 'em-q62',
    number: 62,
    tier: 'Basic',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Bostrom Maxipok Rule',
    sourceAnchor: 'Nick Bostrom, "Existential Risk Prevention as Global Priority" (Global Policy, 2013)',
    stem: 'What rule of thumb does Nick Bostrom endorse under the name "the Maxipok Principle"?',
    options: [
      'Maximize short-term economic growth even if existential risks rise modestly',
      'Maximize the probability of an "okay outcome"—defined as avoiding existential catastrophe—above maximizing marginal expected upside',
      'Wait for complete scientific certainty before regulating any frontier bio or AI technology',
      'Eliminate all global technological innovation permanently',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bostrom proposes Maxipok ("maximize the probability of an okay outcome") as an actionable heuristic: because avoiding existential failure secures humanity’s vast potential, reducing X-risk dominates minor optimizations of non-existential utility.',
    teachingTakeaway:
      'Maxipok prioritizes avoiding irreversible ruin ("an okay outcome") over squeezing marginal gains.',
    distractorAnalysis: {
      0: {
        trapName: 'Speed-Over-Safety Inversion',
        whyTempting: 'Reflects pro-growth tech optimism.',
        refutation: 'Bostrom explicitly warns that accelerating risky tech faster than safety guarantees undermines long-term survival.',
      },
      2: {
        trapName: 'Wait-For-Proof Trap',
        whyTempting: 'Often invoked in policy paralysis.',
        refutation: 'Waiting for certainty before addressing X-risk leaves no second chances after an irreversible disaster.',
      },
      3: {
        trapName: 'Anti-Tech Luddism Error',
        whyTempting: 'Overreacts to tech risks.',
        refutation: 'Bostrom advocates *differential technological development*—accelerating protective technologies, not halting civilization.',
      },
    },
  },
  {
    id: 'em-q63',
    number: 63,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Ramsey Pure Time Discounting',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 8',
    stem: 'In John Broome’s critique of climate-economics discount rates (`r = ρ + ηg`), why do ethicists sharply distinguish `ρ` (pure time preference) from `ηg` (growth discounting)?',
    options: [
      'Because `ρ` treats future human well-being as less valuable solely due to occurring at a later date, whereas `ηg` reflects diminishing marginal benefit of extra money if future people are wealthier',
      'Because `ρ` measures carbon absorption by oceans, whereas `ηg` measures fossil fuel taxation rates',
      'Because `ηg` discriminates unfairly against elderly citizens living today, whereas `ρ` favors present youth',
      'Because `ρ` applies only to poor nations while `ηg` applies strictly to wealthy nations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Broome shows `ηg` adjusts monetary dollars based on expected future affluence (an extra dollar helps a starving person more than a future billionaire), whereas setting `ρ > 0` discounts fundamental human lives and suffering merely because of temporal distance.',
    teachingTakeaway:
      'Wealth adjustments (`ηg`) can make sense; calendar-date bigotry (`ρ > 0`) violates basic temporal impartiality.',
    distractorAnalysis: {
      1: {
        trapName: 'Biophysical Misattribution',
        whyTempting: 'Sounds like climate science notation.',
        refutation: 'The Ramsey equation is a welfare-economics social discount formula, not ocean chemistry.',
      },
      2: {
        trapName: 'Generational Age Confusion',
        whyTempting: 'Confuses "future generations" with "present youth."',
        refutation: '`ρ` concerns unborn distant generations versus present humanity, not age brackets alive today.',
      },
      3: {
        trapName: 'Geographic Mismatch',
        whyTempting: 'Climate justice tracks rich vs. poor countries.',
        refutation: 'Ramsey parameters govern *intertemporal* welfare weighting across time, not country borders alone.',
      },
    },
  },
  {
    id: 'em-q64',
    number: 64,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Burden-Sharing Principles',
    sourceAnchor: 'Simon Caney, "Climate Change and the Duties of the Advantaged" (2010)',
    stem: 'In climate justice debates, what distinguishes the "Polluter Pays Principle" (PPP) from the "Ability to Pay Principle" (ATP)?',
    options: [
      'PPP assigns mitigation costs exclusively to non-industrialized states, while ATP forces future generations to fund adaptation',
      'PPP allocates burdens strictly based on historical/causal greenhouse emissions, whereas ATP allocates costs according to agents’ current economic capacity to pay regardless of past guilt',
      'PPP bans international climate aid, whereas ATP forbids carbon taxes',
      'Both principles yield identical cost allocations across every nation and generation',
    ],
    correctIndex: 1,
    correctExplanation:
      'PPP is backward-looking and causal/fault-based ("you broke it, you fix it"), while ATP is forward-looking and capacity-based ("those able to alleviate suffering at low basic-rights cost should pay")—diverging sharply when historical polluters are deceased or impoverished.',
    teachingTakeaway:
      'PPP = backward-looking causal blame; ATP = forward-looking capacity to bear costs without sacrificing basic rights.',
    distractorAnalysis: {
      0: {
        trapName: 'Role Reversal',
        whyTempting: 'Mentions developing vs. future parties.',
        refutation: 'Neither principle targets non-industrial states or unborn victims to foot the bill.',
      },
      2: {
        trapName: 'Policy Fabrication',
        whyTempting: 'Names recognizable climate policy mechanisms.',
        refutation: 'Both PPP and ATP are normative *burden-allocation principles*, compatible with taxes or aid treaties.',
      },
      3: {
        trapName: 'Convergence Illusion',
        whyTempting: 'Rich nations historically polluted the most.',
        refutation: 'They diverge on newly wealthy low-polluters, poor historical polluters, and pre-1990 ignorant emitters.',
      },
    },
  },
  {
    id: 'em-q65',
    number: 65,
    tier: 'Basic',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'CDR vs. SRM Geoengineering',
    sourceAnchor: 'Stephen Gardiner (2011); Catriona McKinnon (2019)',
    stem: 'Why do climate ethicists draw a sharp distinction between Carbon Dioxide Removal (CDR) and Solar Radiation Management (SRM)?',
    options: [
      'CDR removes atmospheric CO₂ (addressing the underlying cause and ocean acidification), whereas SRM reflects sunlight via aerosols to mask warming while leaving CO₂ high and risking termination shock',
      'CDR operates instantaneously in the stratosphere, whereas SRM takes millions of years via tectonic weathering only',
      'SRM permanently eliminates ocean acidification, whereas CDR worsens ocean pH levels',
      'CDR requires unanimous UN treaties, whereas SRM has zero cross-border environmental effects',
    ],
    correctIndex: 0,
    correctExplanation:
      'CDR tackles the root cause by drawing down greenhouse gas concentrations, whereas SRM (e.g., stratospheric sulfate injection) merely masks surface temperature—leaving ocean acidification unresolved and risking catastrophic "termination shock" if discontinued.',
    teachingTakeaway:
      'CDR treats the CO₂ root; SRM injects fever-masking aerosols that leave ocean chemistry broken and create termination shock.',
    distractorAnalysis: {
      1: {
        trapName: 'Method Swap',
        whyTempting: 'Reverses the two acronyms.',
        refutation: 'Stratospheric speed describes *SRM*, not CDR.',
      },
      2: {
        trapName: 'Chemistry Reversal',
        whyTempting: 'Links both to ocean acidity.',
        refutation: 'Because SRM never lowers atmospheric CO₂, ocean acidification keeps worsening under SRM alone.',
      },
      3: {
        trapName: 'Risk Flip',
        whyTempting: 'Mentions unilateral deployment worries.',
        refutation: 'It is *SRM* whose low cost and global atmospheric effects create severe unilateral governance threats.',
      },
    },
  },
  {
    id: 'em-q66',
    number: 66,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Nguyen Value Capture',
    sourceAnchor: 'C. Thi Nguyen, Games: Agency as Art (2020) & "Value Capture" (2024)',
    stem: 'What phenomenon does C. Thi Nguyen diagnose under the label "Value Capture"?',
    options: [
      'Using fair market pricing to compensate creative artists accurately',
      'Replacing rich, nuanced personal or institutional values with simplified quantified external metrics (like likes, retweets, or citation counts) that hijack agency',
      'Capturing rare ecological habitats inside national parks to protect wildlife',
      'Ensuring algorithmic recommendation engines expose citizens strictly to diverse counter-arguments',
    ],
    correctIndex: 1,
    correctExplanation:
      'Value Capture happens when externalized, crisp metrics designed as institutional shortcuts (social media likes, academic h-index, Fitbit step counts) overwrite an agent’s subtler intrinsic values and reshape what they care about.',
    teachingTakeaway:
      'When scoreboards stop measuring what you care about and start dictating what you chase, Value Capture has struck.',
    distractorAnalysis: {
      0: {
        trapName: 'Positive Economic Spin',
        whyTempting: '"Value capture" sounds like business profit.',
        refutation: 'Nguyen uses the phrase strictly for *normative hijacking* by simplified metrics, not artistic royalties.',
      },
      2: {
        trapName: 'Literal Wordplay',
        whyTempting: 'Plays on "capture" + ecological value.',
        refutation: 'Nguyen analyzes social epistemology, platforms, and gamification—not wildlife reserves.',
      },
      3: {
        trapName: 'Algorithmic Cure Misreading',
        whyTempting: 'Mentions recommendation feeds.',
        refutation: 'Value Capture is a *pathology* of metric optimization, not a diverse-exposure safeguard.',
      },
    },
  },
  {
    id: 'em-q67',
    number: 67,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Conceptual Engineering Core Aim',
    sourceAnchor: 'Herman Cappelen, Fixing Language (2018); Burgess & Plunkett (2013)',
    stem: 'How does "Conceptual Engineering" differ from traditional descriptive conceptual analysis?',
    options: [
      'It studies ancient Sanskrit etymology rather than modern English vocabulary',
      'Rather than merely describing how people currently use a term, it evaluates whether existing concepts are defective and designs improved concepts we *ought* to use',
      'It replaces all natural-language concepts exclusively with binary machine code',
      'It proves that human word meanings are unchangeable Platonic essences fixed at birth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Conceptual analysis asks passively what our current concept of "truth," "marriage," or "gender" happens to be; conceptual engineering asks normatively whether our concepts are flawed (inconsistent, unjust, or imprecise) and how to revise or replace them.',
    teachingTakeaway:
      'Don’t just map the old dictionary—assess whether the concept is broken and *redesign* it.',
    distractorAnalysis: {
      0: {
        trapName: 'Philological Confusion',
        whyTempting: 'Looks at historical word origins.',
        refutation: 'Conceptual engineering is forward-looking normative/semantic design, not historical etymology.',
      },
      2: {
        trapName: 'Literal "Engineering" Error',
        whyTempting: 'Takes "engineering" as software hardware.',
        refutation: 'Conceptual engineers revise social, scientific, and moral terms across natural and formal languages.',
      },
      3: {
        trapName: 'Static Essentialism Error',
        whyTempting: 'Classic Platonist semantics.',
        refutation: 'Conceptual engineering explicitly assumes concepts can and should be altered over time.',
      },
    },
  },
  {
    id: 'em-q68',
    number: 68,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Critical Posthumanism vs. Transhumanism',
    sourceAnchor: 'Rosi Braidotti, The Posthuman (2013); Donna Haraway (2016)',
    stem: 'What cleanly distinguishes *Critical Posthumanism* (Rosi Braidotti, Donna Haraway) from technological *Transhumanism*?',
    options: [
      'Critical posthumanism seeks digital mind-uploading to extend individual life indefinitely, whereas transhumanism opposes computers',
      'Transhumanism aims to enhance human individuals beyond biological limits via tech, whereas critical posthumanism decenters human exceptionalism into multispecies and ecological entanglement (*sympoiesis*)',
      'Critical posthumanism restricts moral concern to European Enlightenment citizens, whereas transhumanism focuses on rainforest fungi',
      'Both terms are strict synonyms coined in Nick Bostrom’s 2003 simulation paper',
    ],
    correctIndex: 1,
    correctExplanation:
      'Transhumanism extends Enlightenment individualism through bio/AI enhancement ("Human 2.0"); critical posthumanism critiques Vitruvian anthropocentrism itself, emphasizing *zoe*-centered relationality and multispecies "making-with" (*sympoiesis*).',
    teachingTakeaway:
      'Transhumanism = *enhance the human ego*; Critical Posthumanism = *dismantle human supremacism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Position Swap',
        whyTempting: 'Both involve technology and the word "human."',
        refutation: 'Mind-uploading and radical life extension define *transhumanism*, not Braidotti/Haraway’s critical posthumanism.',
      },
      2: {
        trapName: 'Vitruvian Inversion',
        whyTempting: 'Mentions Enlightenment humanism and fungi.',
        refutation: 'Braidotti explicitly critiques the Vitruvian Eurocentric ideal while Haraway champions fungal/multispecies *sympoiesis*.',
      },
      3: {
        trapName: 'Synonymy Fallacy',
        whyTempting: 'Close spelling ("post-" vs. "trans-").',
        refutation: 'Braidotti and Haraway sharply criticize transhumanism as hyper-humanist technophilia.',
      },
    },
  },
  {
    id: 'em-q69',
    number: 69,
    tier: 'Basic',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Space Ethics & Planetary Protection',
    sourceAnchor: 'James S.J. Schwartz (2020); Tony Milligan (2015)',
    stem: 'In contemporary space philosophy, what primary ethical concern motivates strict "planetary protection" policies?',
    options: [
      'Protecting orbital advertising satellites from competing terrestrial radio stations',
      'Preventing forward biological contamination of potential extraterrestrial biospheres and safeguarding off-world scientific and intrinsic environmental integrity',
      'Establishing sovereign national military bases on every asteroid to privatize mineral claims quickly',
      'Ensuring Mars exploration remains reserved strictly for billionaire recreational tourism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Space ethicists like James Schwartz and Tony Milligan defend planetary protection to avoid destroying or contaminating potential alien microbial life, preserving irreplaceable scientific value and extraterrestrial environmental integrity over unchecked extractivism.',
    teachingTakeaway:
      'Planetary protection guards potential alien life and cosmic landscapes against biological contamination and frontier extractivism.',
    distractorAnalysis: {
      0: {
        trapName: 'Commercial Narrowing',
        whyTempting: 'Mentions orbital congestion.',
        refutation: 'Planetary protection specifically targets biological contamination and off-world environmental integrity, not ad rights.',
      },
      2: {
        trapName: 'Frontier Extractivism Inversion',
        whyTempting: 'Reflects private asteroid-mining ambitions.',
        refutation: 'Schwartz and Milligan argue *against* unilateral territorial privatization and premature industrial strip-mining.',
      },
      3: {
        trapName: 'Elitist Misreading',
        whyTempting: 'Rich private spaceflight dominates news.',
        refutation: 'Space ethics emphasizes common heritage and scientific equity rather than billionaire recreation.',
      },
    },
  },

  // ==================== INTERMEDIATE (Q70-Q95, 26 Qs) ====================
  {
    id: 'em-q70',
    number: 70,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Knobe & Fraser on Normative Causation',
    sourceAnchor: 'Joshua Knobe & Ben Fraser, "Causal Judgment and Moral Judgment" (2008)',
    stem: 'In Knobe and Fraser’s "Pen Case" (where a department faces a shortage after both an administrative assistant and a professor take pens, though only the professor is barred from taking them), what did ordinary judgments reveal?',
    options: [
      'People blamed both equally for causing the shortage because their physical actions were identical',
      'People judged that the professor *caused* the problem far more than the administrative assistant, showing moral/norm violations shape causal attribution itself',
      'Participants judged only the pen manufacturer caused the shortage because human intentions never affect causal verbs',
      'Subjects refused to assign causation unless the professor explicitly admitted wanting a shortage',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even though both employees performed physically identical actions equally necessary for the shortage, participants overwhelmingly attributed *causation* to the norm-violating professor—extending Knobe’s normative-entanglement thesis from intentionality to causation.',
    teachingTakeaway:
      'Normative rule-breaking alters folk *causal* judgment ("Who caused the mess?"), not just moral blame or intentionality.',
    distractorAnalysis: {
      0: {
        trapName: 'Purely Physicalist Prediction',
        whyTempting: 'Symmetrical physical actions look symmetrically causal.',
        refutation: 'Knobe & Fraser specifically proved folk causation breaks physical symmetry when one actor violates a rule.',
      },
      2: {
        trapName: 'Background-Condition Collapse',
        whyTempting: 'Manufacturing is a necessary background condition.',
        refutation: 'Folk causal selection singles out abnormal rule violations against background conditions.',
      },
      3: {
        trapName: 'Intentionality-Only Restriction',
        whyTempting: 'Conflates Knobe 2003 with Knobe & Fraser 2008.',
        refutation: 'The Pen Case holds mental intent absent while testing pure *causal* attribution.',
      },
    },
  },
  {
    id: 'em-q71',
    number: 71,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Cappelen Philosophy Without Intuitions',
    sourceAnchor: 'Herman Cappelen, Philosophy Without Intuitions (2012)',
    stem: 'Why does Herman Cappelen argue in *Philosophy Without Intuitions* that BOTH traditional intuition defenders and Negative X-Phi rest on a false premise?',
    options: [
      'Because neither group conducts neuroimaging scans during thought experiments',
      'Because canonical analytic philosophers rarely treat mysterious psychological "intuitions" as brute evidence—words like "intuitively" serve merely as conversational hedges for reasoned judgments',
      'Because empirical psychology has already solved every metaphysical problem permanently',
      'Because philosophers exclusively use deductive formal proofs without hypothetical examples',
    ],
    correctIndex: 1,
    correctExplanation:
      'Cappelen audits famous texts by Gettier, Kripke, Thomson, and Burge to contend that "method of cases" arguments rely on substantive background reasons and common ground rather than appealing to special Cartesian "intuitions," leaving Negative X-Phi attacking a myth.',
    teachingTakeaway:
      'Cappelen deflates "intuition-centrality": if philosophers don’t actually rest proofs on brute psychological hunches, debunking hunches misses the target.',
    distractorAnalysis: {
      0: {
        trapName: 'Neuroscience Substitution',
        whyTempting: 'Sounds like a methodological critique.',
        refutation: 'Cappelen conducts close *textual-linguistic* audits of philosophical arguments, not fMRI lab calls.',
      },
      2: {
        trapName: 'Scientistic Victory Error',
        whyTempting: 'Overstates empirical progress.',
        refutation: 'Cappelen defends *philosophical* argumentation, not replacing philosophy with psychology.',
      },
      3: {
        trapName: 'Hypothetical-Denial Falsehood',
        whyTempting: 'Assumes he rejects thought experiments.',
        refutation: 'Cappelen agrees philosophers use thought-experiment cases constantly—he denies those cases operate via "intuitive evidence."',
      },
    },
  },
  {
    id: 'em-q72',
    number: 72,
    tier: 'Intermediate',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Nichols & Knobe vs. Nahmias Debate',
    sourceAnchor: 'Nichols & Knobe (2007); Nahmias et al. (2007)',
    stem: 'What core interpretive disagreement separates Shaun Nichols & Joshua Knobe (2007) from Eddy Nahmias regarding why concrete criminal vignettes produce compatibilist verdicts under determinism?',
    options: [
      'Nichols & Knobe claim concrete cases evoke emotional blame that *distorts* latent incompatibilism, whereas Nahmias argues concrete cases *clarify* ordinary compatibilism by ruling out fatalistic bypassing',
      'Nichols & Knobe defend libertarian free will unconditionally, whereas Nahmias endorses hard determinism',
      'Both agree concrete stories elicit incompatibilist verdicts while abstract physics triggers compatibilism',
      'Nichols & Knobe claim folk have zero moral concepts, whereas Nahmias denies deterministic physics exists',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both observe the abstract/concrete split, yet interpret it oppositely: Nichols & Knobe diagnose affective performance bias distorting natural incompatibilism, whereas Nahmias shows abstract prompts mislead laypeople into imagining *bypassing* their own minds.',
    teachingTakeaway:
      'Same empirical split, rival explanations: Affect-bias *distortion* (Nichols & Knobe) vs. Anti-bypassing *clarity* (Nahmias).',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphysical Stance Confusion',
        whyTempting: 'Mixes X-Phi researchers with traditional metaphysicians.',
        refutation: 'Their disagreement concerns the *psychological mechanism* behind folk survey responses, not libertarian metaphysics.',
      },
      2: {
        trapName: 'Data Direction Flip',
        whyTempting: 'Gets the split backwards.',
        refutation: 'Concrete cases elicit *compatibilism*; abstract theoretical questions elicit *incompatibilism*.',
      },
      3: {
        trapName: 'Absurd Radicalism',
        whyTempting: 'Exaggerates both camps.',
        refutation: 'Neither rejects folk moral concepts or physics.',
      },
    },
  },
  {
    id: 'em-q73',
    number: 73,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi GDI Cumulative Hierarchy',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 4',
    stem: 'According to Luciano Floridi’s General Definition of Information (GDI) combined with his veridicality thesis, what exact chain of conditions upgrades raw reality into *semantic information*?',
    options: [
      'Random noise → encrypted data → persuasive advertising → viral circulation',
      'Diaphoric difference (data) → syntactically well-formed → semantically meaningful → veridical (truthful)',
      'Subjective emotion → conscious belief → social consensus → legal protection',
      'Syntactic signal → Shannon channel bandwidth → lossless zip compression → binary storage',
    ],
    correctIndex: 1,
    correctExplanation:
      'Floridi starts from *data* (a detectable lack of uniformity / *diaphora*), adds syntactic *well-formedness*, adds semantic *meaningfulness* to yield GDI information, and adds *truthfulness* (veridicality) to establish genuine semantic information.',
    teachingTakeaway:
      'GDI ladder: Difference (data) + Syntax (well-formed) + Semantics (meaningful) + Truth (veridical).',
    distractorAnalysis: {
      0: {
        trapName: 'Viral Media Cynicism',
        whyTempting: 'Reflects modern misinformation fears.',
        refutation: 'Virality and persuasion never create truthful semantic information.',
      },
      2: {
        trapName: 'Psychologistic Substitution',
        whyTempting: 'Sounds like subjective epistemology.',
        refutation: 'Semantic information doesn’t depend on private emotion or legal status.',
      },
      3: {
        trapName: 'Pure Engineering Reduction',
        whyTempting: 'Accurate CS terms.',
        refutation: 'Compression and bandwidth stay strictly syntactic, missing meaning and truth.',
      },
    },
  },
  {
    id: 'em-q74',
    number: 74,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Artificial Moral Agents Without Consciousness',
    sourceAnchor: 'Luciano Floridi & J.W. Sanders, "On the Morality of Artificial Agents" (2004)',
    stem: 'Under Floridi and Sanders’s Level-of-Abstraction framework, what three criteria qualify an AI or software entity as an accountable *Artificial Moral Agent* (AMA) without requiring human-like consciousness?',
    options: [
      'Subjective qualia, biological DNA, and legal citizenship',
      'Interactivity, autonomy, and adaptability at an explicit Level of Abstraction',
      'Natural language fluency, anthropomorphic body design, and emotional facial expressions',
      'Infinite computational memory, moral infallibility, and divine purpose',
    ],
    correctIndex: 1,
    correctExplanation:
      'Floridi and Sanders define "mind-less morality" by adopting an LoA where an entity is *interactive* (responds to environment), *autonomous* (changes state without direct external control), and *adaptive* (learns/modifies transition rules)—making it morally *accountable* even without *responsibility* (conscious guilt).',
    teachingTakeaway:
      'Interactive + Autonomous + Adaptive = Accountable AMA (mindless moral accountability without conscious guilt).',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropocentric Barrier Trap',
        whyTempting: 'Standard prerequisites for human blame.',
        refutation: 'Floridi & Sanders explicitly waive consciousness and biology to enable institutional accountability.',
      },
      2: {
        trapName: 'Cosmetic Surface Illusion',
        whyTempting: 'Human-looking chatbots fool observers.',
        refutation: 'Superficial friendliness or faces play zero role in Floridi & Sanders’s formal LoA conditions.',
      },
      3: {
        trapName: 'Unrealistic Perfection Error',
        whyTempting: 'Exaggerates AI competence.',
        refutation: 'Only fallible agents capable of good or evil actions need moral accountability.',
      },
    },
  },
  {
    id: 'em-q75',
    number: 75,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Ontological Friction & Privacy',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Ch. 12',
    stem: 'Why does Luciano Floridi introduce the concept of "ontological friction" in his theory of informational privacy?',
    options: [
      'To denote the natural resistance hindering effortless flow of personal data in the Infosphere, which digital surveillance erodes and privacy safeguards preserve',
      'To measure mechanical heat dissipation inside server data centers',
      'To critique physical books for slowing down internet dissemination',
      'To defend unrestricted commercial monetization of patient genomes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ontological friction refers to forces impeding the effortless extraction and circulation of personal information; lowering friction via pervasive ICT surveillance threatens personal identity by breaching the informational boundaries constituting who an agent is.',
    teachingTakeaway:
      'Privacy protects *ontological friction*—the informational boundary keeping "you" distinct from public scrutiny.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Physics Mistake',
        whyTempting: 'Reads "friction" thermodynamically.',
        refutation: 'Floridi uses "ontological friction" specifically for *informational accessibility*, not server heat.',
      },
      2: {
        trapName: 'Technocratic Reading',
        whyTempting: 'Assumes friction is always bad.',
        refutation: 'Floridi argues *lowering* ontological friction recklessly destroys constitutive personal privacy.',
      },
      3: {
        trapName: 'Commodification Inversion',
        whyTempting: 'Links genomes to data markets.',
        refutation: 'Floridi *opposes* pure ownership/market models of privacy because you *are* your information.',
      },
    },
  },
  {
    id: 'em-q76',
    number: 76,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Chalmers Lightweight vs. Heavyweight Existence',
    sourceAnchor: 'David J. Chalmers, "Ontological Anti-Realism" (2009)',
    stem: 'How does David Chalmers’s "ontological anti-realism" resolve everyday existence disputes like whether composite tables or numbers exist?',
    options: [
      'By denying that ordinary objects exist outside human imagination',
      'By treating ordinary existence claims as "lightweight" truths settled trivially inside conceptual frameworks once fundamental world conditions obtain, rather than deep "heavyweight" metaphysical facts',
      'By asserting that only biological organisms possess genuine ontological reality',
      'By reviving Platonic forms to justify heavyweight mathematical existence',
    ],
    correctIndex: 1,
    correctExplanation:
      'Updating Carnap’s internal/external distinction, Chalmers contends there is no absolute "heavyweight" truth-maker for ordinary existence quantifier disputes beyond pragmatic *furnishing* rules—making lightweight existence effortless given microphysical facts.',
    teachingTakeaway:
      'Chalmers: heavyweight absolute existence lacks truth-makers for ordinary objects; lightweight existence follows trivially from world-conditions + conceptual rules.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading',
        whyTempting: '"Anti-realism" sounds like denying reality.',
        refutation: 'Chalmers affirms ordinary tables exist trivially (lightweight realism)—he rejects *heavyweight* metaphysical mystery.',
      },
      2: {
        trapName: 'Bio-Organicism Import',
        whyTempting: 'Peter van Inwagen’s special composition answer.',
        refutation: 'Van Inwagen defends organicism, not Chalmers’s Carnapian ontological anti-realism.',
      },
      3: {
        trapName: 'Platonist Flip',
        whyTempting: 'Mentions numbers.',
        refutation: 'Heavyweight Platonism is exactly what Chalmers’s deflationism rejects.',
      },
    },
  },
  {
    id: 'em-q77',
    number: 77,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Thomasson Application & Coapplication Rules',
    sourceAnchor: 'Amie L. Thomasson, Ontology Made Easy (2015)',
    stem: 'In Amie Thomasson’s Easy Ontology, what dual role do "application conditions" and "coapplication conditions" of a sortal term play?',
    options: [
      'They let competent speakers verify existence empirically from trivial truths (application) and track persistence/identity (coapplication) without mysterious metaphysical posits',
      'They prove that contradictory objects like round squares can easily exist if linguists vote on them',
      'They establish that only fundamental physics quarks satisfy valid sortal criteria',
      'They replace empirical scientific observation entirely with pure dictionary introspection',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thomasson argues mastering sortal terms supplies conceptual rules determining *when* an entity counts as present (application: particles arranged cupwise → a cup exists) and *when* it counts as the same entity across time (coapplication), uniting conceptual mastery with empirical truth.',
    teachingTakeaway:
      'Sortal rules specify what would count as meeting the concept; the external world decides whether those rules are actually satisfied.',
    distractorAnalysis: {
      1: {
        trapName: 'Arbitrary Magic Trap',
        whyTempting: 'Critics allege "easy" means anything goes.',
        refutation: 'Incoherent terms (round squares) or unfulfilled terms (witches) fail empirical/conceptual application rules.',
      },
      2: {
        trapName: 'Micro-Reductionism Error',
        whyTempting: 'Mentions fundamental quarks.',
        refutation: 'Thomasson explicitly defends macroscopic tables, institutions, and artifacts against micro-nihilism.',
      },
      3: {
        trapName: 'Armchair Idealism Mistake',
        whyTempting: 'Stresses linguistic rules.',
        refutation: 'Application conditions explicitly require *empirical worldly satisfaction* alongside conceptual rules.',
      },
    },
  },
  {
    id: 'em-q78',
    number: 78,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Fine Partial vs. Full & Factive Grounding',
    sourceAnchor: 'Kit Fine, "Guide to Ground" (2012)',
    stem: 'In Kit Fine’s formal taxonomy of metaphysical grounding, how does *full* grounding differ from *partial* grounding (e.g., for a true conjunction `A ∧ B`)?',
    options: [
      'A alone *partially* grounds `A ∧ B`, whereas `A` and `B` together *fully* ground `A ∧ B`',
      '`A ∧ B` fully grounds `A`, while `A` partially grounds itself',
      'Partial grounding applies only to false propositions, whereas full grounding applies to true ones',
      'Full grounding is symmetric across conjuncts, whereas partial grounding violates transitivity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fine distinguishes *partial* ground (a contributing ground, such as `A` helping ground `A ∧ B`) from *full* ground (a sufficient explanatory ground, such as `A, B` jointly grounding `A ∧ B`), while keeping both strictly irreflexive and asymmetric.',
    teachingTakeaway:
      '`A` partially grounds `A ∧ B`; `A` and `B` jointly *fully* ground `A ∧ B`—and grounding always flows upward, never symmetrically.',
    distractorAnalysis: {
      1: {
        trapName: 'Direction & Reflexivity Violation',
        whyTempting: 'Logical entailment goes `A ∧ B ⊢ A`.',
        refutation: 'Grounding reverses logical conjunction-elimination (`A, B` explain `A ∧ B`) and is strictly *irreflexive*.',
      },
      2: {
        trapName: 'Factivity Misunderstanding',
        whyTempting: 'Fine does distinguish factive vs. non-factive ground.',
        refutation: 'Non-factive ground still links *would-be* grounds to conclusions, NOT partial vs. full distinction.',
      },
      3: {
        trapName: 'Symmetry Error',
        whyTempting: 'Confuses mutual modal covariation.',
        refutation: 'Both full and partial grounding are strictly asymmetric.',
      },
    },
  },
  {
    id: 'em-q79',
    number: 79,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers Reality+ vs. Experience Machine',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Ch. 17',
    stem: 'How does David Chalmers show that living inside high-quality multi-user Virtual Reality differs morally from plugging into Robert Nozick’s "Experience Machine"?',
    options: [
      'Nozick’s machine is permanent, passive, solitary, and deceptive, whereas multi-user VR allows authentic social connection, real skill-building, agency, and transparent awareness',
      'Nozick’s machine requires wearing heavier plastic goggles than Chalmers’s VR',
      'Chalmers admits VR eliminates real friendships just like Nozick’s machine, yet claims illusory friendships are still better',
      'Nozick endorsed virtual reality warmly while Chalmers argues against ever using VR for work or community',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers identifies four fatal flaws in Nozick’s Experience Machine—solipsism (no real other minds), passivity (pre-programmed illusion), deception, and irreversibility—all absent in transparent, shared, agency-rich multi-user virtual worlds.',
    teachingTakeaway:
      'Nozick tested *deceptive solitary hallucination*; Chalmers defends *shared transparent digital community*.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivial Hardware Contrast',
        whyTempting: 'Sounds amusingly concrete.',
        refutation: 'The divide is deeply philosophical (solipsism, deception, real agency), not headset weight.',
      },
      2: {
        trapName: 'Illusion Concession Error',
        whyTempting: 'Assumes VR friendships are fake.',
        refutation: 'Chalmers argues online/VR friendships with real human co-players are 100% real, non-illusory bonds.',
      },
      3: {
        trapName: 'Total Inversion',
        whyTempting: 'Flips both authors.',
        refutation: 'Nozick used the Experience Machine *against* hedonism; Chalmers defends Virtual Realism.',
      },
    },
  },
  {
    id: 'em-q80',
    number: 80,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Schwitzgebel & Garza AI Rights',
    sourceAnchor: 'Eric Schwitzgebel & Mara Garza, "A Defense of the Rights of Artificial Intelligences" (2015)',
    stem: 'What does Schwitzgebel and Garza’s "No-Difference Principle" assert regarding the moral status of artificial intelligences?',
    options: [
      'There is zero moral difference between turning off a pocket calculator and harming a mammal',
      'If an AI exhibits morally relevant mental capacities (like sentience or agency) matching a human’s in every relevant respect except substrate/origin, denying it equal moral status is unjustified prejudice',
      'Software engineers bear zero moral duties toward digital minds because software can always be backed up',
      'Moral status depends solely on whether an entity looks biologically cute to human observers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schwitzgebel & Garza formulate the No-Difference Principle (and *Excluded Middle Policy*): difference in origin (manufactured vs. born) or physical material (silicon vs. carbon) cannot justify unequal moral consideration when relevant mental features match.',
    teachingTakeaway:
      'Equal relevant mental capacities + different origin/substrate = unequal rights is arbitrary carbon/birth prejudice.',
    distractorAnalysis: {
      0: {
        trapName: 'Pan-Sentient Absurdity',
        whyTempting: 'Exaggerates AI inclusion.',
        refutation: 'The principle applies strictly *when relevant mental capacities match*, never to simple calculators.',
      },
      2: {
        trapName: 'Backup Fallacy',
        whyTempting: 'A common naive objection about digital copies.',
        refutation: 'Deleting or torturing a sentient mind isn’t morally erased merely because a copy exists on another hard drive.',
      },
      3: {
        trapName: 'Cuteness Bias Critique',
        whyTempting: 'Describes actual human psychology.',
        refutation: 'Schwitzgebel & Garza explicitly warn *against* anthropomorphic cuteness bias in favor of capacity-based ethics.',
      },
    },
  },
  {
    id: 'em-q81',
    number: 81,
    tier: 'Intermediate',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Bostrom Substrate Independence',
    sourceAnchor: 'Nick Bostrom (2003); David Chalmers (2022)',
    stem: 'Why is the thesis of "substrate independence" an indispensable premise in Bostrom’s Simulation Argument?',
    options: [
      'Because without substrate independence, simulated digital brains on silicon/posthuman hardware would not produce genuine conscious observers',
      'Because it proves biological brains are the *only* material capable of running computer simulations',
      'Because it guarantees every posthuman civilization will want to destroy base reality',
      'Because it shows simulated physics cannot obey thermodynamic conservation laws',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bostrom’s anthropic count requires simulated ancestor brains to house genuine conscious experiences (`N_sim`); if Searlean biological naturalism were true and silicon simulations were unconscious zombies, we could know immediately we are *not* simulated.',
    teachingTakeaway:
      'No substrate independence = simulated zombies = Bostrom’s third horn collapses automatically.',
    distractorAnalysis: {
      1: {
        trapName: 'Carbon-Only Contradiction',
        whyTempting: 'Confuses biological naturalism with substrate neutrality.',
        refutation: 'Substrate independence says consciousness does *not* require carbon biology specifically.',
      },
      2: {
        trapName: 'Motive Fabrication',
        whyTempting: 'Mentions posthuman motives.',
        refutation: 'Substrate independence is a philosophy-of-mind thesis about consciousness realization, not posthuman ethics.',
      },
      3: {
        trapName: 'Thermodynamic Non-Sequitur',
        whyTempting: 'Sounds technical.',
        refutation: 'Simulated worlds easily implement effective conservation laws at the simulated physics level.',
      },
    },
  },
  {
    id: 'em-q82',
    number: 82,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Trajectory Change vs. Speed-Up',
    sourceAnchor: 'Nick Bostrom (2003, 2013); William MacAskill (2022)',
    stem: 'Why do longtermists distinguish sharply between merely "speeding up" an inevitable technological milestone by a decade versus inducing a durable "trajectory change"?',
    options: [
      'Because speed-ups change *when* something happens briefly without altering long-run quality, whereas trajectory changes alter *what kind* of values or institutions lock in over centuries',
      'Because speeding up science always decreases existential risk automatically',
      'Because trajectory changes affect only local municipal elections for two years',
      'Because longtermists assign higher moral weight to rapid timing than to preventing extinction',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under MacAskill’s *Persistence* and *Contingency* conditions, accelerating an inevitable invention by ten years washes out over cosmic history unless the timing shift changes *which* values lock in or reduces existential catastrophe risk during a dangerous bottleneck.',
    teachingTakeaway:
      'In deep-future terms, shifting *which* institutional attractor humanity lands in matters vastly more than rushing inevitable inventions slightly earlier.',
    distractorAnalysis: {
      1: {
        trapName: 'Pro-Acceleration Fallacy',
        whyTempting: 'Growth-optimist assumption.',
        refutation: 'Rushing hazardous technologies (like unsafe AI or gain-of-function pathogens) before safety protocols can *increase* X-risk.',
      },
      2: {
        trapName: 'Scale Inversion',
        whyTempting: 'Minimizes "trajectory."',
        refutation: 'Trajectory changes specifically concern multi-century or permanent civilizational forks.',
      },
      3: {
        trapName: 'Maxipok Reversal',
        whyTempting: 'Mentions timing vs. extinction.',
        refutation: 'Bostrom’s Astronomical Waste explicitly argues reducing extinction probability outweighs small timing delays.',
      },
    },
  },
  {
    id: 'em-q83',
    number: 83,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Ord Precipice Risk Ratio',
    sourceAnchor: 'Toby Ord, The Precipice (2020), Ch. 6',
    stem: 'How does Toby Ord characterize the relative magnitude of natural versus anthropogenic existential risks over the coming century in *The Precipice*?',
    options: [
      'Natural asteroid and supervolcano risks account for over 95% of existential risk this century',
      'Natural existential risks (~1 in 10,000 per century) are roughly two orders of magnitude smaller than anthropogenic risks (~1 in 6, led by unaligned AI and engineered pandemics)',
      'Nuclear weapons pose the exact same numerical threat as alien invasion',
      'Anthropogenic existential risk has steadily fallen to near zero since 1945',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because *Homo sapiens* survived 200,000 years against background geological/cosmic perils, Ord estimates total natural century X-risk around ~0.01% (1 in 10,000), while assigning ~16% (1 in 6) cumulative century risk to human-driven technologies.',
    teachingTakeaway:
      'Nature kept us alive 200 millennia (~1-in-10,000/century); human-built AI, bio, and nukes drive ~1-in-6 risk.',
    distractorAnalysis: {
      0: {
        trapName: 'Asteroid Distraction Error',
        whyTempting: 'Asteroids dominate sci-fi movies.',
        refutation: 'Ord calculates natural risks are tiny compared to self-created technological perils.',
      },
      2: {
        trapName: 'Speculative Parity Fabrication',
        whyTempting: 'Lists recognizable risks.',
        refutation: 'Ord treats unaligned AI, bio-risk, and nuclear war systematically, not alien invasions.',
      },
      3: {
        trapName: 'Historical Complacency',
        whyTempting: 'Cold War fears faded.',
        refutation: 'Ord argues the "Precipice" *began* in 1945 and risk escalated steeply with biotech and frontier AI.',
      },
    },
  },
  {
    id: 'em-q84',
    number: 84,
    tier: 'Intermediate',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Simple vs. Complex Cluelessness',
    sourceAnchor: 'Hilary Greaves, "Cluelessness" (PAS, 2016)',
    stem: 'What distinguishes Hilary Greaves’s "simple cluelessness" from "complex cluelessness" in long-run consequentialist decision-making?',
    options: [
      'Simple cluelessness arises from symmetrical ignorance where 50/50 priors stay plausible, whereas complex cluelessness lacks any rational basis to balance chaotic positive vs. negative long-term ripples',
      'Simple cluelessness concerns math errors, whereas complex cluelessness means forgetting personal promises',
      'Simple cluelessness applies exclusively to AI alignment, whereas complex cluelessness applies to climate change',
      'Both phrases mean agents know exact probabilities but disagree on pleasure vs. duty',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *simple* cases (e.g., flipped envelope or unknown coin), symmetry rationalizes equal credences; in *complex* cases (saving a life alters future demographics endlessly), deep causal instability leaves no principled grounds for assigning precise symmetric expectations.',
    teachingTakeaway:
      'Simple = symmetric coin-flip uncertainty; Complex = deep chaotic ripple instability breaking even 50/50 symmetry.',
    distractorAnalysis: {
      1: {
        trapName: 'Everyday Definition Trap',
        whyTempting: 'Reads "cluelessness" colloquially.',
        refutation: 'Both are rigorous Bayesian/consequentialist decision-theory terms.',
      },
      2: {
        trapName: 'Domain Misassignment',
        whyTempting: 'Links both to emerging fields.',
        refutation: 'Actually, X-risk prevention is often argued to *escape* complex cluelessness via directional risk-reduction persistence.',
      },
      3: {
        trapName: 'Knowledge Assumption',
        whyTempting: 'Mentions exact probabilities.',
        refutation: 'Cluelessness specifically concerns the *absence* of grounded objective/subjective probabilities.',
      },
    },
  },
  {
    id: 'em-q85',
    number: 85,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Caney Dead Polluters & Ignorance',
    sourceAnchor: 'Simon Caney, "Climate Change and the Duties of the Advantaged" (2010)',
    stem: 'Which two decisive problems prevent a pure backward-looking "Polluter Pays Principle" (PPP) from covering all climate adaptation and mitigation costs?',
    options: [
      'Lack of fossil fuels in Europe and excessive global wind power',
      'Dead historical polluters who cannot pay, and excusable pre-1990 ignorance before scientific climate consensus stabilized',
      'High volcanic CO₂ emissions and universal climate-change denial among scientists',
      'Absolute equality of historical per-capita emissions across all countries since 1800',
    ],
    correctIndex: 1,
    correctExplanation:
      'Caney shows strict fault-based PPP leaves unpayable bills for (1) nineteenth- and early-twentieth-century emitters now dead and (2) emissions released before climate harms were reasonably foreseeable (~1990 IPCC consensus)—motivating a hybrid with Beneficiary and Ability to Pay.',
    teachingTakeaway:
      'Dead emitters + pre-1990 excusable ignorance leave an unpaid gap requiring Ability to Pay and Beneficiary Pays.',
    distractorAnalysis: {
      0: {
        trapName: 'Factually False Premise',
        whyTempting: 'Uses climate policy words.',
        refutation: 'Europe industrialized on domestic coal and neither issue relates to PPP’s moral structure.',
      },
      2: {
        trapName: 'Naturalistic Deflection',
        whyTempting: 'Classic climate-skeptic talking point.',
        refutation: 'Human fossil burning, not volcanoes, drives anthropogenic warming, and scientists reached broad consensus.',
      },
      3: {
        trapName: 'Historical Equality Fabrication',
        whyTempting: 'Suggests no asymmetry exists.',
        refutation: 'Historical cumulative emissions vary massively between industrialized nations and the Global South.',
      },
    },
  },
  {
    id: 'em-q86',
    number: 86,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Broome Private vs. Public Duties',
    sourceAnchor: 'John Broome, Climate Matters (2012), Chs. 4–5',
    stem: 'In John Broome’s *Climate Matters*, how do an ordinary individual’s *private* climate duties differ morally from *public* political duties?',
    options: [
      'Private duties require strictly zero carbon travel, whereas governments owe zero duties to foreign citizens',
      'Private duties are strict duties of *justice* not to harm others (requiring carbon offsetting), whereas public duties are broader duties of *goodness/beneficence* to lobby for collective efficiency',
      'Individuals have only charitable supererogatory wishes, while offsetting is dismissed as morally useless',
      'Both private and public duties collapse entirely unless one single drive melts an entire glacier',
    ],
    correctIndex: 1,
    correctExplanation:
      'Broome classifies personal emissions as violating a strict negative duty of *justice* not to injure others (so individuals ought to cut or reliably offset emissions), whereas pressing governments to enact carbon pricing fulfills positive *public* duties of goodness.',
    teachingTakeaway:
      'Broome: Justice says "Don’t injure strangers—offset your carbon!"; Goodness says "Push governments for systemic policy!"',
    distractorAnalysis: {
      0: {
        trapName: 'Absolutist Distortion',
        whyTempting: 'Overstates personal sacrifice.',
        refutation: 'Broome accepts genuine carbon offsetting as discharging the private no-harm duty when travel occurs.',
      },
      2: {
        trapName: 'Charitable Downgrade',
        whyTempting: 'Treats green habits as optional kindness.',
        refutation: 'Broome insists avoiding uncompensated emissions harm is a strict *duty of justice*, not optional charity.',
      },
      3: {
        trapName: 'Inefficacy Trap',
        whyTempting: 'Echoes Sinnott-Armstrong.',
        refutation: 'Broome explicitly calculates small statistical life-hours lost per ton to reject individual inefficacy.',
      },
    },
  },
  {
    id: 'em-q87',
    number: 87,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Jamieson Green Virtues',
    sourceAnchor: 'Dale Jamieson, Reason in a Dark Time (2014)',
    stem: 'Why does Dale Jamieson propose cultivating "green virtues" (like mindfulness, temperance, and respect for nature) in climate ethics alongside political action?',
    options: [
      'Because virtuous intentions automatically halt planetary warming without any energy policy',
      'Because human psychology evolved for face-to-face harms rather than global warming, and virtues sustain ethical integrity even when global policy fails to avoid tragic climate loss',
      'Because Aristotle wrote specifically about industrial coal power in the *Nicomachean Ethics*',
      'Because utilitarian calculations already motivate citizens effortlessly to abandon high-carbon habits',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recognizing that collective climate action lags tragically behind warming commitments while tiny individual sacrifices rarely stop global emissions alone, Jamieson urges character-grounded green virtues to preserve agency, reduce footprints, and anchor moral resilience.',
    teachingTakeaway:
      'Green virtues bridge the gap between numb global statistics and meaningful daily moral integrity.',
    distractorAnalysis: {
      0: {
        trapName: 'Magical Individualism Trap',
        whyTempting: 'Assumes inner virtue replaces grid transitions.',
        refutation: 'Jamieson emphasizes structural grid change too, never claiming private virtue alone halts warming.',
      },
      2: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Links green virtue to Aristotle.',
        refutation: 'Jamieson updates virtue ethics specifically for modern industrial carbon problems.',
      },
      3: {
        trapName: 'Motivational Illusion',
        whyTempting: 'Overrates rational calculus.',
        refutation: 'Jamieson’s entire diagnosis is that utilitarian calculations *fail* to trigger human moral outrage on climate.',
      },
    },
  },
  {
    id: 'em-q88',
    number: 88,
    tier: 'Intermediate',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Gardiner Theoretical Storm',
    sourceAnchor: 'Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 1',
    stem: 'Within Stephen Gardiner’s "Perfect Moral Storm," what constitutes the *theoretical* storm alongside the global and intergenerational storms?',
    options: [
      'Sudden hurricane intensification caused by warming oceans',
      'The inadequacy of our current philosophical, economic, and political theories—around non-identity, discounting, scientific uncertainty, and contingent animals/nature—to guide unprecedented planetary policy',
      'Disagreements among physicists over whether greenhouse gases absorb infrared radiation',
      'Competing legal definitions of municipal zoning laws in coastal towns',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gardiner’s third ("theoretical") storm exposes severe conceptual gaps in prevailing frameworks—cost-benefit discounting, Parfit’s Non-Identity Problem, uncertainty rules, and non-human justice—making it deceptively easy for self-serving actors to rationalize inaction.',
    teachingTakeaway:
      'Three storms: Global (spatial dispersion) + Intergenerational (temporal buck-passing) + Theoretical (underdeveloped ethical/economic tools).',
    distractorAnalysis: {
      0: {
        trapName: 'Meteorological Literalism',
        whyTempting: '"Storm" means literal hurricane.',
        refutation: 'Gardiner uses "storm" metaphorically for converging structural ethical obstacles.',
      },
      2: {
        trapName: 'Fake Scientific Doubt',
        whyTempting: 'Tries to paint physics as confused.',
        refutation: 'Gardiner takes radiative climate science as settled; the theoretical deficit lies in *ethics and decision theory*.',
      },
      3: {
        trapName: 'Trivial Scale Misreading',
        whyTempting: 'Coastal towns face warming.',
        refutation: 'Local zoning is far narrower than Gardiner’s macro-ethical theoretical crisis.',
      },
    },
  },
  {
    id: 'em-q89',
    number: 89,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Nguyen Epistemic Vigilance vs. Echo Chamber',
    sourceAnchor: 'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (2020), §3',
    stem: 'How does C. Thi Nguyen distinguish healthy *epistemic vigilance* (refusing to trust propaganda outlets) from being trapped inside an *echo chamber*?',
    options: [
      'Epistemic vigilance filters specific sources proportionally based on track record while staying open to independent corroboration, whereas an echo chamber pre-emptively discredits *all* outsiders indiscriminately',
      'Epistemic vigilance trusts every anonymous social-media post unconditionally',
      'Echo chambers only occur inside academic science journals, whereas vigilance applies to politics',
      'There is no structural difference; both are simply subjective insults for disagreeing communities',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nguyen emphasizes that rational thinkers *must* screen unreliable sources (*epistemic vigilance*); the pathology of an echo chamber is installing an insulated belief architecture that labels *all* non-members maliciously untrustworthy, insulating insiders against independent correction.',
    teachingTakeaway:
      'Selective track-record filtering = vigilance; blanket pre-discrediting of every outsider = echo chamber.',
    distractorAnalysis: {
      1: {
        trapName: 'Gullibility Inversion',
        whyTempting: 'Contrasts openness vs. suspicion.',
        refutation: 'Vigilance means *guarded, selective* trust—not naive credulity.',
      },
      2: {
        trapName: 'Domain Fabrication',
        whyTempting: 'Contrasts science vs. politics.',
        refutation: 'Echo chambers and epistemic vigilance both occur across politics, media, cults, and subcultures.',
      },
      3: {
        trapName: 'Cynical Relativism',
        whyTempting: 'Claims "echo chamber" is purely pejorative.',
        refutation: 'Nguyen defines echo chambers rigorously by structural *trust-discrediting mechanisms*, not mere disagreement.',
      },
    },
  },
  {
    id: 'em-q90',
    number: 90,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haslanger Three Inquiry Projects',
    sourceAnchor: 'Sally Haslanger, "Gender and Race: (What) Are They?" (2000)',
    stem: 'In Sally Haslanger’s threefold methodological classification, how does an *ameliorative* inquiry into gender or race differ from *conceptual* and *descriptive* inquiries?',
    options: [
      'Conceptual maps intuitive folk usage and descriptive maps objective kinds our current terms pick out, whereas ameliorative asks what legitimate political/social purpose the concept *ought* to serve',
      'Ameliorative inquiry refuses any contact with empirical sociology, relying strictly on Greek etymology',
      'Descriptive inquiry invents new activist slogans, while ameliorative inquiry reports dictionary definitions passively',
      'Conceptual inquiry studies political power exclusively, whereas ameliorative inquiry restricts itself to DNA genetics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Haslanger distinguishes (1) conceptual projects (probing our ordinary cognitive concepts), (2) descriptive projects (identifying real social/natural clusters tracked by current usage), and (3) ameliorative projects (engineering concepts tailored to advance justice and unmask hierarchy).',
    teachingTakeaway:
      'Conceptual = *what do we think?* Descriptive = *what kinds exist?* Ameliorative = *what concept should we adopt for justice?*',
    distractorAnalysis: {
      1: {
        trapName: 'Sociology-Denial Mistake',
        whyTempting: 'Thinks normative = anti-empirical.',
        refutation: 'Haslanger’s ameliorative definitions explicitly rely on empirical sociology of structural hierarchy.',
      },
      2: {
        trapName: 'Exact Definition Swap',
        whyTempting: 'Reverses passive vs. constructive roles.',
        refutation: 'Dictionary reporting belongs to conceptual/lexical mapping, whereas amelioration redesigns terms normatively.',
      },
      3: {
        trapName: 'Biological Reduction Error',
        whyTempting: 'Mentions genetics and race.',
        refutation: 'Haslanger treats race and gender as hierarchical social-structural positions, not genetic essences.',
      },
    },
  },
  {
    id: 'em-q91',
    number: 91,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Metalinguistic Negotiation',
    sourceAnchor: 'David Plunkett & Tim Sundell, "Disagreement and the Semantics of Normative and Evaluative Terms" (2013)',
    stem: 'What makes a disagreement like "Secretariat is / is not an athlete" or "Waterboarding is / is not torture" a *metalinguistic negotiation* rather than a trivial verbal confusion?',
    options: [
      'Both speakers misunderstand standard English spelling rules',
      'Even when speakers agree on all underlying empirical facts, they use the contested term expressively to advocate which meaning *ought* to govern shared moral, legal, or cultural practices',
      'The speakers have zero real disagreement and instantly drop the conversation once meanings are clarified',
      'One speaker always knows secret metaphysical truths inaccessible to public observation',
    ],
    correctIndex: 1,
    correctExplanation:
      'Plunkett & Sundell show that disputes surviving full factual agreement need not be pointless verbal accidents: speakers negotiate *normatively* over how a high-stakes word (athlete, person, torture, planet) ought to be deployed in practice.',
    teachingTakeaway:
      'Same empirical facts + fierce normative dispute over word boundaries = *metalinguistic negotiation* (serious conceptual ethics, not trivial quibbling).',
    distractorAnalysis: {
      0: {
        trapName: 'Grammar Trivialization',
        whyTempting: 'Reads "linguistic" literally.',
        refutation: 'Spelling isn’t at stake—moral, legal, or cultural boundary-setting is.',
      },
      2: {
        trapName: 'Chalmers Verbal-Dispute Collapse',
        whyTempting: 'Traditional verbal disputes dissolve when words are clarified.',
        refutation: 'Plunkett & Sundell specifically distinguish *substantive* metalinguistic negotiations from pointless verbal confusions.',
      },
      3: {
        trapName: 'Mystery Metaphysics Import',
        whyTempting: 'Treats concepts as hidden essences.',
        refutation: 'Negotiations hinge on *normative choices* about concept use, not secret Platonic essences.',
      },
    },
  },
  {
    id: 'em-q92',
    number: 92,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Zoopolis Three Animal Categories',
    sourceAnchor: 'Sue Donaldson & Will Kymlicka, Zoopolis: A Political Theory of Animal Rights (2011)',
    stem: 'How do Sue Donaldson and Will Kymlicka partition non-human animals’ political standing in their multispecies citizenship model (*Zoopolis*)?',
    options: [
      'Domesticated animals as equal *co-citizens*, liminal wild urban animals as *denizens*, and independent wilderness animals as separate *sovereign communities*',
      'Domesticated pets as private disposable property, farm animals as corporate inventory, and wild animals as state resources',
      'All species combined into a single voting parliament with mandatory human-language ballots',
      'Only endangered mammals receive moral protection while domesticated animals lose legal rights',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowing political-citizenship categories, *Zoopolis* grants domesticated animals (integrated into mixed human-animal communities) *co-citizen* duties of care, urban/liminal species (squirrels, pigeons) *denizen* residency rights, and remote wild habitats *sovereign* non-interference.',
    teachingTakeaway:
      'Zoopolis maps 3 political statuses: Domesticated = Co-Citizens; Liminal Urban = Denizens; Wild = Sovereign Communities.',
    distractorAnalysis: {
      1: {
        trapName: 'Status Quo Property Trap',
        whyTempting: 'Describes existing legal ownership.',
        refutation: '*Zoopolis* explicitly aims to abolish animal chattel property status.',
      },
      2: {
        trapName: 'Ballot Caricature',
        whyTempting: 'Mocks "animal citizenship."',
        refutation: 'Citizenship centers on trust-based political representation, shared membership, and agency—not literal ballot-marking.',
      },
      3: {
        trapName: 'Wild-Only Bias',
        whyTempting: 'Environmentalists sometimes neglect domestic species.',
        refutation: 'Donaldson & Kymlicka insist domesticated co-citizens hold intense positive relational entitlements.',
      },
    },
  },
  {
    id: 'em-q93',
    number: 93,
    tier: 'Intermediate',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Nussbaum Multispecies Capabilities',
    sourceAnchor: 'Martha C. Nussbaum, Justice for Animals (2022)',
    stem: 'How does Martha Nussbaum’s *Capabilities Approach* in *Justice for Animals* determine what non-human creatures are owed as a matter of justice?',
    options: [
      'By ranking species strictly on how closely their intelligence mirrors adult human IQ tests',
      'By evaluating each sentient animal against its own species-characteristic form of life and flourishing opportunities (health, play, bodily integrity, habitat)',
      'By summing global aggregate pleasure regardless of severe harm to individual animals',
      'By restricting justice strictly to animals capable of signing reciprocal social contracts',
    ],
    correctIndex: 1,
    correctExplanation:
      'Nussbaum rejects both contractarianism (which excludes non-rational animals) and anthropocentric IQ ladders, anchoring justice in each sentient creature’s own characteristic *capabilities* to strive and flourish—supported by empirical ethology.',
    teachingTakeaway:
      'Don’t measure a whale or crow on a human IQ ladder—measure justice by each sentient creature’s *species-specific capabilities* to flourish.',
    distractorAnalysis: {
      0: {
        trapName: 'Scala Naturae Bias',
        whyTempting: 'Common folk assumption about animal value.',
        refutation: 'Nussbaum vehemently rejects "human-likeness" hierarchies in favor of distinct species flourishing.',
      },
      2: {
        trapName: 'Utilitarian Collapse',
        whyTempting: 'Peter Singer’s animal liberation approach.',
        refutation: 'Nussbaum’s Capabilities Approach defends threshold non-tradeable *rights of justice* for individuals, unlike aggregative utilitarianism.',
      },
      3: {
        trapName: 'Rawlsian Exclusion Trap',
        whyTempting: 'Classical social contract limits.',
        refutation: 'Nussbaum explicitly critiques Rawlsian mutual-advantage contractarianism for excluding non-human animals and disabled humans.',
      },
    },
  },
  {
    id: 'em-q94',
    number: 94,
    tier: 'Intermediate',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Meta-Grounding Core Question',
    sourceAnchor: 'Karen Bennett (2011); Louis deRosset (2013); Shamik Dasgupta (2014)',
    stem: 'What foundational puzzle drives the contemporary "meta-grounding" literature initiated by Karen Bennett, Louis deRosset, and Shamik Dasgupta?',
    options: [
      'If fundamental reality consists solely of ungrounded facts, what (if anything) *grounds* true grounding claims themselves, such as `[A grounds B]`?',
      'Which geological minerals best anchor skyscraper foundations against tectonic shifts?',
      'Whether modal logic allows more than three existential quantifiers inside a single sentence',
      'How to compute monetary value in environmental cost-benefit models',
    ],
    correctIndex: 0,
    correctExplanation:
      'If grounding facts (`[A grounds B]`) are themselves derivative rather than fundamental, something must ground them (e.g., Bennett/deRosset’s "upward anti-primitivism": `A` grounds `[A grounds B]`, or Dasgupta’s autonomous essence facts)—avoiding bloated fundamental rules.',
    teachingTakeaway:
      'Meta-grounding asks: if fundamental ontology excludes chairs, does it still contain `[particles ground chairs]`—or what grounds *that*?',
    distractorAnalysis: {
      1: {
        trapName: 'Engineering Pun',
        whyTempting: 'Literal sense of "grounding."',
        refutation: 'Metaphysical grounding concerns non-causal constitutive dependence, not civil engineering.',
      },
      2: {
        trapName: 'Quantifier Distractor',
        whyTempting: 'Sounds metametaphysical.',
        refutation: 'Quantifier count has nothing to do with meta-grounding regress.',
      },
      3: {
        trapName: 'Economics Shift',
        whyTempting: 'Cost-benefit appears in climate ethics.',
        refutation: 'Meta-grounding sits squarely inside formal metametaphysics.',
      },
    },
  },
  {
    id: 'em-q95',
    number: 95,
    tier: 'Intermediate',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Informational Structural Realism',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 15',
    stem: 'How does Floridi’s "Informational Structural Realism" (ISR) reconcile realism about an external world with constructivism about human conceptual models?',
    options: [
      'By holding that reality sends mind-independent structural constraints ("affordances"), while any concrete ontology we describe depends on the observer’s explicit Level of Abstraction',
      'By claiming humans literally hallucinate physical constants through collective social agreements',
      'By asserting that classical Newtonian billiard-ball atoms are directly visible without conceptual lenses',
      'By reducing all physics to pure ungrounded subjective poetry',
    ],
    correctIndex: 0,
    correctExplanation:
      'ISR splits the difference between naive direct realism and radical anti-realist constructivism: reality consists mind-independently of structural informational constraints (*dedomena*), yet objects become ontologically individuated and modeled only relative to an explicit LoA.',
    teachingTakeaway:
      'Reality constrains us objectively (structural realism), yet every portrait requires picking a lens (Level of Abstraction).',
    distractorAnalysis: {
      1: {
        trapName: 'Radical Relativism Confusion',
        whyTempting: 'LoA-dependence sounds relativistic.',
        refutation: 'Floridi emphasizes reality *resists* false models through structural constraints.',
      },
      2: {
        trapName: 'Naive Atomism Trap',
        whyTempting: 'Classic scientific realism image.',
        refutation: 'Structural realism rejects unknowable "bare thing-in-itself" substances behind structural relations.',
      },
      3: {
        trapName: 'Postmodern Caricature',
        whyTempting: 'Anti-realist exaggeration.',
        refutation: 'Floridi builds ISR directly on mathematical science and formal computer modeling.',
      },
    },
  },

  // ==================== ADVANCED (Q96-Q124, first 5 here: Q96-Q100) ====================
  {
    id: 'em-q96',
    number: 96,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'PhD Delay & Rationalization',
    sourceAnchor: 'Eric Schwitzgebel & Fiery Cushman, Cognition (2015)',
    stem: 'When Schwitzgebel and Cushman (2015) tested whether forcing professional philosophers to pause and reflect carefully would eliminate order/framing effects on moral dilemmas, what did they discover?',
    options: [
      'A mandatory reflection delay eliminated framing bias completely among tenure-track ethicists',
      'Order biases persisted robustly despite forced deliberation—and expert training appeared primarily to amplify post-hoc rationalization for the biased first impression',
      'Only laypeople showed post-hoc rationalization, while philosophers abandoned their biased initial judgments uniformly',
      'Forced reflection inverted moral judgments into pure nihilism across every demographic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even after adding forced delay prompts and explicit reflection cues in their 2015 follow-up, Schwitzgebel & Cushman found professional philosophers remained vulnerable to scenario-order and Switch/Footbridge framing biases, defending biased verdicts with articulated principles afterward.',
    teachingTakeaway:
      'Slow reflection alone doesn’t erase framing bias in experts—high intelligence often rationalizes first impressions more eloquently.',
    distractorAnalysis: {
      0: {
        trapName: 'System-2 Optimism Bias',
        whyTempting: 'Standard "slow thinking fixes fast bias" assumption.',
        refutation: 'The 2015 study specifically refuted the hypothesis that simple deliberation wipes out expert order bias.',
      },
      2: {
        trapName: 'Expert Superiority Assumption',
        whyTempting: 'Expects training to prevent rationalization.',
        refutation: 'Philosophers actually excelled at aligning general principle ratings post-hoc to fit biased case orders.',
      },
      3: {
        trapName: 'Nihilism Fabrication',
        whyTempting: 'Dramatic exaggeration.',
        refutation: 'Participants retained strong moral convictions—just systematically shifted by presentation order.',
      },
    },
  },
  {
    id: 'em-q97',
    number: 97,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'X-Phi Replication Nuances',
    sourceAnchor: 'Seyedsayamdost (2015); Nagel, Juan & Mar (2013); Machery et al. (2017)',
    stem: 'How did subsequent large-scale replication research nuance the early 2001/2004 Negative X-Phi findings regarding cross-cultural intuitions?',
    options: [
      'All cross-cultural variation disappeared totally, proving Eastern and Western samples agree 100% on every philosophical thought experiment',
      'Early Gettier cross-cultural splits proved fragile or mixed under larger replications, whereas cross-cultural variation on Kripkean semantic reference (Gödel/Schmidt) replicated robustly across languages',
      'Replications showed American undergraduates actually prefer descriptivism while East Asian samples are unanimously causal-historical',
      'Replication teams banned experimental philosophy journals for violating empirical statistical standards',
    ],
    correctIndex: 1,
    correctExplanation:
      'Methodological self-audits (e.g., Nagel et al. 2013; Seyedsayamdost 2015) failed to replicate Weinberg et al.’s early Gettier cultural difference cleanly, whereas Machery, Stich et al. (2017) confirmed robust cross-cultural semantic variance on Gödel/Schmidt across dozens of countries.',
    teachingTakeaway:
      'Nuanced X-Phi mastery separates fragile early Gettier cultural studies from robust, replicated semantic reference asymmetries.',
    distractorAnalysis: {
      0: {
        trapName: 'All-Clear Overreaction',
        whyTempting: 'Armchair defenders hoped all X-Phi results failed.',
        refutation: 'Semantic reference variance, Knobe effects, and PhD order biases replicated cleanly.',
      },
      2: {
        trapName: 'Directional Flip',
        whyTempting: 'Reverses Machery’s actual data.',
        refutation: 'Machery et al. consistently observed higher causal-historical verdicts in Western than East Asian samples.',
      },
      3: {
        trapName: 'Fabricated Ban',
        whyTempting: 'Exaggerates replication crisis debates.',
        refutation: 'X-Phi voluntarily adopted pre-registration and multi-site replications, strengthening its scientific standing.',
      },
    },
  },
  {
    id: 'em-q98',
    number: 98,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Accounted Information vs. JTB',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Chs. 10–12',
    stem: 'How does Luciano Floridi’s information-theoretic analysis of knowledge resolve "the logical unsolvability of the Gettier problem"?',
    options: [
      'By rejecting external truth entirely so justified false beliefs still count as knowledge',
      'By building knowledge out of already-veridical semantic information backed by an interconnected "account" (explanatory network of mutual informational relations) rather than patched belief-conditions',
      'By defining knowledge strictly as the number of Shannon bits stored in neural synapses',
      'By arguing Gettier cases cannot exist in the real world because human senses are infallible',
    ],
    correctIndex: 1,
    correctExplanation:
      'Floridi contends traditional epistemic triads (`J + T + B`) fail because truth and justification remain disconnected, inviting epistemic luck; starting instead from *veridical semantic information* embedded inside a coherent web of *relevant accounts* explains *why* the information holds.',
    teachingTakeaway:
      'Replace `Justified + True + Belief` with `Veridical Semantic Information + Explanatory Network Account`.',
    distractorAnalysis: {
      0: {
        trapName: 'Factivity Denial Error',
        whyTempting: 'Tries to simplify knowledge.',
        refutation: 'Floridi’s veridicality thesis insists truth is constitutive of semantic information itself.',
      },
      2: {
        trapName: 'Shannon Bit Reduction',
        whyTempting: 'Mixes Shannon with Floridi.',
        refutation: 'Syntactic bits alone never produce accounted semantic knowledge.',
      },
      3: {
        trapName: 'Infallibility Illusion',
        whyTempting: 'Claims Gettier luck isn’t real.',
        refutation: 'Floridi argues Gettier problems are real and *unsolvable* precisely inside the flawed JTB architecture.',
      },
    },
  },
  {
    id: 'em-q99',
    number: 99,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Sider Purity Against Grounding',
    sourceAnchor: 'Theodore Sider, Writing the Book of the World (2011), §8.2',
    stem: 'Why does Theodore Sider reject primitive "Big-G Grounding" in Chapter 8 of *Writing the Book of the World* despite sharing heavyweight metaphysical realism with Fine and Schaffer?',
    options: [
      'Because Sider’s *Purity* principle forbids non-fundamental derivative vocabulary (like "city" or "smile") from appearing inside fundamental metaphysical truths—whereas grounding claims mix fundamental and derivative terms',
      'Because Sider believes nothing exists except Platonic numbers',
      'Because Sider adopts Eli Hirsch’s quantifier variance and denies any language carves reality’s joints',
      'Because grounding violates classical Modus Ponens in propositional logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sider insists fundamental reality obeys **Purity**: fundamental facts contain *only* fundamental notions. Since `[Particles ground cities]` relates fundamental physics to non-fundamental "cities," grounding violates Purity; Sider replaces it with *metaphysical semantics* linking ordinary talk to fundamental truth-conditions.',
    teachingTakeaway:
      'Sider’s *Purity* rule bans non-fundamental words ("tables," "cities") from fundamental truths—splitting him sharply from Fine/Schaffer.',
    distractorAnalysis: {
      1: {
        trapName: 'Platonist Caricature',
        whyTempting: 'Sider emphasizes logical quantifiers.',
        refutation: 'Sider is a physicalist/structuralist about fundamental reality, not a Platonic number-monist.',
      },
      2: {
        trapName: 'Deflationist Mismatch',
        whyTempting: 'Hirsch and Sider debate directly.',
        refutation: 'Sider is Hirsch’s fiercest *heavyweight* opponent, defending joint-carving Ontologese.',
      },
      3: {
        trapName: 'Logical Validity Error',
        whyTempting: 'Grounding has unusual hyperintensional rules.',
        refutation: 'Grounding obeys standard propositional logic; Sider’s objection is specifically *Purity* and ideational parsimony.',
      },
    },
  },
  {
    id: 'em-q100',
    number: 100,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Grounding Unionism vs. Separatism',
    sourceAnchor: 'Michael J. Raven (2015); Kit Fine (2012); Jonathan Schaffer (2012)',
    stem: 'In contemporary metametaphysics, what distinguishes "Unionism" from "Separatism" regarding the nature of metaphysical grounding?',
    options: [
      'Unionists identify grounding directly as a form of *metaphysical explanation*, whereas Separatists treat grounding as a worldly determination relation (like causation) that *backs* explanation without being explanation itself',
      'Unionists unite all tables into one physical object, whereas Separatists accept mereological nihilism',
      'Unionists study American political federalism, whereas Separatists defend regional secession',
      'Separatists claim grounding is symmetric, whereas Unionists deny asymmetry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parallel to debates over causation vs. causal explanation, **Unionists** (Fine, Dasgupta, Litland) treat grounding itself as constitutive explanatory linkage, whereas **Separatists** (Schaffer, Audi, Koslicki) separate worldly grounding relations from epistemic/explanatory representations.',
    teachingTakeaway:
      'Unionism: Grounding = Metaphysical Explanation; Separatism: Grounding = Worldly Determination Relation backing explanation.',
    distractorAnalysis: {
      1: {
        trapName: 'Composition Confusion',
        whyTempting: '"Union" sounds like mereological fusion.',
        refutation: 'Unionism vs. Separatism concerns explanation vs. worldly dependence, not part-whole fusions.',
      },
      2: {
        trapName: 'Political Pun',
        whyTempting: 'Literal political terminology.',
        refutation: 'Zero connection to political secession.',
      },
      3: {
        trapName: 'Symmetry Fabrication',
        whyTempting: 'Tries to distinguish via logical properties.',
        refutation: 'Both Unionists and Separatists treat grounding as irreflexive and asymmetric.',
      },
    },
  },
  {
    id: 'em-q101',
    number: 101,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Upward Anti-Primitivism in Meta-Grounding',
    sourceAnchor: 'Karen Bennett (2011); Louis deRosset, "Grounding Explanations" (Philosophers’ Imprint, 2013)',
    stem: 'How do Karen Bennett and Louis deRosset answer the meta-grounding question ("What grounds `[A grounds B]`?") via "upward anti-primitivism"?',
    options: [
      'By holding that grounding facts are utterly brute axioms sitting fundamentally alongside quarks',
      'By abandoning grounding entirely in favor of Humean empirical regularity',
      'By proposing that whenever `A` grounds `B`, `A` *itself* grounds the relational fact `[A grounds B]`—preventing fundamental reality from bloating with bridge facts',
      'By proving that `[A grounds B]` is grounded symmetrically by `B` alone',
    ],
    correctIndex: 2,
    correctExplanation:
      'To keep derivative grounding facts ("electron spins ground this chair") out of reality’s fundamental base, Bennett and deRosset defend upward anti-primitivism: the very same base fact `A` that grounds `B` also grounds `[A grounds B]`, avoiding infinite new fundamental rules.',
    teachingTakeaway:
      'Bennett/deRosset: if `A` grounds `B`, then `A` itself grounds `[A grounds B]`—keeping the fundamental base lean.',
    distractorAnalysis: {
      0: {
        trapName: 'Fundamental Primitivism',
        whyTempting: 'Describes the rival primitivist position.',
        refutation: 'Upward *anti-primitivism* specifically avoids adding grounding links to fundamental reality.',
      },
      1: {
        trapName: 'Humean Elimination',
        whyTempting: 'Skeptical exit.',
        refutation: 'Bennett and deRosset preserve full grounding metaphysics.',
      },
      3: {
        trapName: 'Direction Reversal',
        whyTempting: 'Mixes up upward vs. downward.',
        refutation: 'Grounds flow from fundamental `A` upward, never from derivative `B`.',
      },
    },
  },
  {
    id: 'em-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Dasgupta Autonomous Essence Facts',
    sourceAnchor: 'Shamik Dasgupta, "The Possibility of Physicalism" (Journal of Philosophy, 2014)',
    stem: 'Why does Shamik Dasgupta introduce the category of "autonomous" facts (facts *apt for being grounded* yet lacking any ground) in his rationalist solution to meta-grounding?',
    options: [
      'To claim physical atoms lack any physical laws whatsoever',
      'To equate fundamental grounding with human linguistic convention exclusively',
      'To distinguish *substantive* ungrounded physical bases from *autonomous essence facts* (like what it is to be water or conscious)—arguing essence facts explain bridge-grounding without counting as extra physicalist failures',
      'To show that mathematical contradictions ground empirical observations',
    ],
    correctIndex: 2,
    correctExplanation:
      'Dasgupta’s "Rationalism about Ground" splits ungrounded facts into *substantive* base facts (needing grounding if non-fundamental) and *autonomous* facts of essence (analogous to definitions: "water’s essence is H₂O") that aren’t brute mysteries yet require no further ground.',
    teachingTakeaway:
      'Dasgupta separates *substantive* facts (needing ground) from *autonomous essence* facts (explaining *why* `A` grounds `B`).',
    distractorAnalysis: {
      0: {
        trapName: 'Lawlessness Distortion',
        whyTempting: 'Reads "autonomous" as lawless.',
        refutation: 'Autonomous facts are essentialist grounding bridges, not physics-denial.',
      },
      1: {
        trapName: 'Conventionalist Collapse',
        whyTempting: 'Reminds learners of Carnap.',
        refutation: 'Dasgupta invokes *real mind-independent essences* (Finean), not verbal conventions.',
      },
      3: {
        trapName: 'Paraconsistent Confusion',
        whyTempting: 'Mixes logic suites.',
        refutation: 'Dasgupta works squarely within classical rationalist metametaphysics.',
      },
    },
  },
  {
    id: 'em-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Metaphysical Coherentism vs. Foundationalism',
    sourceAnchor: 'Tuomas Tahko (2015); Naomi Thompson (2016); Matteo Morganti (2018)',
    stem: 'What distinguishes *Metaphysical Coherentism* from *Metaphysical Infinitism* as rivals to *Metaphysical Foundationalism*?',
    options: [
      'Both assert reality bottoms out in indivisible Democritean atoms',
      'Infinitism allows grounding chains to descend infinitely without bottom, whereas Coherentism relaxes strict asymmetry/irreflexivity to permit holistic mutual grounding webs',
      'Coherentism forbids any two facts from interacting causally',
      'Infinitism restricts metaphysics strictly to infinite sets of integers',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both reject the Foundationalist axiom that reality terminates in an ungrounded rock-bottom layer: Infinitism preserves strict asymmetry along infinite descending chains, while Metaphysical Coherentism models reality as an interconnected holistic web of mutual ontological dependence.',
    teachingTakeaway:
      'Foundationalism = *bottom layer*; Infinitism = *endless ladder downward*; Coherentism = *mutually supporting holistic web*.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Misread',
        whyTempting: 'Familiar atomist baseline.',
        refutation: 'Indivisible atoms exemplify *Foundationalism*, rejected by both rivals.',
      },
      2: {
        trapName: 'Causal Non-Sequitur',
        whyTempting: 'Misreads holistic dependence.',
        refutation: 'Coherentism emphasizes *maximal* interconnection, not isolation.',
      },
      3: {
        trapName: 'Mathematical Reduction',
        whyTempting: 'Focuses on "infinite."',
        refutation: 'Metaphysical infinitism addresses ontological dependence chains across material/abstract reality.',
      },
    },
  },
  {
    id: 'em-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Knobe 2010 Normative Baselines',
    sourceAnchor: 'Joshua Knobe, "Person as Scientist, Person as Moralist" (BBS, 2010)',
    stem: 'Why does Joshua Knobe challenge the classic two-stage cognitive model ("first detect neutral facts like a scientist, then pass moral judgment afterward") in his 2010 BBS synthesis?',
    options: [
      'Because empirical studies show human speakers ignore factual evidence completely during science experiments',
      'Because evaluative moral baselines enter *internally* into computing supposedly neutral concepts like causation, intentional action, freedom, and "doing vs. allowing"',
      'Because moral philosophers secretly run all cognitive science laboratories',
      'Because moral evaluations occur only hours after deliberate conscious reflection',
    ],
    correctIndex: 1,
    correctExplanation:
      'Synthesizing studies across intentionality, causation, *in order to*, and freedom, Knobe demonstrates that moral considerations directly determine which counterfactual alternatives people deem relevant when computing core explanatory concepts—dissolving any clean wall between "scientific fact" and "moralist evaluation."',
    teachingTakeaway:
      'We aren’t pure scientists first and judges second: moral baselines help select which counterfactuals drive ordinary causal and intentional judgments.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationalist Overclaim',
        whyTempting: 'Exaggerates bias claims.',
        refutation: 'Knobe shows moral defaults *organize* counterfactual selection coherently—not that people ignore empirical facts.',
      },
      2: {
        trapName: 'Institutional Fantasy',
        whyTempting: 'Literal take on "Moralist."',
        refutation: 'Metaphor describes internal cognitive architecture, not lab governance.',
      },
      3: {
        trapName: 'Slow-Deliberation Error',
        whyTempting: 'Assumes values enter late.',
        refutation: 'Knobe proves evaluative defaults operate rapidly and automatically inside initial concept application.',
      },
    },
  },
  {
    id: 'em-q105',
    number: 105,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Weinberg Epistemic Hopelessness Objection',
    sourceAnchor: 'Jonathan Weinberg, "How to Challenge Intuitions Empirically Without Risking Skepticism" (Midwest Studies, 2007)',
    stem: 'How does Jonathan Weinberg answer the charge that Negative X-Phi’s attack on armchair intuitions collapses into self-defeating global skepticism ("how do you trust your own statistical intuitions?")?',
    options: [
      'By rejecting empirical statistics altogether and adopting mysticism',
      'By claiming only physics experiments—never surveys—possess epistemic justification',
      'By distinguishing fragile, uncalibrated *armchair case-intuitions* (lacking external error-correction) from *epistemically calibrated empirical and mathematical practices* checked by replication and cross-validation',
      'By conceding total Pyrrhonian skepticism about both philosophy and statistics',
    ],
    correctIndex: 2,
    correctExplanation:
      'Weinberg labels empirical calibration "hopefulness": scientific measurements, experimental statistics, and even logic checks carry robust error-detection and independent cross-verification mechanisms—whereas uncalibrated armchair case intuitions over bizarre twins/swampmen lack reliable error-checking.',
    teachingTakeaway:
      'Debunking uncalibrated thought-experiment hunches doesn’t sink science—science builds independent calibration checks that armchair intuitions lack.',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical Absurdity',
        whyTempting: 'Strawman escape.',
        refutation: 'Weinberg champions scientific *calibration*, the exact opposite of mysticism.',
      },
      1: {
        trapName: 'Discipline Bias',
        whyTempting: 'Overstates physics prestige.',
        refutation: 'Weinberg explicitly uses psychological survey methods rigorously calibrated by statistics.',
      },
      3: {
        trapName: 'Self-Refutation Concession',
        whyTempting: 'Standard anti-X-Phi tu quoque objection.',
        refutation: 'Weinberg’s 2007 paper was written specifically to *defeat* this self-refutation charge via calibration theory.',
      },
    },
  },
  {
    id: 'em-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Scarantino & Piccinini Against Veridicality',
    sourceAnchor: 'Andrea Scarantino & Gualtiero Piccinini, "Information Without Truth" (Metaphilosophy, 2010)',
    stem: 'Why do Andrea Scarantino and Gualtiero Piccinini challenge Luciano Floridi’s veridicality requirement ("semantic information must be true")?',
    options: [
      'Because cognitive scientists, biologists, and computer scientists routinely analyze *non-veridical* semantic representations ("false information" stored in memory or neural signals) to explain representation error',
      'Because Scarantino & Piccinini deny truth exists anywhere in human science',
      'Because Shannon’s bit formula already requires every signal to be truthful',
      'Because Floridi refuses to distinguish misinformation from disinformation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scarantino & Piccinini argue cognitive science needs an informational notion capable of being *false* ("misrepresentation" in DNA mutations, neural sensory maps, or databases), whereas Floridi’s strict veridicality isolates philosophy from cognitive-scientific usage.',
    teachingTakeaway:
      'Science often needs "false semantic information" to model neural error; Floridi replies keeping *misinformation* non-informational protects epistemic hygiene.',
    distractorAnalysis: {
      1: {
        trapName: 'Truth-Nihilism Error',
        whyTempting: 'Conflates "information without truth" with rejecting truth.',
        refutation: 'They affirm truth—they argue *semantic information* shouldn’t bake truth into its definition.',
      },
      2: {
        trapName: 'Shannon Inversion',
        whyTempting: 'Forgets Shannon’s neutrality.',
        refutation: 'Shannon’s theory explicitly ignores truth entirely.',
      },
      3: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Attributes confusion to Floridi.',
        refutation: 'Floridi explicitly defines and separates both misinformation and disinformation.',
      },
    },
  },
  {
    id: 'em-q107',
    number: 107,
    tier: 'Advanced',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Ontocentric Flourishing vs. Anthropocentrism',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013), Chs. 4–6',
    stem: 'How does Luciano Floridi defend his macro-ethical principle that *all informational entities* carry minimal intrinsic moral worth against the objection that equating rocks with humans paralyzes practical ethics?',
    options: [
      'He forbids humans from ever eating plants, building houses, or deleting broken database files',
      'He assigns a *minimal, overridable* baseline moral value to informational being ("do not destroy carelessly") while recognizing higher complexity, sentience, and human flourishing strictly outweigh lower informational entities',
      'He restricts Infosphere moral standing strictly to sentient primates and advanced LLMs',
      'He replaces ethics completely with computer memory optimization algorithms',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like Schweitzer’s reverence for life or deep ecology, Floridi treats minimal moral respect as a default *floor* ("against gratuitous entropy/vandalism"), never claiming rocks possess equal moral status to sentient persons when conflicts arise.',
    teachingTakeaway:
      'Minimal universal moral respect ≠ flat moral equality: gratuitous destruction violates entropy ethics, while sentient flourishing retains strict priority.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolutist Paralysis Strawman',
        whyTempting: 'Standard objection to broad environmental ethics.',
        refutation: 'Floridi explicitly rejects fanatical equality across rocks and persons.',
      },
      2: {
        trapName: 'Bio/Sentient Retreat',
        whyTempting: 'Normal Singer-style position.',
        refutation: 'That describes *biocentrism/sentientism*, whereas Floridi defends *ontocentrism* spanning all informational entities.',
      },
      3: {
        trapName: 'Algorithmic Reduction',
        whyTempting: 'Over-literal reading of "entropy."',
        refutation: 'Informational entropy denotes *destruction of being/structure*, not server RAM cleanup.',
      },
    },
  },
  {
    id: 'em-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Self-Sampling vs. Reference Class in Bostrom',
    sourceAnchor: 'Nick Bostrom (2002, 2003); Brian Weatherson (2003)',
    stem: 'Which methodological controversy inside anthropic reasoning directly challenges Bostrom’s probabilistic step from `N_sim >> N_base` to "we are almost certainly simulated"?',
    options: [
      'Debates over *reference-class selection* ("Should I treat myself as drawn randomly from all conscious minds, human-like minds, or carbon minds?") and whether the Self-Sampling Assumption yields absurd Doomsday predictions',
      'Whether silicon transistors conduct electricity faster than vacuum tubes',
      'Whether Descartes actually published *Meditations* in 1641',
      'Whether video games use binary pixels or analog film reels',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bostrom’s Simulation Argument depends on his *Bland Indifference Principle* (Self-Sampling over observers with similar experiences); critics like Brian Weatherson show changing the anthropic reference class—or rejecting Self-Sampling due to Doomsday Argument paradoxes—dramatically alters simulation odds.',
    teachingTakeaway:
      'Anthropic probability hinges critically on *reference-class choice*—a deep technical nexus linking Bostrom’s Simulation and Doomsday arguments.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Trivia',
        whyTempting: 'Tech-flavored.',
        refutation: 'Irrelevant to probabilistic observer inference.',
      },
      2: {
        trapName: 'Historical Diversion',
        whyTempting: 'Descartes pioneered skeptical dreams.',
        refutation: 'Historical dates don’t challenge Bostrom’s formal probability derivation.',
      },
      3: {
        trapName: 'Medium Distractor',
        whyTempting: 'Mentions games.',
        refutation: 'Anthropic reference classes concern *which observers share uniform credence*, not film technology.',
      },
    },
  },
  {
    id: 'em-q109',
    number: 109,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers Structuralism vs. Berkeley Idealism',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Chs. 6–8',
    stem: 'Why does David Chalmers insist his *It-from-Bit* simulation hypothesis does NOT collapse into George Berkeley’s subjective idealism ("to be is to be perceived")?',
    options: [
      'Because digital simulation physics runs objectively on external computational processes *independently* of whether individual simulated minds notice or perceive every corner of the world',
      'Because Berkeley believed computers run on Linux kernels while Chalmers prefers analog reality',
      'Because Chalmers denies conscious perception plays any role inside virtual reality',
      'Because Berkeley defended physicalism about quantum fields',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas Berkeleyan idealism relies on cosmic mental perception sustaining objects, Chalmers’s computational structuralism anchors tables and distant galaxies in mind-independent causal/computational reality running on underlying hardware processes.',
    teachingTakeaway:
      'Berkeley needs a cosmic Perceiver; Chalmers’s simulation world runs on objective *causal-computational hardware* independent of our gaze.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Joke',
        whyTempting: 'Playful hardware anachronism.',
        refutation: 'Berkeley lived in the 1700s; the philosophical divide is *mental perception vs. causal computation*.',
      },
      2: {
        trapName: 'Perception Denial Error',
        whyTempting: 'Overcorrects idealism.',
        refutation: 'Chalmers writes extensively on VR visual perception and phenomenal consciousness.',
      },
      3: {
        trapName: 'Philosopher Inversion',
        whyTempting: 'Swaps historical camps.',
        refutation: 'Berkeley is the quintessential *anti-materialist idealist*, never a physicalist.',
      },
    },
  },
  {
    id: 'em-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Tarsney & Trammell Cluelessness Debate',
    sourceAnchor: 'Christian Tarsney (2023); Philip Trammell (2021); Hilary Greaves (2016)',
    stem: 'Why do critics of Strong Longtermism (like Christian Tarsney’s early puzzles or complex-cluelessness skeptics) argue even reducing extinction risk could face subtle sign-uncertainty?',
    options: [
      'Because preventing near-term human extinction leaves open whether humanity later builds an astronomical high-suffering dystopia ("s-risks"), making even survival’s net sign conditional on trajectory quality',
      'Because human extinction creates zero harm to current or future people',
      'Because asteroid deflection increases atmospheric carbon dioxide globally',
      'Because expected-value math forbids multiplying probabilities smaller than 0.5',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sophisticated X-risk theorists confront *suffering risks (s-risks)* and value uncertainty: while Ord and MacAskill argue expected cosmic life holds overwhelmingly positive value (justified optimism), complex cluelessness critics probe whether preserving survival without value-alignment safeguards guarantees net positive expectation.',
    teachingTakeaway:
      'Even X-risk reduction isn’t trivially sign-immune if unaligned futures risk astronomical dystopian suffering (*s-risks*)—requiring *both* safety and trajectory quality.',
    distractorAnalysis: {
      1: {
        trapName: 'Extinction Nihilism',
        whyTempting: 'Antinatalist extreme.',
        refutation: 'Mainstream cluelessness critics strongly value preventing premature death; they contest *consequentialist sign calculability*.',
      },
      2: {
        trapName: 'Factual Nonsense',
        whyTempting: 'Combines two subfields.',
        refutation: 'Space asteroid missions have negligible global climate impact compared to fossil infrastructure.',
      },
      3: {
        trapName: 'Math Fabrication',
        whyTempting: 'Distorts Bayesian decision rules.',
        refutation: 'Standard expected-value math explicitly multiplies probabilities across `(0, 1)`.',
      },
    },
  },
  {
    id: 'em-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Buchak Risk-Weighted Expected Utility',
    sourceAnchor: 'Lara Buchak, Risk and Rationality (2013); Beckstead & Thomas (2024)',
    stem: 'How can Lara Buchak’s *Risk-Weighted Expected Utility* (REU) or bounded utility functions curb "Pascal’s Mugging" fanaticism while preserving serious priority for existential risk?',
    options: [
      'By forbidding any decision involving probabilities lower than 99%',
      'By assigning zero moral weight to unborn future generations altogether',
      'By either capping total utility bounds or down-weighting tiny extreme tail-probabilities (`w(p)` convexly), eliminating arbitrary `10⁻⁵⁰⁰` hijackings without dismissing `~10%` empirically grounded perils',
      'By forcing decision-makers to accept every mugger’s cosmic promise unconditionally',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike linear Expected Utility (which leaves agents defenseless against `10⁻⁵⁰⁰ × 10¹⁰⁰⁰` scams), Buchak’s risk-weighted utility down-weights tiny speculative tail-odds relative to median/worst-case safety—resisting Pascal’s Mugging while still strongly prioritizing ~1%-to-16% existential threats.',
    teachingTakeaway:
      'Bounded utility or Buchakian risk-weighting kills `10⁻⁵⁰⁰` cosmic scams while still prioritizing `~16%` century existential risk!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Threshold Error',
        whyTempting: 'Exaggerates de minimis cutoffs.',
        refutation: 'Requiring 99% certainty would paralyze medicine, driving, and all climate policy.',
      },
      1: {
        trapName: 'Presentist Abandonment',
        whyTempting: 'Solves fanaticism by ignoring the future.',
        refutation: 'Buchakian REU remains temporally impartial while taming tiny speculative probabilities.',
      },
      3: {
        trapName: 'Fanaticism Capitulation',
        whyTempting: 'Opposite of the goal.',
        refutation: 'REU was developed precisely to *defeat* Pascalian mugging exploitation.',
      },
    },
  },
  {
    id: 'em-q112',
    number: 112,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Nefsky Non-Superfluous Collective Harm',
    sourceAnchor: 'Julia Nefsky, "How You Can Help, Without Making a Difference" (Philosophical Studies, 2017)',
    stem: 'How does Julia Nefsky resolve collective climate/consumer inefficacy cases where no single person’s emission or purchase seems to push a massive causal threshold over the edge?',
    options: [
      'By claiming individuals bear zero moral reason to restrain consumption unless they personally trigger the final catastrophe alone',
      'By showing that even before a multi-person tipping point is reached, contributing a *non-superfluous* step along an incomplete causal trajectory helps move the outcome closer toward real harm—giving strong moral reason against participating',
      'By asserting every single automobile drive independently triggers an entire global hurricane immediately',
      'By discarding consequentialist and causal reasoning in favor of strict divine command theory',
    ],
    correctIndex: 1,
    correctExplanation:
      'Refining Parfit’s "Harmless Torturers" and Sinnott-Armstrong’s Joyride, Nefsky argues an act need not cross a decisive threshold by itself to matter morally: so long as the collective tipping point isn’t already fixed irreversibly, adding a real increment along the causal path is *non-superfluous* in helping bring harm about.',
    teachingTakeaway:
      'Even without flipping the final switch yourself, pushing an unsealed collective ramp forward is *non-superfluous help* toward harm.',
    distractorAnalysis: {
      0: {
        trapName: 'Inefficacy Surrender',
        whyTempting: 'Restates the exact skepticism Nefsky attacks.',
        refutation: 'Nefsky explicitly refutes the "only decisive difference-makers matter" dogma.',
      },
      2: {
        trapName: 'Exaggerated Single-Causation',
        whyTempting: 'Forces 1-to-1 causality artificially.',
        refutation: 'Nefsky grants single acts rarely tip thresholds alone—showing help-along-the-way suffices morally.',
      },
      3: {
        trapName: 'Theological Shift',
        whyTempting: 'Out-of-field dodge.',
        refutation: 'Nefsky’s analysis stays rigorously secular and causal-ethical.',
      },
    },
  },
  {
    id: 'em-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Gardiner Arm-the-Future SRM Argument',
    sourceAnchor: 'Stephen M. Gardiner, "Is \'Arming the Future\' with Geoengineering Really the Lesser Evil?" (2010)',
    stem: 'What ethical trap does Stephen Gardiner warn against in the widely repeated defense that we should develop Stratospheric Aerosol Management (SRM) simply as an emergency backup to "arm the future"?',
    options: [
      'That normalizing SRM research tempts present emitters into further mitigation delay ("moral hazard") while forcing future people into a coerced, perilous dilemma between catastrophic warming and permanent aerosol risks',
      'That future generations will lack airplanes capable of flying into the stratosphere',
      'That arming the future with SRM guarantees peaceful international harmony over planetary temperatures',
      'That present mitigation costs vastly exceed infinite future planetary damages',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gardiner dissects the "Lesser Evil" rescue story: presenting SRM as an insurance policy invites moral corruption today—deferring genuine emissions cuts—so future people inherit an impossible forced choice between unmitigated warming or hazardous unilateral geoengineering.',
    teachingTakeaway:
      'Treating SRM as "insurance for our grandkids" quietly tempts *us* to procrastinate until *they* have no safe option left.',
    distractorAnalysis: {
      1: {
        trapName: 'Technical Underestimation',
        whyTempting: 'Doubts feasibility.',
        refutation: 'High-altitude aerosol delivery is frighteningly *easy* technically—that’s why unilateral risk looms.',
      },
      2: {
        trapName: 'Governance Fantasy',
        whyTempting: 'Optimistic geopolitics.',
        refutation: 'Setting a single "global thermostat" threatens regional monsoon disruption and sharp geopolitical conflict.',
      },
      3: {
        trapName: 'Cost Distortion',
        whyTempting: 'Economic excuse.',
        refutation: 'Gardiner emphasizes moral corruption exploits inflated near-term mitigation excuses.',
      },
    },
  },
  {
    id: 'em-q114',
    number: 114,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Jenkins vs. Haslanger on Gender',
    sourceAnchor: 'Katharine Jenkins, "Amelioration and Inclusion: Gender Identity and the Concept of Woman" (Ethics, 2016)',
    stem: 'What internal feminist conceptual-engineering critique did Katharine Jenkins raise against Sally Haslanger’s 2000 ameliorative definition of "woman" as a subordinated social class?',
    options: [
      'That tying "woman" exclusively to being subordinated due to observed/presumed female reproductive features unjustly excludes some trans women—prompting Jenkins’s dual *gender-as-class* and *gender-as-identity* refinement',
      'That Haslanger relied too heavily on seventeenth-century Cartesian dualism',
      'That gender norms have completely vanished globally so ameliorative definitions are obsolete',
      'That Haslanger proved biological genetics determines political subordination directly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Appreciating Haslanger’s ameliorative method, Jenkins (2016) showed that defining "woman" strictly via external structural subordination can marginalize trans women whose gender identity isn’t always read within dominant binary bodily cues—advocating a dual amelioration covering *both* structural class and lived gender identity.',
    teachingTakeaway:
      'Jenkins uses Haslanger’s own *ameliorative justice test* to refine Haslanger: include *both* social subordination class *and* internal gender identity.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Metaphysics',
        whyTempting: 'Random philosophical attribution.',
        refutation: 'Haslanger is a socio-materialist externalist, totally opposed to Cartesian dualism.',
      },
      2: {
        trapName: 'Premature Post-Gender Myth',
        whyTempting: 'Assumes oppression ended.',
        refutation: 'Both Haslanger and Jenkins insist structural gender hierarchy remains deeply active.',
      },
      3: {
        trapName: 'Biological Determinism Error',
        whyTempting: 'Mentions reproduction.',
        refutation: 'Haslanger talks about *socially presumed/marked* bodily features triggering hierarchy, never biological determinism.',
      },
    },
  },
  {
    id: 'em-q115',
    number: 115,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Cappelen Extensions vs. Mental Concepts',
    sourceAnchor: 'Herman Cappelen, Fixing Language (2018), Chs. 3–5',
    stem: 'Why does Herman Cappelen’s "Austerity Framework" insist that conceptual engineering operates fundamentally on *linguistic extensions and intensions* rather than internal psychological "concepts in the head"?',
    options: [
      'Because psychological mental representations vary erratically across speakers, whereas external semantic extensions and truth-conditions are the real public worldly targets that determine justice, laws, and truth',
      'Because Cappelen adopts strict Cartesian behaviorism denying human brains store memories',
      'Because formal symbolic logic cannot represent nouns or adjectives',
      'Because dictionaries legally override scientific biology on natural kinds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Skeptical of fuzzy cognitive-science "mental files" as primary targets, Cappelen argues that when we reform "marriage," "rape," or "torture," what matters morally and scientifically is revising *what the term actually applies to in the world* (its extension/intension), not private brain images.',
    teachingTakeaway:
      'Cappelen’s Austerity Framework: stop obsessing over private mental stereotypes—engineer public *extensions and truth-conditions*.',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorism Confusion',
        whyTempting: 'Downplays mental representations.',
        refutation: 'Cappelen accepts mental cognition exists; he denies inner cognitive stereotypes define semantic targets.',
      },
      2: {
        trapName: 'Logic Limitation Error',
        whyTempting: 'Mentions formal semantics.',
        refutation: 'Cappelen uses standard truth-conditional/intensional semantics to model extensions precisely.',
      },
      3: {
        trapName: 'Lexicography Dogma',
        whyTempting: 'Confuses public usage with paper dictionaries.',
        refutation: 'Externalism explicitly grounds extensions in world-history and scientific discovery, above dictionaries.',
      },
    },
  },
  {
    id: 'em-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Wild Animal Suffering Conflict',
    sourceAnchor: 'Jeff Sebo (2022); Martha Nussbaum (2022); Oscar Horta (2017)',
    stem: 'What intense ethical tension arises inside multispecies justice when comparing traditional "leave wild ecosystems untouched" environmentalism with sentientist anti-suffering ethics?',
    options: [
      'Whether wild animals thriving in nature live idyllic lives, OR suffer immense predation, starvation, disease, and harsh mortality that raises prima facie duties of compassionate, cautious intervention',
      'Whether housecats secretly prefer orbital lunar colonization over terrestrial lawns',
      'Whether wild ecosystems contain zero biological organisms capable of feeling pain',
      'Whether vegan diets consume more planetary agricultural land than industrial beef farming',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classical environmental holists prized preserving untouched wild predators and cycles (*Leopoldian land ethic*); sentientists (Horta, Sebo, Nussbaum) stress that wild nature inflicts vast starvation, parasitism, and injury—debating how cautious humane interventions (like wildlife vaccination) balance ecology against individual suffering.',
    teachingTakeaway:
      'Romantic wilderness vs. Wild Animal Suffering: holistic ecosystem integrity collides sharply with individual sentient welfare.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Comedy Distractor',
        whyTempting: 'Playful mashup.',
        refutation: 'Obviously nonsense.',
      },
      2: {
        trapName: 'Cartesian Animal-Automaton Error',
        whyTempting: 'Historical Descartes view.',
        refutation: 'Modern ethology and multispecies ethics firmly recognize widespread vertebrate and invertebrate sentience.',
      },
      3: {
        trapName: 'Ecological Fact Reversal',
        whyTempting: 'Resource confusion.',
        refutation: 'Plant-based agriculture uses dramatically less land and biomass than industrial beef farming.',
      },
    },
  },
  {
    id: 'em-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Machery & Deutsch Against Reference Intuitions',
    sourceAnchor: 'Edouard Machery (2017); Max Deutsch (2009); Williamson (2007)',
    stem: 'How did Max Deutsch and Herman Cappelen defend Kripke’s *Naming and Necessity* argument against Machery, Mallon, Nichols, and Stich’s cross-cultural Gödel/Schmidt surveys?',
    options: [
      'By claiming Kripke actually argued for Gödel-referring via *substantive semantic facts and arguments* (error/ignorance counterexamples), NOT merely by appealing to unreasoned "folk intuition"',
      'By proving East Asian undergraduates secretly answered in Kripke’s favor when surveyed in Latin',
      'By abandoning causal-historical semantics and adopting pure Fregean descriptivism',
      'By denying anyone ever refers to historical mathematicians like Kurt Gödel',
    ],
    correctIndex: 0,
    correctExplanation:
      'Deutsch ("Experimental Philosophy and the Theory of Reference", 2009) contended that Kripke doesn’t establish "Gödel refers to Gödel" merely via brute intuition polling—Kripke provides *reasons* (identifying causal transmission across speakers who know no true unique description), though X-Phi defenders counter those verdicts still rest on intuitive premises.',
    teachingTakeaway:
      'Deutsch/Cappelen reply to X-Phi: Kripke gave *substantive linguistic arguments*, not blind surveys—starting a fierce metaphilosophical counter-debate.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Fabrication',
        whyTempting: 'Cross-cultural translation confounds were tested.',
        refutation: 'Nobody surveyed undergraduates in dead Latin; studies tested English, Cantonese, and dozens of modern languages.',
      },
      2: {
        trapName: 'Surrender Error',
        whyTempting: 'Gives up Kripke.',
        refutation: 'Deutsch strongly defends Kripke’s causal-historical view.',
      },
      3: {
        trapName: 'Reference Nihilism',
        whyTempting: 'Absurd skepticism.',
        refutation: 'Both sides assume ordinary naming reference succeeds routinely.',
      },
    },
  },
  {
    id: 'em-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Jessica Wilson Small-g Specificity',
    sourceAnchor: 'Jessica M. Wilson, "No Work for a Theory of Grounding" (Inquiry, 2014)',
    stem: 'In Jessica Wilson’s critique of "Big-G Grounding," why does merely stating "Mental facts are grounded in physical brain facts" fail to settle the actual mind-body debate?',
    options: [
      'Because Big-G Grounding stays completely neutral between *reductive type identity*, *functional realization*, and *emergent non-reductive dependence*—only concrete *small-g* relations resolve realism and mental causation',
      'Because neuroscience has proven human brains operate without electrical neurons',
      'Because Kit Fine forbids applying grounding to biological or mental phenomena',
      'Because physicalism entails that only mental souls exist fundamentally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wilson shows that both strong emergence realists and reductive functionalists can cheerfully nod "Yes, mental facts are Grounded in physical facts"—meaning generic Big-G Grounding papers over the crucial *small-g* metaphysical questions about causal powers and distinctness.',
    teachingTakeaway:
      'Saying "M is Grounded in P" leaves open *how* (realization? identity? constitution?)—only small-g relations do the real philosophical lifting.',
    distractorAnalysis: {
      1: {
        trapName: 'Neuroscience Absurdity',
        whyTempting: 'Factually wild.',
        refutation: 'Irrelevant and false.',
      },
      2: {
        trapName: 'Scope Fabrication',
        whyTempting: 'Fine famously contrasts ground vs. essence.',
        refutation: 'Fine and Schaffer routinely apply grounding straight to the mind-body problem.',
      },
      3: {
        trapName: 'Dualist Reversal',
        whyTempting: 'Flips physicalism.',
        refutation: 'Physicalism prioritizes *physical* bases, never immaterial souls.',
      },
    },
  },
  {
    id: 'em-q119',
    number: 119,
    tier: 'Advanced',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Simulation Epistemic Drift & Patch Risks',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Chs. 4–5',
    stem: 'Even while arguing we cannot easily rule out living in a simulation, why does David Chalmers say ordinary empirical science remains completely valid *within* a simulated universe?',
    options: [
      'Because scientific laws track stable causal regularities inside our world—if apples consistently fall at 9.8 m/s² inside the simulation, physics describes those real digital structural laws accurately',
      'Because simulators are legally prohibited by interstellar law from editing computer code',
      'Because simulated laws of physics apply only to human dreams, never falling apples',
      'Because simulation theory eliminates causality altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Reality+*, Chalmers dissolves skeptical despair: discovering quantum gravity is implemented by a cosmic computer doesn’t falsify Newton or Darwin—scientific laws describe the *internal causal architecture* of our simulated world faithfully, though simulator "miracle patches" remain logically possible.',
    teachingTakeaway:
      'If our physics runs on cosmic servers, `F = ma` and DNA are still 100% real structural truths inside that universe!',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Legalism',
        whyTempting: 'Mentions simulators.',
        refutation: 'No "interstellar law" constrains simulators; Chalmers grants they *could* intervene, though stable laws normally run.',
      },
      2: {
        trapName: 'Dream-World Collapse',
        whyTempting: 'Conflates simulations with chaotic dreams.',
        refutation: 'Simulations follow deterministic/probabilistic code laws continuously.',
      },
      3: {
        trapName: 'Causal Eliminativism',
        whyTempting: 'Humean distortion.',
        refutation: 'Chalmers’s structuralism relies explicitly on real causal interactions across digital structures.',
      },
    },
  },
  {
    id: 'em-q120',
    number: 120,
    tier: 'Advanced',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'MacAskill Contingency vs. Inevitability',
    sourceAnchor: 'William MacAskill, What We Owe the Future (2022), Ch. 2',
    stem: 'Why does William MacAskill examine the historical abolition of slavery and world-war near-misses when defending the "Contingency" pillar of longtermism?',
    options: [
      'To test whether pivotal ethical/institutional shifts were *counterfactually contingent* rather than historically inevitable—showing deliberate moral advocacy and small groups can redirect centuries of trajectory',
      'To argue that moral progress occurs automatically via deterministic economic laws regardless of human action',
      'To prove human abolitionists possessed superhuman predictive foresight over 10,000 years',
      'To dismiss social reform entirely in favor of purely technical laboratory engineering',
    ],
    correctIndex: 0,
    correctExplanation:
      'If history converged identically onto fixed attractors regardless of human choices ("inevitability"), future stakes wouldn’t justify present intervention; MacAskill uses historical counterexamples (abolition, nuclear near-misses) to argue long-run institutions remain radically *contingent* and malleable.',
    teachingTakeaway:
      'Contingency proves we aren’t passengers on fixed historical rails—moral movements and crisis pivots alter centuries-long attractors.',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Determinism Trap',
        whyTempting: 'Marxist or Whig-progress inevitability.',
        refutation: 'Historical inevitability would *defeat* MacAskill’s Contingency requirement.',
      },
      2: {
        trapName: 'Omniscience Overclaim',
        whyTempting: 'Exaggerates human foresight.',
        refutation: 'MacAskill stresses persistent directional reform despite imperfect foresight.',
      },
      3: {
        trapName: 'Technocratic Narrowing',
        whyTempting: 'Paints longtermism as tech-only.',
        refutation: 'MacAskill explicitly elevates *moral and political norm shifts* (like abolition) as prime trajectory levers.',
      },
    },
  },
  {
    id: 'em-q121',
    number: 121,
    tier: 'Advanced',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Caney Rights-Based Threshold Against Cost-Benefit',
    sourceAnchor: 'Simon Caney, "Climate Change, Human Rights, and Moral Thresholds" (2010)',
    stem: 'Why does Simon Caney reject pure economic Cost-Benefit Analysis (CBA) even when climate models use low discount rates?',
    options: [
      'Because CBA treats basic human rights (life, health, subsistence) as infinitely commensurable goods tradable against affluent luxury consumption whenever willingness-to-pay aggregates look favorable',
      'Because CBA refuses to measure currency in US dollars or euros',
      'Because Caney rejects all empirical climate temperature projections as mathematically impossible',
      'Because human rights apply strictly to citizens living within the wealthiest industrial countries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Caney argues that standard CBA aggregates preference-satisfaction ("willingness to pay") across unequal wealth without moral side-constraints—allowing trivial affluent comforts to outweigh displaced islanders’ survival rights unless bounded by absolute human-rights thresholds.',
    teachingTakeaway:
      'Even with `ρ = 0`, aggregate preference CBA wrongly trades affluent convenience against basic human rights to survival and health.',
    distractorAnalysis: {
      1: {
        trapName: 'Currency Trivia',
        whyTempting: 'Jokes about economic accounting.',
        refutation: 'Caney critiques *moral commensurability*, not exchange currencies.',
      },
      2: {
        trapName: 'Science Denial Fabrication',
        whyTempting: 'Distorts Caney’s target.',
        refutation: 'Caney’s critique relies firmly on mainstream IPCC impact science.',
      },
      3: {
        trapName: 'Nationalist Reversal',
        whyTempting: 'Flips human rights universality.',
        refutation: 'Caney is a staunch *cosmopolitan* defending universal global rights for vulnerable populations.',
      },
    },
  },
  {
    id: 'em-q122',
    number: 122,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Algorithmic Echo Chamber Synergy',
    sourceAnchor: 'C. Thi Nguyen (2020); Thi Nguyen & Alfano (2021)',
    stem: 'How can algorithmic engagement feeds simultaneously reinforce *both* epistemic bubbles and trust-inverting echo chambers?',
    options: [
      'Engagement algorithms omit calm nuanced dissent (deepening bubbles) while amplifying tribal "outrage porn" and mocking caricatures of outsiders that actively train insider distrust (hardening echo chambers)',
      'Algorithms verify every posted article against peer-reviewed academic journals before ranking',
      'Social media feeds erase user interaction histories completely every twenty-four hours',
      'Algorithms require users to pass formal epistemology exams before posting comments',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recommendation engines maximizing watch-time and clicks silently hide complex external nuances (omission = bubble) while disproportionately surfacing inflammatory "dunking" and extremist strawmen of outgroups (discrediting = echo chamber), locking polarization tighter.',
    teachingTakeaway:
      'Hidden omissions feed *bubbles*; viral outgroup outrage feeds *echo chambers*—platform optimization fuels both pathologies together.',
    distractorAnalysis: {
      1: {
        trapName: 'Utopian Fact-Check Myth',
        whyTempting: 'Idealizes platform moderation.',
        refutation: 'Engagement-maximizing ranking optimizes *emotional arousal*, not epistemic peer review.',
      },
      2: {
        trapName: 'Amnesia Fabrication',
        whyTempting: 'Contradicts tracking reality.',
        refutation: 'Persistent user profiling is the very engine driving algorithmic feeds.',
      },
      3: {
        trapName: 'Comical Barrier',
        whyTempting: 'Satirical.',
        refutation: 'Obviously absent on social platforms.',
      },
    },
  },
  {
    id: 'em-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Haslanger Ideology & Cultural Technēs',
    sourceAnchor: 'Sally Haslanger, Resisting Reality (2012) & "What Is a (Social) Structural Explanation?" (2016)',
    stem: 'How does Sally Haslanger’s notion of "cultural technēs" explain how ideology persists across societies without requiring conscious conspiracy or explicit racist/sexist beliefs?',
    options: [
      'Shared semiotic schemas, habits, jokes, architectural designs, and material resources reinforce each other in feedback loops, scripting automatic behavior that reproduces hierarchy silently',
      'Secret subterranean councils enforce strict vocabulary rules exclusively via encrypted telepathy',
      'Ideology consists solely of written parliamentary statutes passed every century',
      'Physical genes directly encode political hierarchy inside human chromosomes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rejecting naive "bad ideas inside individual heads" views of ideology, Haslanger models social practices as looping couplings of *cultural technēs* (public meanings, norms, scripts) and *material resources* (wages, transit, zoning)—explaining why changing individual hearts alone leaves structures standing.',
    teachingTakeaway:
      'Ideology = material resources + shared cultural schemas looping together—not merely individual prejudice.',
    distractorAnalysis: {
      1: {
        trapName: 'Conspiracy Caricature',
        whyTempting: 'Misperceives "systemic ideology."',
        refutation: 'Haslanger explicitly shows structural loops run *without* centralized conspiracy.',
      },
      2: {
        trapName: 'Legalistic Reduction',
        whyTempting: 'Confuses structure with formal written statutes.',
        refutation: 'Informal schemas, norms, and resource distribution reproduce hierarchy even when formal laws look neutral.',
      },
      3: {
        trapName: 'Genetic Determinism Error',
        whyTempting: 'Biological essentialism.',
        refutation: 'Haslanger’s entire structural project refutes biological determinism.',
      },
    },
  },
  {
    id: 'em-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Space Backup vs. Cosmic Commons',
    sourceAnchor: 'Toby Ord (2020); James S.J. Schwartz (2020); Tony Milligan (2015)',
    stem: 'What core ethical friction divides existential-risk advocates urging rapid Mars colonization as an "Earth backup" from space ethicists like James Schwartz and Tony Milligan?',
    options: [
      'X-risk advocates view multi-planetary redundancy as vital existential insurance, whereas space ethicists warn rushing off-world settlement risks repeating colonial extractivism, destroying untouched alien environments, and abandoning terrestrial climate/equity duties',
      'Space ethicists claim the Moon already supports densely populated native human cities',
      'X-risk advocates believe Earth’s climate cannot warm unless Mars warms first',
      'Both agree private corporations should own Mars unconditionally without planetary protection rules',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ord and Bostrom see multi-planetary redundancy as lowering single-planet existential fragility (though noting Mars won’t save us from bio/AI threats that travel with ships), while Schwartz and Milligan resist billionaire-led frontier myths that trample planetary protection and cosmic justice.',
    teachingTakeaway:
      'Existential backup insurance vs. non-colonial planetary protection—both warn *Mars isn’t a cheap escape hatch from Earth’s crises*.',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Fantasy',
        whyTempting: 'Invented claim.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Climate Confusion',
        whyTempting: 'Scrambles planetary atmospheres.',
        refutation: 'Martian and terrestrial climates are causally independent.',
      },
      3: {
        trapName: 'Laissez-Faire Collapse',
        whyTempting: 'Private-space lobby stance.',
        refutation: 'Schwartz and Milligan explicitly *oppose* unregulated corporate appropriation.',
      },
    },
  },

  // ==================== EXPERT (Q125-Q150, 26 Qs) ====================
  {
    id: 'em-q125',
    number: 125,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Rini System-1 vs. Schwitzgebel Rationalization',
    sourceAnchor: 'Regina Rini (2015); Eric Schwitzgebel & Fiery Cushman (2015)',
    stem: 'In the high-level debate over the Expertise Defense, how did Schwitzgebel & Cushman’s 2015 study counter Regina Rini’s suggestion that "experts resist biases once given time for reflective System-2 deliberation"?',
    options: [
      'By demonstrating that even under mandatory forced-delay reflection conditions, professional philosophers exhibited persistent order biases and merely recruited System-2 reasoning to rationalize their biased first verdicts afterward',
      'By showing professional ethicists answered randomly whenever forced to pause fifteen seconds',
      'By conceding that tenure-track philosophers never rationalize pre-existing intuitions',
      'By proving System-1 gut feelings always agree completely with strict Kantian ethics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against "System-2 saves expertise" replies (Rini, Williamson-style deliberation), Schwitzgebel & Cushman (2015) found forced reflection failed to undo order distortion in PhDs—confirming moral psychology’s troubling insight that deliberate reasoning frequently serves as an *advocate* defending biased intuition rather than correcting it.',
    teachingTakeaway:
      'Slowing down didn’t purify PhD judgments—expertise turned System-2 into a sharper post-hoc defense attorney for System-1 framing bias.',
    distractorAnalysis: {
      1: {
        trapName: 'Noise Fabrication',
        whyTempting: 'Mischaracterizes pause effects.',
        refutation: 'Responses weren’t random—they shifted systematically by presentation order.',
      },
      2: {
        trapName: 'Unjustified Concession',
        whyTempting: 'Inverts study results.',
        refutation: 'The entire study documented expert post-hoc rationalization.',
      },
      3: {
        trapName: 'Kantian Alignment Myth',
        whyTempting: 'Links System-1/2 to Greene’s dual-process theory.',
        refutation: 'Actually, Joshua Greene famously links fast emotion to *deontology* and slow control to *utilitarianism*—Wait: Schwitzgebel tested order bias across *both* paradigms.',
      },
    },
  },
  {
    id: 'em-q126',
    number: 126,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'Williamson Counterfactuals vs. Nado Restrictionism',
    sourceAnchor: 'Timothy Williamson (2007); Jennifer Nado, "Why Intuition?" (PPR, 2014)',
    stem: 'How does Jennifer Nado critique Timothy Williamson’s attempt to rescue traditional "method of cases" reasoning by assimilating philosophical judgments into ordinary counterfactual modal judgment?',
    options: [
      'Nado argues that even if we reclassify philosophical case verdicts as "counterfactual judgments" rather than Cartesian "intuitions," they remain empirically susceptible to framing, demographic, and order instability requiring case-by-case calibration',
      'Nado agrees with Williamson that counterfactual reasoning is mathematically impossible to bias psychologically',
      'Nado insists only physical laboratory instruments—never human thought—can formulate modal counterfactuals',
      'Nado proves counterfactual conditionals lack any formal semantics in modal logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even granting Williamson (2007) and Cappelen (2012) that philosophers aren’t staring into mysterious mental "intuitions," Nado demonstrates the label change doesn’t grant epistemic immunity: counterfactual case-judgments exhibit distinct domain reliabilities and systematic cognitive biases demanding empirical vetting.',
    teachingTakeaway:
      'Renaming "intuition" to "counterfactual judgment" doesn’t banish X-Phi—bias tracks the *cognitive task*, not the label!',
    distractorAnalysis: {
      1: {
        trapName: 'Immunity Capitulation',
        whyTempting: 'Williamson’s hope.',
        refutation: 'Nado explicitly opposes treating counterfactual skill as uniformly bias-free.',
      },
      2: {
        trapName: 'Anti-Conceptual Overreach',
        whyTempting: 'Hyper-empiricism.',
        refutation: 'Nado supports selective, calibrated conceptual judgment rather than abolishing thought experiments.',
      },
      3: {
        trapName: 'Logic Error',
        whyTempting: 'Mentions Lewis/Stalnaker.',
        refutation: 'Counterfactuals possess crisp possible-world semantics; Nado’s critique is *epistemological*.',
      },
    },
  },
  {
    id: 'em-q127',
    number: 127,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi ISR vs. Ladyman-Ross OSR',
    sourceAnchor: 'Luciano Floridi (2011, Ch. 15); James Ladyman & Don Ross, Every Thing Must Go (2007)',
    stem: 'What precise philosophical divergence separates Luciano Floridi’s *Informational Structural Realism* (ISR) from Ladyman and Ross’s *Ontic Structural Realism* (OSR)?',
    options: [
      'Ladyman & Ross adopt physics-privileged *eliminative/ontic* structuralism (reducing all fundamental ontology to mathematical physical structures via Rainforest Realism), whereas Floridi indexes structural ontology to *Levels of Abstraction* over minimal informational differences (*dedomena*)',
      'Ladyman & Ross defend individual Cartesian souls while Floridi rejects mathematics completely',
      'Floridi restricts structural realism strictly to biological botany while Ladyman & Ross study software code',
      'Both dismiss structural relations completely in favor of unobservable Lockean solid substances',
    ],
    correctIndex: 0,
    correctExplanation:
      'While both reject "hidden unknowable Kantian things-in-themselves" beneath scientific relations, OSR privileges fundamental physics ("primacy of physics constraint"), whereas Floridi’s ISR frames reality as *LoA-neutral informational structural patterns* equally hospitable to computational, biological, and social ontologies.',
    teachingTakeaway:
      'OSR (Ladyman/Ross) privileges fundamental physics structures; ISR (Floridi) generalizes structure across *Levels of Abstraction* via informational *dedomena*.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Completely reverses OSR.',
        refutation: 'Ladyman & Ross notoriously mock "microbanging" commonsense things and Cartesian metaphysics.',
      },
      2: {
        trapName: 'Domain Swap',
        whyTempting: 'Inverts physics vs. CS.',
        refutation: 'Ladyman & Ross anchor OSR in quantum/relativistic physics; Floridi works across information philosophy.',
      },
      3: {
        trapName: 'Anti-Structuralism Error',
        whyTempting: 'Old-school substance realism.',
        refutation: 'Both OSR and ISR explicitly reject traditional hidden substratum metaphysics.',
      },
    },
  },
  {
    id: 'em-q128',
    number: 128,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Informational Privacy vs. Data Ownership',
    sourceAnchor: 'Luciano Floridi, "Four Challenges for a Theory of Informational Privacy" (Ethics & IT, 2006) & (2013)',
    stem: 'Why does Luciano Floridi argue that treating personal data privacy on a "property-ownership" or "spatial-access" model leaves individuals deeply vulnerable in the Infosphere?',
    options: [
      'Because property models encourage selling away data snippets piece by piece for free apps without noticing that *aggregating those fragments constitutes and alters the person’s informational self*—harming identity even when nobody "loses" an external object',
      'Because property law forbids individuals from owning physical books or computers',
      'Because Floridi claims humans retain zero moral stake in medical records once shared with one physician',
      'Because digital files automatically vanish after thirty days under copyright law',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Lockean ownership metaphors, if I click "Accept" to trade my browsing trail for a weather app, no theft occurred; under Floridi’s *constitutive informational identity* model ("you *are* your information"), invasive profiling infringes personal integrity analogously to bodily assault.',
    teachingTakeaway:
      'Property metaphor: "My data = my car (can sell freely)"; Floridi constitutive view: "My data = my skin/identity (dignity requires ontological friction)."',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Property Misread',
        whyTempting: 'Extends critique absurdly.',
        refutation: 'Floridi critiques treating *personal data privacy* as alienable property—not banning physical book ownership.',
      },
      2: {
        trapName: 'Medical Confidentiality Inversion',
        whyTempting: 'Mentioned physician.',
        refutation: 'Floridi strictly strengthens medical/biometric privacy protections.',
      },
      3: {
        trapName: 'Copyright Fabrication',
        whyTempting: 'Legal distraction.',
        refutation: 'Digital records persist indefinitely unless actively erased.',
      },
    },
  },
  {
    id: 'em-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Fine Truthmaker Semantics vs. Possible Worlds',
    sourceAnchor: 'Kit Fine, "Truthmaker Semantics" (2017); "Guide to Ground" (2012)',
    stem: 'How does Kit Fine’s *Truthmaker Semantics* sharpen hyperintensional grounding and essence compared to Lewis-Stalnaker possible-world semantics?',
    options: [
      'By evaluating propositions against *exact, worldly verifying states* (which distinguish `A` from `A ∧ (B ∨ ¬B)`) rather than coarse sets of entire possible worlds',
      'By collapsing all necessarily true mathematical and logical statements into one identical proposition',
      'By denying that false statements possess any meaningful semantic structure',
      'By treating possible worlds as concrete physical universes causally connected via wormholes',
    ],
    correctIndex: 0,
    correctExplanation:
      'In possible-world semantics, any two necessary truths denote the exact same set of all worlds—blurring `{Socrates}` and `2+2=4`; Fine’s exact truthmaker semantics pairs propositions with *exact* partial states that are wholly relevant to verifying or falsifying them, giving exact hyperintensional semantics for grounding and essence.',
    teachingTakeaway:
      'Possible worlds see only giant all-or-nothing blobs; Fine’s *exact truthmakers* zoom in on the precise relevant states verifying `P`.',
    distractorAnalysis: {
      1: {
        trapName: 'Intensional Collapse Error',
        whyTempting: 'Describes standard *possible-world* semantics.',
        refutation: 'Fine built truthmaker semantics precisely to *break* that coarse-grained collapse.',
      },
      2: {
        trapName: 'Falsity Blindness',
        whyTempting: 'Focuses on "truthmaker."',
        refutation: 'Fine develops bilateral *exact verifiers AND exact falsifiers* symmetrically.',
      },
      3: {
        trapName: 'Wormhole Realism Confusion',
        whyTempting: 'Distorts David Lewis.',
        refutation: 'Even Lewis’s concrete worlds are causally *isolated*, and Fine isn’t a concrete modal realist.',
      },
    },
  },
  {
    id: 'em-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Sider vs. Fine/Schaffer Fundamental Ontology',
    sourceAnchor: 'Theodore Sider (2011); Jonathan Schaffer (2009); Kit Fine (2012)',
    stem: 'When asked "What separates fundamental from derivative reality?", how do Sider’s *Metaphysical Semantics* and Schaffer’s *Grounding* diverge formally?',
    options: [
      'Sider explains non-fundamental sentences via *metaphysical truth-conditions* linking ordinary predicates directly to fundamental joint-carving Ontologese facts, whereas Schaffer connects facts via an *ontological relation of Grounding* between entities/facts',
      'Sider defends Priority Monism while Schaffer defends Mereological Nihilism',
      'Sider relies on Carnapian quantifier variance while Schaffer adopts Thomasson’s Easy Ontology',
      'Both reject the intelligibility of any fundamental level whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'Although both aim to restore serious metaphysics after Quine, Schaffer places a real worldly dependence relation (`grounds`) between derivative objects and fundamental cosmos, whereas Sider avoids populating the world with derivative "cities" and "grounding" at the fundamental level by giving *linguistic truth-conditions* in fundamental Ontologese.',
    teachingTakeaway:
      'Schaffer links *entities/facts* via ontological Grounding; Sider links *ordinary sentences* to fundamental facts via Metaphysical Semantics.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Position Swap',
        whyTempting: 'Mixes up two heavyweight realists.',
        refutation: '*Schaffer* defends Priority Monism; Sider leans toward fundamental particle/point pluralism without primitive Grounding.',
      },
      2: {
        trapName: 'Deflationist Assignment',
        whyTempting: 'Confuses opponents with proponents.',
        refutation: 'Both Sider and Schaffer reject Carnapian/Hirsch/Thomasson deflationism.',
      },
      3: {
        trapName: 'Infinitist Collapse',
        whyTempting: 'Bliss/Tahko stance.',
        refutation: 'Both Sider (Completeness/Purity) and Schaffer (Foundationalist whole) fiercely champion fundamentality.',
      },
    },
  },
  {
    id: 'em-q131',
    number: 131,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Chalmers Parity vs. Nozick Experience Critique',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022), Chs. 16–18',
    stem: 'How does David Chalmers refine his defense of Virtual Realism against Robert Nozick’s Experience Machine objection when considering *simulated base realities* where inhabitants initially believe their world is non-digital?',
    options: [
      'He distinguishes *harmless substrate-ignorance* (like 15th-century humans not knowing tables are made of quarks, which doesn’t make their friendships illusory) from *deceptive false beliefs about agency and other minds*',
      'He admits any simulated universe containing non-physicists turns automatically worthless morally',
      'He argues human agency inside a computer simulation is impossible unless humans memorize C++ source code',
      'He revokes Virtual Realism completely for simulated ancestors while keeping it only for VR headsets',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if simulated humans never learn their universe’s underlying substrate is cosmic digital bits rather than continuous quantum fields, their beliefs about chairs, lovers, suffering, and real choices remain truth-tracking and non-deceptive in every humanly significant respect—exactly like pre-atomic humans who didn’t know about quarks.',
    teachingTakeaway:
      'Not knowing whether atoms run on quarks or digital bits leaves ordinary truths and human dignity intact—substrate ignorance ≠ Matrix delusion.',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Collapse Error',
        whyTempting: 'Nozickian gut fear.',
        refutation: 'Chalmers passionately argues simulated lives possess full intrinsic moral dignity.',
      },
      2: {
        trapName: 'Code Requirement Absurdity',
        whyTempting: 'Conflates physical understanding with agency.',
        refutation: 'Just as you drive safely without knowing quantum chromodynamics, simulated humans act meaningfully without knowing cosmic source code.',
      },
      3: {
        trapName: 'Scope Retreat',
        whyTempting: 'Separates Matrix sims from VR headsets.',
        refutation: '*Reality+* unifies *both* VR environments and cosmic simulation hypotheses under structural realism.',
      },
    },
  },
  {
    id: 'em-q132',
    number: 132,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Digital Mind Copying & Population Ethics Collision',
    sourceAnchor: 'Nick Bostrom (2014); Jeff Sebo (2022); Eric Schwitzgebel (2015)',
    stem: 'Why does the prospect of "mind crime" (cheap mass instantiation of conscious digital subroutines during AI training or research) create a severe normative collision with traditional biological animal ethics?',
    options: [
      'Because digital compute scaling could spawn billions or trillions of short-lived suffering computational minds effortlessly—multiplying neglected moral scale far past biological habitats while remaining invisible to ordinary empathy',
      'Because software engineers refuse to write loops containing conditional `if` statements',
      'Because copying digital minds physically destroys human biological brains simultaneously',
      'Because Parfit’s Relation R proves duplicate digital minds feel zero pain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nick Bostrom coined "mind crime" for inadvertently instantiating vast populations of suffering conscious simulations during RL training or research; combined with Schwitzgebel’s No-Difference Principle and Sebo’s Moral Circle precaution, digital scaling threatens unprecedented hidden moral catastrophe unless screened proactively.',
    teachingTakeaway:
      '"Mind crime": cheap copy-paste compute scaling could quietly dwarf biological factory farming in unseen digital suffering.',
    distractorAnalysis: {
      1: {
        trapName: 'Programming Nonsense',
        whyTempting: 'Tech wordplay.',
        refutation: 'Unrelated.',
      },
      2: {
        trapName: 'Physical Teletransportation Confound',
        whyTempting: 'Parfit’s Earth-death scenario.',
        refutation: 'Copying software harms *the copied/tortured instances themselves*, without exploding biological brains.',
      },
      3: {
        trapName: 'Parfit Inversion',
        whyTempting: 'Cites Parfit.',
        refutation: 'Parfit’s Relation R *affirms* real psychological continuity and suffering in duplicates rather than denying pain.',
      },
    },
  },
  {
    id: 'em-q133',
    number: 133,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Arrhenius Sadistic vs. Repugnant Dilemma',
    sourceAnchor: 'Gustaf Arrhenius, Population Ethics (2000/forthcoming)',
    stem: 'In Gustaf Arrhenius’s impossibility theorems, what is the "Sadistic Conclusion" that typically afflicts simple theories trying to dodge Parfit’s Repugnant Conclusion by introducing *critical-level* thresholds?',
    options: [
      'If a positive critical level `c > 0` makes adding positive-welfare lives below `c` count negatively, adding a *few* severely tortured negative-utility lives can mathematically rank *better* than adding a *large* population of moderately good lives just below `c`',
      'All population theories prefer adding positive lives infinitely without trade-offs',
      'Critical-level utilitarianism proves negative suffering never counts morally',
      'Sadistic conclusions happen only when populations drop below ten individuals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Blackorby-Donaldson-Bossert’s Critical-Level Utilitarianism (`Σ(u_i - c)`) escapes the Repugnant Conclusion by treating lives below threshold `c` (say, decent level 5 when `c = 10`) as having negative net value (`-5`); yet multiplying `-5 × 1,000,000 = -5,000,000` makes torturing one person (`-100`) look *better*—the Sadistic Conclusion!',
    teachingTakeaway:
      'Raise the bar `c > 0` to dodge the Repugnant Conclusion (`+1` lives), and suddenly lots of decent `+5` lives score worse than a tiny tortured `-100` world!',
    distractorAnalysis: {
      1: {
        trapName: 'Totalism Confusion',
        whyTempting: 'Describes standard Total Utilitarianism.',
        refutation: 'Totalism generates the *Repugnant* Conclusion, whereas *Critical-Level* triggers the *Sadistic* Conclusion.',
      },
      2: {
        trapName: 'Pain-Denial Error',
        whyTempting: 'Misreads negative utility math.',
        refutation: 'Suffering counts negatively in Critical-Level math—precisely creating the bizarre comparison against many below-threshold happy lives.',
      },
      3: {
        trapName: 'Arbitrary Size Myth',
        whyTempting: 'Guesses small-N constraint.',
        refutation: 'The paradox works regardless of baseline population scale.',
      },
    },
  },
  {
    id: 'em-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Beckstead & Thomas Boundedness vs. Fanaticism',
    sourceAnchor: 'Nick Beckstead & Teruji Thomas, "A Paradox for Tiny Probabilities and Enormous Values" (Noûs, 2024)',
    stem: 'What troubling trade-off did Nick Beckstead and Teruji Thomas demonstrate between escaping "Pascal’s Mugging fanaticism" and preserving ordinary transitivity/stochastic dominance in ethics?',
    options: [
      'Any non-fanatical decision rule (e.g., bounded utility or risk-weighting like Buchak’s REU) that completely refuses unbounded tiny-probability trade-offs violates *either* completeness/transitivity, statewise dominance, or separability across background world stakes',
      'Bounding moral utility guarantees zero conflict with expected-value transitivity',
      'Pascal’s Mugging actually strengthens ordinary non-consequentialist deontology trivially',
      'Finite world populations can never trigger expected-value trade-off tensions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Beckstead & Thomas (2024) proved an "impossibility-style" decision theorem: rejecting fanaticism (insisting small odds of immense good never beat sure modest good) clashes directly with basic axioms of expected-value rationality (like continuity, background independence, and stochastic dominance)—explaining why even bounded/REU fixes pay steep theoretical prices.',
    teachingTakeaway:
      'Rejecting fanaticism isn’t free: Beckstead & Thomas show *non-fanatical* decision rules inevitably break dominance or separability axioms.',
    distractorAnalysis: {
      1: {
        trapName: 'Easy-Fix Illusion',
        whyTempting: 'Assumes capping utility resolves everything cleanly.',
        refutation: 'Even *bounded* linear utility remains vulnerable to huge-scale finite trade-offs, while non-linear REU breaks separability/dominance.',
      },
      2: {
        trapName: 'Non-Sequitur',
        whyTempting: 'Deontology hates EV math.',
        refutation: 'Even threshold deontologists face massive expected-catastrophe scaling puzzles.',
      },
      3: {
        trapName: 'Infinite-Only Myth',
        whyTempting: 'Confuses Pascal’s Wager (`∞`) with Pascal’s Mugging (finite astronomical).',
        refutation: 'Beckstead & Thomas prove the paradox persists even for *strictly finite* astronomical values.',
      },
    },
  },
  {
    id: 'em-q135',
    number: 135,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Greaves Epistemic Modesty vs. Expectationalism',
    sourceAnchor: 'Hilary Greaves, "Cluelessness" (2016); Christian Tarsney, "The Epistemic Challenge to Longtermism" (Synthese, 2023)',
    stem: 'How does Christian Tarsney’s mathematical modeling challenge—and partially rescue—Strong Longtermism under complex cluelessness?',
    options: [
      'Tarsney shows that while *ordinary* actions wash out rapidly via chaotic random-walk decay, specific targeted interventions (X-risk reduction) maintain non-zero expected sign across empirical stochastic models *unless* chaos decays faster than future growth',
      'Tarsney proves every single charitable act—even saving lives—equals zero expected impact identically',
      'Tarsney relies exclusively on deterministic historical prophecy to predict 10,000 CE elections',
      'Tarsney urges abandoning expected-value calculation completely for random dice rolls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modeling causal perturbations formally as decaying stochastic waves against potentially growing future populations, Tarsney (2023) demonstrates that cluelessness defeats generic "every butterfly helps" claims while leaving persistent X-risk levers sensitive to subtle empirical assumptions about perturbation decay vs. existential survival.',
    teachingTakeaway:
      'Tarsney formalizes cluelessness: generic deeds decay into noise, while X-risk levers hinge on perturbation-decay vs. future expansion rates.',
    distractorAnalysis: {
      1: {
        trapName: 'Universal Zero Collapse',
        whyTempting: 'Extreme Lenman skepticism.',
        refutation: 'Tarsney carefully separates decaying everyday ripples from persistent X-risk levers.',
      },
      2: {
        trapName: 'Prophecy Fabrication',
        whyTempting: 'Misreads mathematical projection.',
        refutation: 'Tarsney uses *stochastic probabilistic decay* models, never deterministic fortune-telling.',
      },
      3: {
        trapName: 'Irrationalist Surrender',
        whyTempting: 'Mocks cluelessness.',
        refutation: 'Tarsney advances precision inside Bayesian decision theory.',
      },
    },
  },
  {
    id: 'em-q136',
    number: 136,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Ramsey Poverty Reversal Test',
    sourceAnchor: 'John Broome, Climate Matters (2012), Ch. 8; Partha Dasgupta (2008)',
    stem: 'In evaluating the Ramsey formula `r = ρ + ηg`, what surprising sign flip occurs if catastrophic climate damages actually make future descendants *poorer* than the present generation (`g < 0`)?',
    options: [
      'The growth-discounting term `ηg` turns *negative*—meaning we ought to value an extra dollar for poorer descendants *more* heavily than a dollar today—exposing positive `ρ > 0` starkly as sheer temporal prejudice',
      'Both `ρ` and `ηg` automatically double in positive value to punish future generations',
      'Diminishing marginal utility vanishes completely whenever global GDP shrinks',
      'Ethical economists conclude negative growth makes carbon mitigation infinitely undesirable',
    ],
    correctIndex: 0,
    correctExplanation:
      'Economic growth discounting (`ηg`) is symmetrical around wealth: if climate chaos causes negative economic growth (`g < 0`), diminishing marginal utility demands *negative* discounting (`r < 0` when `ρ = 0`)—investing even harder to rescue impoverished descendants; keeping `r` high via `ρ > 0` reveals blatant bias against later dates.',
    teachingTakeaway:
      'If climate ruins future wealth (`g < 0`), real wealth-discounting flips *negative*—urging *more* sacrifice today unless biased by `ρ > 0`!',
    distractorAnalysis: {
      1: {
        trapName: 'Sign Reversal Error',
        whyTempting: 'Forgets `g` can be negative.',
        refutation: 'Negative growth `g < 0` makes `ηg < 0` mathematically.',
      },
      2: {
        trapName: 'Theory Collapse Myth',
        whyTempting: 'Assumes Ramsey fails outside boom times.',
        refutation: 'Marginal utility holds asymmetrically across both prosperity and poverty.',
      },
      3: {
        trapName: 'Policy Inversion',
        whyTempting: 'Confuses lower discount rate with less action.',
        refutation: 'A negative discount rate amplifies present mitigation urgency dramatically.',
      },
    },
  },
  {
    id: 'em-q137',
    number: 137,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Hiller vs. Sinnott-Armstrong Thresholds',
    sourceAnchor: 'Avram Hiller, "Climate Change and Individual Responsibility" (2011); Walter Sinnott-Armstrong (2005)',
    stem: 'How does Avram Hiller’s expected-harm argument defeat the common reply that "if climate warming is smooth and threshold-free, my tiny Sunday drive causes zero actual harm"?',
    options: [
      'Hiller demonstrates that *both* nonlinear tipping thresholds (lottery risk `p × H`) *and* continuous smooth damage functions yield nontrivial positive expected harm per lifetime emission—and in messy real physics, fatal weather triggers *are* sharp threshold events',
      'Hiller proves single cars emit more greenhouse gas globally than all coal power plants combined',
      'Hiller agrees personal driving is completely morally innocent and urges banning elections instead',
      'Hiller invokes Kantian divine command exclusively without calculating causal climate impacts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hiller shows Sinnott-Armstrong relies on a fragile intuition ("imperceptible increment = zero harm"); whether warming shifts discrete fatal heatwave/storm thresholds with small probability (`p × H`) or moves smooth mortality curves (`Broome`), the resulting expected harm of routine luxury driving exceeds trivial stakes.',
    teachingTakeaway:
      'Whether climate harms jump via *sharp threshold lotteries* or *smooth marginal shifts*, luxury driving carries real expected harm.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Exaggerates car impact.',
        refutation: 'Hiller grants single drives are *individually tiny*—showing tiny probabilities × huge harms still generate significant expected wrongness.',
      },
      2: {
        trapName: 'Sinnott-Armstrong Confusion',
        whyTempting: 'States Sinnott-Armstrong’s *own* conclusion!',
        refutation: 'Sinnott-Armstrong defended political-only duty; Hiller wrote specifically to *refute* him.',
      },
      3: {
        trapName: 'Methodology Misread',
        whyTempting: 'Drops causal math.',
        refutation: 'Hiller’s 2011 Monist paper explicitly computes expected causal harm.',
      },
    },
  },
  {
    id: 'em-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Caney Hybrid Model Integration',
    sourceAnchor: 'Simon Caney (2010); Henry Shue (1999)',
    stem: 'How does Simon Caney’s "Hybrid Model" avoid the sharpest counterexamples against pure Polluter Pays (PPP), pure Beneficiary Pays (BPP), and pure Ability to Pay (ATP) individually?',
    options: [
      'It assigns primary blame-based liability under PPP for post-1990 foreseeable emissions by solvent actors, while covering the *Remainder* (dead historical emitters, excusable pre-1990 emissions, poor polluters) via ATP and BPP subject to basic human-rights floors',
      'It forces developing countries to repay every industrial emission since 1750 before building hospitals',
      'It waives all mitigation duties for wealthy high-emitting nations whose coal founders died',
      'It allocates all adaptation funds randomly through a United Nations lottery',
    ],
    correctIndex: 0,
    correctExplanation:
      'Caney diagnoses how pure PPP fails on dead/ignorant/impoverished polluters, while pure ATP lets reckless rich post-1990 polluters off too lightly; his Hybrid integrates fault-based PPP where fair with capacity/benefit duties for the Remainder—always shielding subsistence rights.',
    teachingTakeaway:
      'Caney’s Hybrid = *PPP* for culpable modern polluters + *ATP/BPP* for historical/unattributable Remainder, bounded by human rights.',
    distractorAnalysis: {
      1: {
        trapName: 'Subsistence Violation',
        whyTempting: 'Extreme PPP caricature.',
        refutation: 'Caney explicitly insulates poor populations’ basic rights from punitive poverty traps.',
      },
      2: {
        trapName: 'Historical Loophole Abuse',
        whyTempting: 'Exploits dead-polluter defense.',
        refutation: 'ATP and BPP step in immediately when historical polluters are deceased.',
      },
      3: {
        trapName: 'Arbitrary Randomization',
        whyTempting: 'Pure invention.',
        refutation: 'Caney constructs principled normative distribution rules.',
      },
    },
  },
  {
    id: 'em-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Nguyen Agential Capture vs. Value Capture',
    sourceAnchor: 'C. Thi Nguyen, "Transparency Is Surveillance" / "How Twitter Gamifies Communication" (2021)',
    stem: 'Why does C. Thi Nguyen warn that institutional demands for hyper-quantified "transparency" (like university ranking metrics or standardized rubrics) can undermine genuine expertise and trust?',
    options: [
      'Because forcing nuanced expert judgments into legible public scorecards erases tacit contextual wisdom ("value capture"), inviting gaming and letting outsiders audit formulas instead of cultivating healthy vulnerability-trust',
      'Because published financial budgets inherently violate mathematical privacy rights',
      'Because Nguyen advocates secret authoritarian bureaucracies operating without public review',
      'Because spreadsheets fail completely to add whole integers above one thousand',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his analysis of metricized institutions, Nguyen shows simplified "audit-friendly" numerical metrics strip out unquantifiable expert judgment—replacing deep professional care with Goodhart-style score-chasing and breaking authentic epistemic trust.',
    teachingTakeaway:
      'Hyper-legible scorecards replace expert subtlety with score-chasing (*Value Capture* + Goodhart’s Law).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Budget Confusion',
        whyTempting: 'Ordinary meaning of transparency.',
        refutation: 'Nguyen targets *metricized evaluation capture*, not basic anti-embezzlement bookkeeping.',
      },
      2: {
        trapName: 'Authoritarian Strawman',
        whyTempting: 'Assumes criticizing audit metrics = loving secrecy.',
        refutation: 'Nguyen calls for *dialogical qualitative accountability*, not dark-room authoritarianism.',
      },
      3: {
        trapName: 'Math Nonsense',
        whyTempting: 'Trivial distraction.',
        refutation: 'Obviously unrelated.',
      },
    },
  },
  {
    id: 'em-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Plunkett & Sundell vs. Hirsch Deflationism',
    sourceAnchor: 'David Plunkett & Tim Sundell (2013); Eli Hirsch (2009)',
    stem: 'How do David Plunkett and Tim Sundell turn Eli Hirsch’s style of verbal-dispute diagnosis upside down when applied to normative and legal arguments?',
    options: [
      'Whereas Hirsch treats discovering divergent word-meanings ("quantifier variance") as proving a dispute *substantively empty*, Plunkett & Sundell show divergent word-meanings often express *substantive metalinguistic negotiations* over normative rules',
      'Plunkett & Sundell argue all mereological debates over tables hold intense political urgency',
      'Plunkett & Sundell deny any words in English ever carry different senses across speakers',
      'Hirsch claims legal debates over "torture" are meaningless while Plunkett endorses quantifier variance in physics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Once both speakers know every fact, Hirsch declares "merely verbal—pack up and go home!"; Plunkett & Sundell reply that for normative/evaluative terms (*torture, athlete, woman, freedom*), disputing which concept-meaning ought to prevail *is* the real moral/legal fight!',
    teachingTakeaway:
      'Discovering a dispute turns on word choice dissolves ontology for Hirsch—yet ignites serious *metalinguistic negotiation* for Plunkett & Sundell.',
    distractorAnalysis: {
      1: {
        trapName: 'Mereology Overstretch',
        whyTempting: 'Merges both papers awkwardly.',
        refutation: 'Plunkett & Sundell apply metalinguistic negotiation primarily to *normative, evaluative, and high-stakes* legal/social concepts.',
      },
      2: {
        trapName: 'Univocity Error',
        whyTempting: 'Denies variance.',
        refutation: 'Metalinguistic negotiation relies precisely on competing candidate word-meanings.',
      },
      3: {
        trapName: 'Mutual Misattribution',
        whyTempting: 'Scrambles positions.',
        refutation: 'Hirsch focused on physical mereology, never calling torture debates meaningless.',
      },
    },
  },
  {
    id: 'em-q141',
    number: 141,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Strawson Challenge & Cappelen Revision',
    sourceAnchor: 'P.F. Strawson (1963) on Carnap; Herman Cappelen, Fixing Language (2018), Ch. 9',
    stem: 'Why does Herman Cappelen reject P.F. Strawson’s 1963 objection to Carnapian explication—and what alternative semantics secures continuity when concepts get engineered?',
    options: [
      'Strawson assumed preserving the *same topic* requires preserving exact *same meaning/extension*, whereas Cappelen shows *coarse-grained subject-matter/topic continuity* persists across substantial lexical revisions',
      'Cappelen accepts Strawson’s critique completely and argues philosophers must never revise any inherited word',
      'Cappelen insists Carnap invented conceptual engineering solely for poetic metaphors',
      'Strawson defended changing meanings arbitrarily while Cappelen championed rigid lexicography',
    ],
    correctIndex: 0,
    correctExplanation:
      'Strawson argued Carnap’s scientific explication merely replaces an old problem with an unrelated artificial one ("changing the subject"). Cappelen breaks that impasse by separating fine-grained semantic *meaning* (which shifts intentionally) from coarse-grained *topic* (which endures, letting reforms answer the original questions better).',
    teachingTakeaway:
      'Shift *meaning*, keep *topic*: Cappelen breaks Strawson’s 1963 Carnap stalemate cleanly.',
    distractorAnalysis: {
      1: {
        trapName: 'Surrender Error',
        whyTempting: 'Assumes Strawson won.',
        refutation: 'Cappelen explicitly rejects Strawson’s argument as resting on hyper-fine-grained topic individuation.',
      },
      2: {
        trapName: 'Poetic Distortion',
        whyTempting: 'Wild misrepresentation.',
        refutation: 'Carnap targeted rigorous scientific/logical explication (*Logical Foundations of Probability*).',
      },
      3: {
        trapName: 'Complete Inversion',
        whyTempting: 'Reverses Strawson and Cappelen.',
        refutation: 'Strawson defended ordinary conceptual analysis against Carnapian revision; Cappelen champions revision.',
      },
    },
  },
  {
    id: 'em-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Space Resources & Non-Human Intrinsic Value',
    sourceAnchor: 'James S.J. Schwartz, The Value of Science in Space Exploration (2020); Kelly Smith (2014)',
    stem: 'In James S.J. Schwartz’s synthesis of astrobiology ethics and planetary protection, why does pure instrumentalism ("protect Mars microbes solely for potential Earth medicine") fail morally?',
    options: [
      'Because resting preservation purely on speculative human pharmaceutical profit collapses the moment mining profits exceed medical odds—requiring intrinsic *epistemic/scientific* and *non-instrumental* moral protections for extraterrestrial environments',
      'Because pharmaceutical companies already manufacture Martian antibiotics on Earth',
      'Because Schwartz claims human health carries zero moral value compared to lifeless lunar dust',
      'Because astrobiology prohibits telescopes from ever observing Martian moons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schwartz shows that defending alien biospheres purely as future biomedical patents plays right into corporate cost-benefit math; safeguarding second-genesis life and pristine planetary records demands anchoring conservation in intrinsic respect and the non-commodifiable value of scientific understanding.',
    teachingTakeaway:
      'Instrumental profit arguments lose to mining dollars—only non-instrumental scientific and life-respect values protect Mars reliably.',
    distractorAnalysis: {
      1: {
        trapName: 'Science-Fiction Claim',
        whyTempting: 'Exaggerates astrobiology.',
        refutation: 'No Martian life has even been confirmed yet—precisely why premature contamination threatens irreplaceable discovery.',
      },
      2: {
        trapName: 'Anti-Human Extremism',
        whyTempting: 'Caricatures environmental ethics.',
        refutation: 'Schwartz prioritizes genuine human needs while challenging greedy off-world extractivism.',
      },
      3: {
        trapName: 'Telescope Absurdity',
        whyTempting: 'Confuses physical landing with remote observation.',
        refutation: 'Remote telescopes pose zero contamination risk and are championed by Schwartz.',
      },
    },
  },
  {
    id: 'em-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'Metametaphysics, Grounding & Ontological Deflationism',
    topic: 'Dasgupta vs. Bennett Meta-Grounding Comparison',
    sourceAnchor: 'Shamik Dasgupta (2014); Karen Bennett (2011); Louis deRosset (2013)',
    stem: 'What sharp theoretical divergence separates Karen Bennett / Louis deRosset’s "straightforward upward" meta-grounding from Shamik Dasgupta’s "rationalist autonomous" account?',
    options: [
      'Bennett/deRosset argue the base fact `A` *directly* grounds `[A grounds B]`, whereas Dasgupta objects that `A` alone cannot explain *why* `A` suffices for `B` unless supplemented by an ungrounded *autonomous essence fact* linking `A` and `B`',
      'Dasgupta insists physical atoms never ground composite objects, whereas Bennett denies physicalism',
      'Bennett argues meta-grounding chains run circularly back to `B`, whereas Dasgupta embraces infinite regress',
      'Both conclude that grounding questions are meaningless linguistic mistakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suppose microphysical `P` grounds consciousness `C`. If `P` alone grounded `[P grounds C]` (Bennett/deRosset), Dasgupta asks *what explains the physicalist bridge itself*—arguing physicalists need an *autonomous essence/definition fact* about `C` (which is apt for grounding yet requires none) alongside `P` to ground `[P grounds C]`.',
    teachingTakeaway:
      'Bennett/deRosset: `P` alone grounds `[P grounds C]`; Dasgupta: `P` + *autonomous essence of C* jointly explain why `P` grounds `C`.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Physicalist Fabrication',
        whyTempting: 'Dasgupta wrote "The Possibility of Physicalism."',
        refutation: 'Dasgupta specifically crafted his rationalist meta-grounding *to make physicalism coherent*, not refute physicalism.',
      },
      2: {
        trapName: 'Regress Swap',
        whyTempting: 'Mixes Bliss/Thompson coherentism/infinitism.',
        refutation: 'Neither Bennett nor Dasgupta invokes cyclic or infinite regress here.',
      },
      3: {
        trapName: 'Deflationist Assignment',
        whyTempting: 'Hirsch/Carnap confusion.',
        refutation: 'Both Bennett and Dasgupta are leading *heavyweight* grounding theorists.',
      },
    },
  },
  {
    id: 'em-q144',
    number: 144,
    tier: 'Expert',
    subfield: 'Experimental Philosophy & Empirical Methodology',
    topic: 'X-Phi Moral vs. Semantic Debunking Scope',
    sourceAnchor: 'Joshua Knobe (2010); Jonathan Weinberg (2007); Edouard Machery (2017)',
    stem: 'Why does Edouard Machery argue in *Philosophy Within Its Proper Bounds* (2017) that philosophical thought experiments face a persistent epistemic danger of "unreliability" rather than total dismissal of philosophy?',
    options: [
      'Because philosophical "weird" cases (teletransporters, twin earths, Swampman) purposefully detach concepts from everyday ecological cues, causing unreliable framing/demographic noise—meaning philosophy should restrict modal case-appeals to ordinary well-calibrated bounds and embrace empirical psychology',
      'Because Machery concludes every normative moral philosophy paper since Plato is factually false',
      'Because Machery proposes replacing philosophy departments entirely with organic chemistry labs',
      'Because cross-cultural studies found identical intuition rates across 100% of world cultures',
    ],
    correctIndex: 0,
    correctExplanation:
      'Machery (2017) presents moderate "methodological parochialism": extreme sci-fi philosophical cases trigger disturbingly unstable demographic and presentation-order noise because human concepts evolved for normal terrestrial use—urging modal modesty while preserving conceptual engineering and empirically grounded philosophy.',
    teachingTakeaway:
      'Weird sci-fi cases break ordinary conceptual calibration: Machery urges *modal humility* rather than throwing out all philosophy.',
    distractorAnalysis: {
      1: {
        trapName: 'Total Nihilism Caricature',
        whyTempting: 'Exaggerates Machery’s title.',
        refutation: 'Note his title: *Within Its Proper Bounds*—not "Abolishing Philosophy."',
      },
      2: {
        trapName: 'Chemistry Reduction Joke',
        whyTempting: 'Scientism caricature.',
        refutation: 'Machery links philosophy with empirical cognitive science and conceptual engineering.',
      },
      3: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Reverses Machery’s multi-site data.',
        refutation: 'Machery’s international project specifically documented systematic cultural variation.',
      },
    },
  },
  {
    id: 'em-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'Philosophy of Information, Infosphere & Digital Ethics',
    topic: 'Floridi Levels of Abstraction & Relativism Guard',
    sourceAnchor: 'Luciano Floridi, The Philosophy of Information (2011), Ch. 3',
    stem: 'How does Floridi’s formal definition of a Level of Abstraction (`LoA` as a finite set of typed observables) prevent his system from collapsing into "anything-goes relativism"?',
    options: [
      'Because while an observer selects *which* observables constitute the interface (e.g., legal vs. chemical), once the LoA is fixed, the external system’s real structural constraints (*dedomena*) objectively determine which statements come out true or false',
      'Because Floridi claims only one single physical LoA exists across all of science and ethics',
      'Because mathematical logic allows contradictory claims inside a single LoA',
      'Because typed observables depend solely on emotional political polling',
    ],
    correctIndex: 0,
    correctExplanation:
      'Selecting whether to inspect a car at `LoA_mechanic` (torque, oil pressure) or `LoA_insurer` (market price, crash history) is pragmatic; yet *given* `LoA_mechanic`, whether the brake pad measures 2mm or 12mm is strictly non-arbitrary objective truth constrained by reality.',
    teachingTakeaway:
      'Choosing your lens (LoA) is pragmatic; what appears *through* that lens is objectively constrained by real worldly structure!',
    distractorAnalysis: {
      1: {
        trapName: 'Monistic Reductionism',
        whyTempting: 'Physicalist reduction.',
        refutation: 'Floridi defends irreducible *pluralism* of LoAs without relativism.',
      },
      2: {
        trapName: 'Dialetheist Confusion',
        whyTempting: 'Mixes paraconsistent logic.',
        refutation: 'Floridi enforces strict logical consistency within any chosen LoA.',
      },
      3: {
        trapName: 'Political Subjectivism',
        whyTempting: 'Understates empirical rigor.',
        refutation: 'Typed observables map formal empirical/conceptual domains cleanly.',
      },
    },
  },
  {
    id: 'em-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'Digital Ontology, Simulation & Virtual Reality',
    topic: 'Simulation Argument & Causal Closure Worry',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022); Nick Bostrom (2003)',
    stem: 'If our universe is an ancestor simulation running on a base-reality server, what subtle dualist/interactionist implication arises—and how does Chalmers’s structuralism avoid Cartesian spooky-substance problems?',
    options: [
      'Base-reality hardware underpins our simulated physical laws just like underlying computational reality—avoiding immaterial ghostly minds because both simulator hardware and our virtual physics belong to coherent physical/computational levels',
      'Simulation automatically proves human minds float freely outside all causal computation',
      'Virtual electrons break conservation of energy randomly every three seconds inside base physics',
      'Base-reality simulators themselves cannot possess physical bodies or laws',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers notes in *Reality+* that a "Creator Simulator" acts formally like a higher-level causal physical layer ("simulation creationism" without supernatural non-physical ghosts): our physical spacetime is realized computationally inside a broader causal cosmos without Cartesian immaterial substance puzzles.',
    teachingTakeaway:
      'Even if simulated from "above," the base simulator operates through intelligible computational physics—no supernatural ghostly interaction gap.',
    distractorAnalysis: {
      1: {
        trapName: 'Ghost-in-Machine Misread',
        whyTempting: 'Equates simulation with dualism.',
        refutation: 'Simulated consciousness still runs computationally inside causal simulation architecture.',
      },
      2: {
        trapName: 'Chaos Fabrication',
        whyTempting: 'Assumes bugs run rampant.',
        refutation: 'Conservation laws hold tightly within consistent simulated physics.',
      },
      3: {
        trapName: 'Infinite Regress Dogma',
        whyTempting: 'Simulators might also be simulated.',
        refutation: 'Simulations can run on physical base hardware at the bottom (and regress ends finitely under physical compute limits).',
      },
    },
  },
  {
    id: 'em-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'Longtermism, Existential Risk & Population Ethics',
    topic: 'Parfit/MacAskill Lock-In vs. Moral Circle Progress',
    sourceAnchor: 'William MacAskill, What We Owe the Future (2022), Chs. 3–4, 9',
    stem: 'Why does William MacAskill argue that avoiding premature "moral lock-in" matters equally alongside preventing extinction, even if present humanity sincerely thinks its current ethics is already enlightened?',
    options: [
      'Because historical humans repeatedly held brutal blind spots (chattel slavery, factory farming, subjugation) while feeling morally confident—so freezing *today’s* norms permanently via superintelligent enforcement could lock in unrecognized cosmic atrocities',
      'Because moral norms never improve over historical centuries',
      'Because MacAskill urges abolishing all constitutional human rights immediately to avoid lock-in',
      'Because digital AI systems refuse to execute written legal principles',
    ],
    correctIndex: 0,
    correctExplanation:
      'MacAskill connects moral humility directly to existential governance: just as moral circle expansion uncovered horrifying past blind spots, today’s blind spots (potentially around non-human animals, digital minds, or future generations) urge preserving open constitutional plasticity rather than eternal value freeze.',
    teachingTakeaway:
      'Don’t hardcode 21st-century ethics in eternal steel—every past century missed moral horrors that later progress exposed.',
    distractorAnalysis: {
      1: {
        trapName: 'Pessimistic Stagnation Error',
        whyTempting: 'Cites human error.',
        refutation: 'MacAskill emphasizes massive *real moral progress* (e.g., abolition) to prove future progress needs room to grow.',
      },
      2: {
        trapName: 'Anarchist Distortion',
        whyTempting: 'Confuses avoiding rigid freeze with burning constitutions.',
        refutation: 'Keeping *democratic self-correction* open preserves rights while guarding against irreversible totalitarian lock-in.',
      },
      3: {
        trapName: 'Alignment Reversal',
        whyTempting: 'Actually the *opposite* risk!',
        refutation: 'The danger is precisely that AI enforces flawed human specs *too faithfully forever*.',
      },
    },
  },
  {
    id: 'em-q148',
    number: 148,
    tier: 'Expert',
    subfield: 'Climate Justice, Discounting & Intergenerational Ethics',
    topic: 'Shue vs. Carbon Offset Commodification',
    sourceAnchor: 'John Broome (2012); Henry Shue (1993); Stephen Gardiner (2011)',
    stem: 'Where do climate ethicists like Stephen Gardiner clash subtly with John Broome’s enthusiasm for private carbon offsetting as discharging individual justice duties?',
    options: [
      'Gardiner warns flawed commercial offset markets and "moral licensing" illusions risk turning offsets into modern *moral corruption* indulgences if they weaken systemic political reform, whereas Broome defends strictly *verified, truly additional* offsets as real non-harm',
      'Gardiner believes burning jet fuel actually cools the upper atmosphere naturally',
      'Broome argues individuals ought never pay money to reduce greenhouse emissions anywhere',
      'Both agree personal carbon footprints carry zero ethical relevance whatsoever',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Broome insists genuinely *additional, permanent* offsets literally cancel one’s net atmospheric harm (fulfilling private no-harm justice), critical climate ethicists warn dubious commercial offsets frequently lack additionality and breed self-indulgent complacency ("paid my penance, now fly freely") delaying structural decarbonization.',
    teachingTakeaway:
      'Broome: *Verified real offsets* satisfy private no-harm; Critics/Gardiner: *Shoddy offsets* act like medieval indulgences fueling moral corruption.',
    distractorAnalysis: {
      1: {
        trapName: 'Climate Physics Absurdity',
        whyTempting: 'Sulfate contrail confusion.',
        refutation: 'Aviation emits net warming CO₂ and high-altitude radiative forcing.',
      },
      2: {
        trapName: 'Exact Position Flip',
        whyTempting: 'Reverses Broome.',
        refutation: 'Broome famously champions high-quality offsetting *as a strict duty*.',
      },
      3: {
        trapName: 'Inefficacy Collapse',
        whyTempting: 'Sinnott-Armstrong’s extreme view.',
        refutation: 'Both Broome and Gardiner recognize serious personal moral responsibilities.',
      },
    },
  },
  {
    id: 'em-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Posthuman Ethics vs. Planetary Colonialism',
    sourceAnchor: 'Rosi Braidotti (2013); Donna Haraway (2016); James Schwartz (2020)',
    stem: 'How do critical posthumanist critiques of the "Anthropocene" label (e.g., Haraway’s "Capitalocene / Chthulucene") align conceptually with James Schwartz’s space-ethics critique of billionaire Mars settlement?',
    options: [
      'Both expose how abstract appeals to universal "human destiny" mask narrow extractive elites while erasing ecological interdependence, multispecies stakes, and non-human planetary integrity',
      'Both argue that humanity should cease studying astronomy and delete environmental ecology programs',
      'Both endorse privatizing every asteroid and lunar crater solely for rapid resource liquidation',
      'Both claim climate change is physically beneficial for deep-sea ecosystems',
    ],
    correctIndex: 0,
    correctExplanation:
      'Haraway and Braidotti critique how "humanity" as a generic hero conceals uneven capitalist/colonial extraction inside Earth’s biosphere—precisely mirroring Schwartz & Milligan’s warning that frontier space rhetoric masks elite appropriation of cosmic commons and risks exporting earthly extractive habits off-world.',
    teachingTakeaway:
      'Critical Posthumanism + Space Ethics unite against "Manifest Destiny": don’t cloak narrow extraction in grand speeches about "Humanity’s Cosmic March."',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Science Misread',
        whyTempting: 'Confuses critique of extractivism with hatred of science.',
        refutation: 'Both Haraway (a biologist by training) and Schwartz strongly celebrate pure planetary/ecological science.',
      },
      2: {
        trapName: 'Total Inversion',
        whyTempting: 'Describes the extractivist target.',
        refutation: 'Both fiercely *oppose* private resource liquidation of commons.',
      },
      3: {
        trapName: 'Ecological Falsehood',
        whyTempting: 'Nonsensical distortion.',
        refutation: 'Ocean warming and acidification devastate marine habitats.',
      },
    },
  },
  {
    id: 'em-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'Epistemic Architecture, Conceptual Engineering & Posthuman Frontiers',
    topic: 'Cross-Frontier 21st-Century Architectural Unity',
    sourceAnchor: 'Knobe (2010); Floridi (2014); Fine (2012); Chalmers (2022); Ord (2020); Gardiner (2011); Nguyen (2020); Cappelen (2018)',
    stem: 'Synthesizing all seven emerging frontiers, which deeper philosophical transformation characterizes twenty-first-century philosophy compared to mid-twentieth-century logical empiricism?',
    options: [
      'Philosophy has transitioned from seeking neutral armchair linguistic/phenomenal foundations toward modeling *empirically audited cognition, hyperintensional & digital-informational structure, non-anthropocentric/intergenerational scale, and deliberate engineering of concepts and epistemic trust*',
      'Twenty-first-century philosophy unanimously abandoned metaphysics, ethics, and formal logic in favor of pure historical biography',
      'Emerging philosophers unanimously agreed that armchair intuitions are infallible, climate discounting should stay high, and concepts must never change',
      'Contemporary frontiers concluded that online echo chambers, simulation probabilities, and AI moral status lie outside serious rational inquiry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across X-Phi (auditing cognitive baselines), Information/Digital Realism (`LoA`, *Reality+*), Metametaphysics (Grounding/Ontologese/Easy Ontology), Longtermism/Climate (deep future scales & corruption), and Conceptual Engineering/Echo Chambers/Posthumanism, emerging philosophy pairs formal rigor with empirical realism and active normative institution-building.',
    teachingTakeaway:
      '21st-century philosophy = *empirical self-audit + hyperintensional/digital ontology + deep-future ethics + deliberate engineering of concepts and trust*.',
    distractorAnalysis: {
      1: {
        trapName: 'Antiquarian Retreat',
        whyTempting: 'Stereotype of philosophy as pure history.',
        refutation: 'Metametaphysics, X-Phi, X-risk, and AI/digital ethics mark an explosive revival of constructive metaphysics and normative theory.',
      },
      2: {
        trapName: 'Total Consensus Inversion',
        whyTempting: 'Flips every frontier finding.',
        refutation: 'Each listed claim gets challenged forcefully across the entire emerging canon.',
      },
      3: {
        trapName: 'Dismissive Gatekeeping',
        whyTempting: 'Old-school disciplinary snobbery.',
        refutation: 'Top contemporary journals (*Ethics, Mind, Phil Review, Noûs*) treat all these topics as central philosophy.',
      },
    },
  },
];
