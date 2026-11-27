import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  "id": "emerging-philosophy",
  "code": "23",
  "title": "Emerging Fields",
  "subtitle": "Experimental Philosophy, Philosophy of Information, Metametaphysics & X-Risk",
  "group": "Society, Applied & Emerging",
  "guideWords": "X-PHI — INFOSPHERE",
  "summary": "Emerging Fields surveys the newest methodological and normative frontiers of twenty-first-century philosophy: Experimental Philosophy (X-Phi), Floridi’s Philosophy of Information, contemporary Metametaphysics (grounding, structure, and easy ontology), Existential Risk and Longtermism, Gardiner’s Climate Ethics, and Nguyen’s social epistemology of epistemic bubbles and echo chambers.",
  "primarySources": [
    "Joshua Knobe, \"Intentional Action and Side Effects in Ordinary Language\" (Analysis, 2003)",
    "Jonathan Weinberg, Shaun Nichols & Stephen Stich, \"Normativity and Epistemic Intuitions\" (Philosophical Topics, 2001)",
    "Luciano Floridi, The Philosophy of Information (2011) & The Fourth Revolution (2014)",
    "David Chalmers, David Manley & Ryan Wasserman (eds.), Metametaphysics (2009: Chalmers, Schaffer, Hirsch)",
    "Theodore Sider, Writing the Book of the World (2011) & Kit Fine, \"Guide to Ground\" (2012)",
    "Toby Ord, The Precipice: Existential Risk and the Future of Humanity (2020) & William MacAskill, What We Owe the Future (2022)",
    "Stephen M. Gardiner, A Perfect Moral Storm: The Ethical Tragedy of Climate Change (2011)",
    "C. Thi Nguyen, \"Echo Chambers and Epistemic Bubbles\" (Episteme, 2020)"
  ],
  "etymologyLexicon": [
    {
      "term": "Experimental Philosophy (X-Phi)",
      "tradition": "Empirical & Analytic Methodology",
      "meaning": "Systematic empirical investigation of folk philosophical intuitions across populations and experimental framings to test, critique, or explain the psychological sources of armchair conceptual judgments.",
      "source": "Knobe & Nichols (eds.), Experimental Philosophy (2008)"
    },
    {
      "term": "Infosphere & Inforgs",
      "tradition": "Philosophy of Information",
      "meaning": "The total informational environment (both digital and offline) constituted by informational entities, processes, and interactions, inhabited by humans and artificial agents alike as connected informational organisms (inforgs).",
      "source": "Luciano Floridi, The Fourth Revolution (2014)"
    },
    {
      "term": "Level of Abstraction (LoA)",
      "tradition": "Formal Epistemology & Information Ethics",
      "meaning": "A finite set of typed observables defining the epistemic interface through which a system is modeled, mediating between naive realism and arbitrary relativism.",
      "source": "Luciano Floridi, The Philosophy of Information (2011), Ch. 3"
    },
    {
      "term": "Metaphysical Grounding",
      "tradition": "Post-Quinean Metametaphysics",
      "meaning": "A hyperintensional, asymmetric, non-causal relation of constitutive dependence (\"in virtue of\") linking derivative facts to more fundamental facts.",
      "source": "Kit Fine (2001, 2012); Jonathan Schaffer, \"On What Grounds What\" (2009)"
    },
    {
      "term": "Joint-Carving Structure",
      "tradition": "Heavyweight Metametaphysics",
      "meaning": "Objective structural privilege in reality extending beyond Lewisian natural predicates to logical quantifiers, modality, and tense, demarcating substantive from merely verbal disputes.",
      "source": "Theodore Sider, Writing the Book of the World (2011)"
    },
    {
      "term": "Existential Risk (X-Risk)",
      "tradition": "Global Priorities & Future Ethics",
      "meaning": "A hazard that threatens the premature extinction of Earth-originating intelligent life or the permanent and drastic destruction of its potential for desirable future development.",
      "source": "Nick Bostrom (2013); Toby Ord, The Precipice (2020)"
    },
    {
      "term": "Moral Corruption",
      "tradition": "Climate & Intergenerational Ethics",
      "meaning": "The subversion of moral judgment under structural temptations (dispersion of cause/effect and backloading harms onto future generations) into self-serving rationalizations and distraction.",
      "source": "Stephen M. Gardiner, A Perfect Moral Storm (2011)"
    },
    {
      "term": "Echo Chamber vs. Epistemic Bubble",
      "tradition": "Social Epistemology",
      "meaning": "An epistemic bubble merely omits outside voices by passive filtering and breaks when exposed to counter-evidence; an echo chamber actively discredits outside sources so counter-evidence reinforces insider distrust.",
      "source": "C. Thi Nguyen, \"Echo Chambers and Epistemic Bubbles\" (2020)"
    }
  ],
  "progressionLadder": [
    {
      "tier": "Basic",
      "focus": "Core vocabularies of 21st-century emerging subfields",
      "competency": "Identify the Knobe Effect, Floridi’s Infosphere and General Definition of Information, existential vs. ordinary catastrophic risks, and the difference between epistemic bubbles and echo chambers.",
      "diagnosticCheck": "Can you explain why exposing an echo chamber member to reliable outside facts often backfires, unlike bursting an epistemic bubble?"
    },
    {
      "tier": "Intermediate",
      "focus": "Methodological disputes and core conceptual distinctions",
      "competency": "Contrast negative vs. positive X-Phi, semantic information vs. misinformation (Floridi’s veridicality thesis), Schaffer’s grounding vs. Quine’s existence questions, and Gardiner’s three climate storms.",
      "diagnosticCheck": "Can you explain how Schaffer shifts metaphysics from Quine’s \"what exists?\" to Aristotle’s \"what grounds what?\""
    },
    {
      "tier": "Advanced",
      "focus": "Technical metametaphysics, longtermist population axiology, and expertise defenses",
      "competency": "Evaluate Sider’s structural substantivity against Hirsch’s quantifier variance and Thomasson’s easy ontology, Williamson/Sosa’s expertise defense against negative X-Phi, and Greaves & MacAskill’s strong longtermism against cluelessness.",
      "diagnosticCheck": "Can you articulate why Fine and Schaffer reject modal supervenience as an adequate analysis of metaphysical grounding?"
    },
    {
      "tier": "Expert",
      "focus": "Cross-field formal syntheses and foundational objections",
      "competency": "Diagnose how hyperintensionality in grounding, non-identity & cluelessness in longtermism, LoA-relativity in ISR, and socio-epistemic trust dynamics interlock across contemporary philosophy.",
      "diagnosticCheck": "Can you compare Chalmers’s ontological anti-realism (Carnapian internal/external) with Sider’s Ontologese realism and Thomasson’s Easy Ontology?"
    }
  ],
  "coreConcepts": [
    {
      "id": "em-xphi-knobe",
      "name": "The Knobe Effect & Negative vs. Positive X-Phi",
      "tier": "Intermediate",
      "definition": "Experimental findings initiated by Joshua Knobe showing that moral valence systematically shapes ordinary attributions of intentionality, motivating both negative X-Phi (debunking armchair intuitions) and positive X-Phi (mapping human conceptual cognition).",
      "mechanism": "When a CEO foresees that a profit-making plan will harm the environment as a side effect, ~82% judge the harm intentional; when the exact same structural scenario helps the environment, ~77% judge the help unintentional—revealing evaluative entanglement in folk concepts.",
      "primarySource": "Joshua Knobe, \"Intentional Action and Side Effects in Ordinary Language\" (2003); Weinberg, Nichols & Stich (2001)",
      "recallAnchor": "Moral asymmetry drives folk intentionality: foreseen harm = intentional, foreseen help = unintentional."
    },
    {
      "id": "em-floridi-pi",
      "name": "Philosophy of Information, LoA & Veridicality",
      "tier": "Intermediate",
      "definition": "Luciano Floridi’s systematic philosophy defining semantic information as well-formed, meaningful, and truthful data, modeled via Levels of Abstraction within an overarching Informational Structural Realism (ISR).",
      "mechanism": "By enforcing the veridicality thesis (false \"information\" is misinformation/disinformation, not semantic information) and indexing ontology to Levels of Abstraction, Floridi bridges epistemology, computer science, and ethics without naive representationalism.",
      "primarySource": "Luciano Floridi, The Philosophy of Information (2011)",
      "recallAnchor": "Semantic Information = Data + Well-Formed + Meaningful + True (LoA-indexed)."
    },
    {
      "id": "em-metametaphysics",
      "name": "Grounding, Joint-Carving & Ontological Deflationism",
      "tier": "Advanced",
      "definition": "The contemporary debate over whether ontological disputes track deep worldly structure (Sider’s joint-carving, Schaffer’s grounding) or dissolve as merely verbal or conceptually easy (Hirsch’s quantifier variance, Chalmers’s anti-realism, Thomasson’s easy ontology).",
      "mechanism": "Schaffer shifts ontology from flat Quinean lists of what exists to hierarchical grounding trees (\"what is fundamental?\"); Sider anchors substantivity in whether competing terms carve reality’s joints; deflationists reply that existence questions have either trivial conceptual answers or Carnapian pragmatic status.",
      "primarySource": "Chalmers, Manley & Wasserman (eds.), Metametaphysics (2009); Sider (2011); Thomasson (2015)",
      "recallAnchor": "Heavyweight: Grounding & S-structure; Lightweight/Easy: Quantifier variance & conceptual-plus-empirical existence."
    },
    {
      "id": "em-xrisk-longtermism",
      "name": "Existential Risk & Axiological Longtermism",
      "tier": "Intermediate",
      "definition": "The view that safeguarding humanity against permanent civilizational collapse or extinction (X-risk) and positively shaping the vast accessible future (longtermism) are paramount moral priorities.",
      "mechanism": "Because future generations could vastly outnumber present humans, even small reductions in anthropogenic existential risk (unaligned AI, engineered pandemics, nuclear war) or durable trajectory improvements carry enormous expected moral value—subject to epistemic \"cluelessness\" and population-ethics constraints.",
      "primarySource": "Toby Ord, The Precipice (2020); William MacAskill, What We Owe the Future (2022); Greaves & MacAskill (2021)",
      "recallAnchor": "X-risk destroys all future potential; longtermism weighs vast future stakes against causal tractability."
    },
    {
      "id": "em-climate-storm",
      "name": "Gardiner’s Perfect Moral Storm & Moral Corruption",
      "tier": "Intermediate",
      "definition": "Stephen Gardiner’s structural diagnosis of climate inaction as the convergence of global, intergenerational, and theoretical storms that invite self-deceptive moral corruption.",
      "mechanism": "Spatial dispersion (global tragedy of the commons), temporal dispersion (each generation can pass costs forward without receiving reciprocity from future people), and weak normative/economic tools (e.g., aggressive discounting) converge to mask buck-passing under noble-sounding rationalizations.",
      "primarySource": "Stephen M. Gardiner, A Perfect Moral Storm (2011)",
      "recallAnchor": "Global + Intergenerational + Theoretical storms → temptation to Moral Corruption."
    },
    {
      "id": "em-bubbles-echo",
      "name": "Epistemic Bubbles vs. Echo Chambers",
      "tier": "Basic",
      "definition": "C. Thi Nguyen’s structural distinction between passive informational omission (epistemic bubbles) and active credential-discrediting social architectures (echo chambers).",
      "mechanism": "While an epistemic bubble merely leaves out external sources via algorithmic curation or homophily, an echo chamber inoculates members against outside testimony in advance—turning disconfirming evidence into apparent proof of an external conspiracy.",
      "primarySource": "C. Thi Nguyen, \"Echo Chambers and Epistemic Bubbles\" (2020)",
      "recallAnchor": "Bubbles omit (fragile); Echo chambers actively discredit outsiders (cult-like resilience)."
    }
  ],
  "conceptualChains": [
    {
      "id": "em-chain-xphi",
      "title": "From Armchair Intuitions to the X-Phi & Expertise Debate",
      "arcSummary": "Traces how empirical variation in thought-experiment responses challenged traditional analytic methodology and prompted the expertise defense.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Method of Cases",
          "thinkerOrText": "Classic Analytic Philosophy (Gettier, Kripke, Trolley)",
          "claim": "Philosophers test conceptual analyses against intuitive verdicts on hypothetical thought experiments.",
          "transitionWhy": "This presupposes that philosophical intuitions reliably track shared concepts or modal truths rather than cultural/framing artifacts."
        },
        {
          "stepNumber": 2,
          "label": "Demographic & Framing Instability",
          "thinkerOrText": "Weinberg, Nichols & Stich (2001); Machery et al. (2004)",
          "claim": "Epistemic and semantic intuitions (Truetemp, Gödel/Schmidt) vary across cultural backgrounds and presentation order.",
          "transitionWhy": "If intuitions shift with morally irrelevant factors, Negative X-Phi argues armchair reliance on them lacks evidential warrant."
        },
        {
          "stepNumber": 3,
          "label": "Cognitive Mechanism Mapping",
          "thinkerOrText": "Knobe (2003); Nichols & Knobe (2007)",
          "claim": "Moral evaluation and affect-laden vs. abstract framing systematically drive folk judgments of intentionality and free will.",
          "transitionWhy": "Positive X-Phi shifts focus toward modeling human conceptual architecture rather than purely debunking."
        },
        {
          "stepNumber": 4,
          "label": "The Expertise & Counterfactual Defense",
          "thinkerOrText": "Williamson (2007); Sosa (2007)",
          "claim": "Trained philosophers deploy refined counterfactual judgment rather than mystically infallible \"intuitions,\" though X-Phi tests whether expertise actually eliminates bias.",
          "transitionWhy": "The methodological frontier now investigates empirically *when* trained philosophical judgment outperforms or mirrors folk bias."
        }
      ]
    },
    {
      "id": "em-chain-metametaphysics",
      "title": "From Quinean Flat Ontology to Grounding & Easy Ontology",
      "arcSummary": "Follows the revival of structured metaphysics and the deflationary pushback against heavyweight existence debates.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Quinean Existence Criterion",
          "thinkerOrText": "W.V.O. Quine, \"On What There Is\" (1948)",
          "claim": "Ontology asks \"what exists?\"—answered by the values of bound variables in our best regimented scientific theory.",
          "transitionWhy": "Quine’s flat inventory makes numbers, tables, and fundamental particles all equally \"exist,\" obscuring priority."
        },
        {
          "stepNumber": 2,
          "label": "The Grounding Turn",
          "thinkerOrText": "Jonathan Schaffer (2009); Kit Fine (2001, 2012)",
          "claim": "Metaphysics is fundamentally about *what grounds what*—hierarchical, hyperintensional explanatory priority rather than mere existence.",
          "transitionWhy": "Even if tables and holes trivially exist, metaphysics asks whether wholes ground parts or parts ground wholes."
        },
        {
          "stepNumber": 3,
          "label": "Structural Joint-Carving",
          "thinkerOrText": "Theodore Sider, Writing the Book of the World (2011)",
          "claim": "A metaphysical dispute is substantive if and only if rival candidate meanings differ in how well they carve objective reality at its joints (S-structure).",
          "transitionWhy": "This answers Carnapian skepticism by giving quantifiers themselves objective structural privilege."
        },
        {
          "stepNumber": 4,
          "label": "Deflationary & Easy Pushback",
          "thinkerOrText": "Eli Hirsch (2009); Amie Thomasson (2015)",
          "claim": "Ordinary existence disputes (e.g., composite objects) settle easily via application conditions of sortal terms plus empirical facts, rendering heavyweight *Ontologese* unmotivated.",
          "transitionWhy": "Contemporary metametaphysics turns directly on whether structural *Ontologese* is genuinely intelligible and explanatory."
        }
      ]
    },
    {
      "id": "em-chain-longtermism",
      "title": "From Existential Risk to Strong Longtermism & Cluelessness",
      "arcSummary": "Shows how expected-value aggregation across vast future populations yields longtermism and triggers the epistemic cluelessness problem.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Astronomical Potential & X-Risk",
          "thinkerOrText": "Bostrom (2003, 2013); Toby Ord (2020)",
          "claim": "Humanity could endure for millions of years and countless lives; an existential catastrophe permanently forecloses all of that potential.",
          "transitionWhy": "Preventing permanent extinction or civilizational lock-in becomes vastly weightier than merely short-term fluctuations."
        },
        {
          "stepNumber": 2,
          "label": "Axiological Longtermism",
          "thinkerOrText": "Greaves & MacAskill (2021); MacAskill (2022)",
          "claim": "In expectation, the moral value of an action is dominated by its effects on the long-term future (strong longtermism).",
          "transitionWhy": "Requires identifying interventions whose positive directional sign persists robustly over centuries or millennia."
        },
        {
          "stepNumber": 3,
          "label": "Cluelessness & Causal Washout",
          "thinkerOrText": "James Lenman (2000); Hilary Greaves (2016)",
          "claim": "Tiny perturbations ripple chaotically through history, making long-run expected consequences epistemically inscrutable (\"complex cluelessness\").",
          "transitionWhy": "If most near-term good deeds have unknowable long-run signs, maximizing expected future value threatens decision paralysis."
        },
        {
          "stepNumber": 4,
          "label": "Persistent Targets & Non-Consequentialist Anchors",
          "thinkerOrText": "MacAskill (2022); Gardiner (2011)",
          "claim": "Longtermists focus on persistent directional levers (X-risk reduction, preventing bad lock-in, slowing dangerous tech), while climate/deontic ethicists add rights-based duties to near and distant successors.",
          "transitionWhy": "Integrates expected-value prioritization with institutional prudence and intergenerational justice."
        }
      ]
    }
  ],
  "argumentReconstructions": [
    {
      "id": "em-arg-neg-xphi",
      "title": "The Negative X-Phi Restrictionist Argument",
      "proponent": "Jonathan Weinberg, Shaun Nichols & Stephen Stich",
      "sourceWork": "\"Normativity and Epistemic Intuitions\" (Philosophical Topics, 2001)",
      "premises": [
        "P1: Standard analytic epistemology and semantics treat intuitive judgments on hypothetical cases (e.g., Gettier, Truetemp, Gödel) as reliable evidence about truth or conceptual boundaries.",
        "P2: Empirical studies show these intuitions vary systematically with philosophically irrelevant factors such as cultural background, socioeconomic status, order of presentation, and moral valence.",
        "P3: A source of evidence that varies systematically with truth-irrelevant variables cannot be trusted uncritically without an independent calibration theory."
      ],
      "conclusion": "Therefore, uncalibrated armchair reliance on philosophical intuitions is epistemically unwarranted and must be restricted or empirically audited.",
      "classicObjection": "The Expertise Defense (Timothy Williamson, Ernest Sosa) argues that philosophers’ trained conceptual discriminations—like physicists’ instrument readings or mathematicians’ proof checks—cannot be refuted by surveys of untrained undergraduates.",
      "counterReply": "Experimentalists (e.g., Schwitzgebel & Cushman, 2012) tested professional philosophers directly and found that philosophical training did not eliminate order effects and framing biases on moral dilemmas, shifting the burden onto defenders to show *which* expertise protects against bias."
    },
    {
      "id": "em-arg-grounding-hyper",
      "title": "The Hyperintensionality Argument for Grounding Over Supervenience",
      "proponent": "Kit Fine & Jonathan Schaffer",
      "sourceWork": "Fine, \"The Question of Realism\" (2001) / \"Guide to Ground\" (2012); Schaffer (2009)",
      "premises": [
        "P1: Metaphysical explanation (\"B holds in virtue of A\") is asymmetric and sensitive to fine-grained hyperintensional distinctions.",
        "P2: Modal supervenience is purely intensional (insensitive to necessary equivalents) and fails asymmetry: Socrates and {Socrates} necessarily coexist, so each supervenes on the other.",
        "P3: Yet intuitively {Socrates} exists *in virtue of* Socrates, not Socrates in virtue of {Socrates}; similarly, true P grounds \"P ∨ Q\" without mutual grounding."
      ],
      "conclusion": "Therefore, modal supervenience cannot capture metaphysical dependence; metaphysics requires an irreducible hyperintensional notion of grounding.",
      "classicObjection": "Grounding skeptics (e.g., Jessica Wilson, \"No Work for a Theory of Grounding\", 2014) argue that abstract \"Big-G Grounding\" is too coarse to settle real debates, which depend on specific small-g relations (constitution, realization, identity).",
      "counterReply": "Proponents reply that Big-G grounding provides a unified structural logic (irreflexivity, asymmetry, transitivity) analogous to general causation or consequence, complementing rather than replacing specific small-g realizations."
    },
    {
      "id": "em-arg-gardiner-storm",
      "title": "The Intergenerational Moral Storm Argument",
      "proponent": "Stephen M. Gardiner",
      "sourceWork": "A Perfect Moral Storm: The Ethical Tragedy of Climate Change (2011)",
      "premises": [
        "P1 (Temporal Asymmetry): Greenhouse emissions persist for centuries, allowing the current generation to enjoy energy benefits while externalizing severe harms onto non-overlapping future generations.",
        "P2 (Sequential Collective Action): Each successive generation faces the same incentive to pass mitigation costs forward, and future generations cannot reciprocate or sanction predecessors.",
        "P3 (Theoretical & Moral Vulnerability): Standard economic discounting and weak global institutions fail to check this asymmetry, inviting self-serving \"moral corruption.\""
      ],
      "conclusion": "Therefore, climate inaction is not merely an informational or coordination accident; it is a structurally entrenched intergenerational moral tragedy requiring explicit ethical safeguards against corruption.",
      "classicObjection": "Economic optimists argue that investing in general economic growth leaves future generations vastly wealthier and better able to adapt, justifying standard market discount rates (e.g., Nordhaus’s DICE framing).",
      "counterReply": "Gardiner (and Stern/Broome) reply that growth assumptions break down under non-linear tipping points, irreversible ecosystem loss, and non-substitutable basic rights, and that pure time preference (discounting future welfare merely because it is later) treats future persons as morally lesser."
    },
    {
      "id": "em-arg-echo-chamber",
      "title": "The Epistemic Resilience Argument Distinguishing Echo Chambers",
      "proponent": "C. Thi Nguyen",
      "sourceWork": "\"Echo Chambers and Epistemic Bubbles\" (Episteme, 2020)",
      "premises": [
        "P1: In an epistemic bubble, members simply lack exposure to outside arguments due to selective social/algorithmic omission; introducing credible external evidence bursts the bubble.",
        "P2: In an echo chamber, members accept a foundational belief system that actively discredits all non-members as malicious, biased, or conspiratorial while inflating insider trustworthiness.",
        "P3: Consequently, when outside evidence contradicts the echo chamber’s claims, members interpret the very presentation of that counter-evidence as confirmation of the conspiracy."
      ],
      "conclusion": "Therefore, epistemic bubbles and echo chambers are structurally distinct pathologies: merely supplying more diverse facts cures bubbles but deepens echo chambers, which require rebuilding interpersonal epistemic trust.",
      "classicObjection": "Bayesian rationalists object that extreme skepticism toward unreliable sources can sometimes be epistemically rational rather than pathological (e.g., ignoring propaganda outlets).",
      "counterReply": "Nguyen grants that rational source-filtering exists, distinguishing *epistemic vigilance* (proportional, evidence-responsive skepticism) from an echo chamber’s *pre-emptive total discrediting* of every external epistemic institution."
    }
  ],
  "operationalAnalysis": {
    "title": "Four-Lens Diagnostic Protocol for Emerging Philosophical Problems",
    "purpose": "A structured operational protocol to analyze novel 21st-century philosophical cases—determining whether a dispute turns on empirical conceptual psychology, modeling LoA, metametaphysical substantivity, or socio-epistemic/intergenerational structure.",
    "steps": [
      {
        "phase": "1. Level of Abstraction & Veridicality Check (Floridi)",
        "operation": "Specify the typed observables (LoA) at which the phenomenon is modeled and separate semantic truth-bearing information from syntactic data or misinformation.",
        "edgeCaseFailure": "Conflating distinct LoAs (e.g., treating algorithmic bit-strings as semantic understanding without specifying interpretive observables)."
      },
      {
        "phase": "2. Intuition & Framing Audit (X-Phi)",
        "operation": "Check whether key premise-supporting intuitions shift under moral valence (Knobe effect), abstract vs. concrete framing, or demographic variation.",
        "edgeCaseFailure": "Treating a moral-valence side-effect bias as a clean conceptual boundary of intentional action."
      },
      {
        "phase": "3. Substantivity & Grounding Test (Metametaphysics)",
        "operation": "Ask whether competing claims disagree over fundamental grounding/joint-carving structure or merely deploy alternative quantifier/conceptual conventions.",
        "edgeCaseFailure": "Assuming every existence dispute requires heavy ontological posits when sortal application rules suffice (or vice versa, treating deep grounding asymmetry as trivial)."
      },
      {
        "phase": "4. Intergenerational & Socio-Epistemic Stress Test (Longtermism, Gardiner, Nguyen)",
        "operation": "Audit for dispersed global/temporal externalities, pure time discounting, cluelessness sensitivity, and whether dissenters inhabit an omission bubble or a trust-inverting echo chamber.",
        "edgeCaseFailure": "Deploying \"burst-the-bubble\" fact-checking inside an echo chamber, thereby triggering defensive backfire."
      }
    ],
    "workedCase": {
      "scenario": "A policy institute launches a fact-checking portal to persuade climate-skeptic communities online, while simultaneously debating whether a 4% pure time discount rate proves immediate decarbonization is irrational compared to distant existential-risk AI investments.",
      "diagnosis": "Two intersecting operational failures occur: (1) Under Nguyen’s taxonomy, if the skeptical community operates as an *echo chamber* rather than a passive *epistemic bubble*, authoritative fact-checking from discredited institutions confirms their insider conspiracy narrative instead of updating beliefs; trust-rebuilding through credible shared social bridges is needed. (2) Under Gardiner’s and Parfit/Ord’s intergenerational ethics, applying a high *pure time discount rate* bakes temporal prejudice into welfare aggregation—treating catastrophic climate lock-in suffered by future people as trivially weightless—while naive expected-value comparisons must guard against both moral corruption and causal cluelessness."
    }
  },
  "wisdomOutline": [
    "Knobe Effect (2003): Moral evaluation contaminates folk intentionality judgments (harm side effects = intentional; helpful = unintentional).",
    "Floridi’s Veridicality Thesis: \"False information\" is an oxymoron for semantic information—it is misinformation or disinformation.",
    "Levels of Abstraction (Floridi): Every epistemic claim presupposes an explicit interface of typed observables.",
    "Grounding vs. Supervenience (Fine/Schaffer): Grounding is hyperintensional and asymmetric (\"Socrates grounds {Socrates}\"), unlike modal covariance.",
    "Metametaphysical Split: Sider & Schaffer seek joint-carving fundamentals; Hirsch & Thomasson deflate existence disputes via language/conceptual rules.",
    "Toby Ord’s Precipice: Existential risk threatens permanent destruction of humanity’s long-term potential—not merely severe temporary setbacks.",
    "Gardiner’s Perfect Moral Storm: Global + intergenerational + theoretical asymmetries tempt present actors into moral corruption.",
    "Nguyen’s Crucial Contrast: Bubbles lack exposure (cured by facts); echo chambers invert trust (worsened by external facts)."
  ],
  "connectionsAndPatterns": {
    "recurringPatterns": [
      {
        "name": "Methodological Self-Interrogation",
        "mechanics": "Both X-Phi and Metametaphysics turn philosophy’s analytical instruments onto philosophy’s own methods—asking whether case intuitions and existence debates track reality or cognitive/linguistic artifacts."
      },
      {
        "name": "Scale-Breakage of Commonsense Ethics",
        "mechanics": "Climate change, existential risk, and algorithmic media networks stretch human moral psychology beyond small-group face-to-face evolution—producing the Non-Identity Problem, moral corruption, and cluelessness."
      },
      {
        "name": "Information-Theoretic & Trust Architectures",
        "mechanics": "From Floridi’s Infosphere to Nguyen’s echo chambers, epistemic agency increasingly depends on structural curation, credentialing, and levels of abstraction rather than isolated individual perception."
      }
    ],
    "crossConnections": [
      {
        "targetSuiteId": "ai-ethics",
        "targetSuiteTitle": "AI Ethics & Alignment",
        "bridgeConcept": "Existential Risk & Infosphere Governance",
        "structuralParallel": "Bostrom and Ord treat unaligned AGI as a leading anthropogenic X-risk, while Floridi’s LoA framework directly anchors AI agency and explicability."
      },
      {
        "targetSuiteId": "metaphysics",
        "targetSuiteTitle": "Metaphysics",
        "bridgeConcept": "Grounding, Fundamentality & Ontology",
        "structuralParallel": "Schaffer, Fine, and Sider extend classical Aristotelian *ousia* and Lewisian naturalness into hyperintensional grounding and structural *Ontologese*."
      },
      {
        "targetSuiteId": "recent-philosophy",
        "targetSuiteTitle": "Recent Philosophy",
        "bridgeConcept": "Non-Identity Problem & Repugnant Conclusion",
        "structuralParallel": "Derek Parfit’s Part IV of *Reasons and Persons* supplies the exact population-ethics foundation behind longtermism and intergenerational climate duties."
      },
      {
        "targetSuiteId": "epistemology",
        "targetSuiteTitle": "Epistemology",
        "bridgeConcept": "Social Epistemology & Intuition Warrant",
        "structuralParallel": "Weinberg/Nichols/Stich challenge traditional intuition-based Gettier epistemology, while Nguyen extends Goldman’s social epistemology to engineered trust networks."
      }
    ]
  },
  "keyDistractors": [
    {
      "id": "em-trap-bubble-echo",
      "trapName": "Bubble-vs.-Echo-Chamber Conflation",
      "confusedPair": "Epistemic Bubble vs. Echo Chamber",
      "whySmartLearnersFallForIt": "Popular media uses both terms interchangeably for \"online filter silos.\"",
      "exactDistinction": "In Nguyen (2020), bubbles result from passive omission and dissolve under outside evidence; echo chambers actively train members to distrust outsiders, so counter-evidence strengthens them."
    },
    {
      "id": "em-trap-xphi-anti",
      "trapName": "X-Phi-Is-Purely-Negative Fallacy",
      "confusedPair": "Negative Restrictionist X-Phi vs. Positive Cognitive X-Phi",
      "whySmartLearnersFallForIt": "Early headlines focused on Weinberg et al. debunking Gettier intuitions.",
      "exactDistinction": "Positive X-Phi (like Knobe’s work on moral-cognitive mechanisms) uses experiments constructively to illuminate how human concepts operate, not solely to debunk philosophy."
    },
    {
      "id": "em-trap-info-data",
      "trapName": "Data-Information Conflation",
      "confusedPair": "Well-Formed Meaningful Data vs. Veridical Semantic Information",
      "whySmartLearnersFallForIt": "Shannon mathematical communication theory treats information purely quantitatively without truth conditions.",
      "exactDistinction": "In Floridi’s General Definition of Information plus the veridicality thesis, semantic information must be *true*; false meaningful data is *misinformation* (or *disinformation* if intentional)."
    },
    {
      "id": "em-trap-ground-super",
      "trapName": "Grounding-as-Supervenience Collapse",
      "confusedPair": "Modal Supervenience vs. Hyperintensional Grounding",
      "whySmartLearnersFallForIt": "Both express dependence of higher-level facts on lower-level facts.",
      "exactDistinction": "Supervenience is purely modal and can be symmetric (Socrates ↔ {Socrates}); grounding is asymmetric and hyperintensional (\"in virtue of\")."
    },
    {
      "id": "em-trap-xrisk-catastrophe",
      "trapName": "Catastrophic-vs.-Existential Risk Blur",
      "confusedPair": "Global Catastrophic Risk vs. Existential Risk",
      "whySmartLearnersFallForIt": "Both involve massive mortality and civilizational devastation.",
      "exactDistinction": "A catastrophic risk causes immense harm from which humanity eventually recovers; an existential risk (Ord/Bostrom) causes extinction or permanent, irreversible destruction of humanity’s future potential."
    },
    {
      "id": "em-trap-discount-rate",
      "trapName": "Pure Time Preference vs. Growth Discounting Blur",
      "confusedPair": "Ethical Time Discounting (ρ) vs. Diminishing Marginal Utility of Wealth (ηg)",
      "whySmartLearnersFallForIt": "Economists combine both into the Ramsey social discount rate (r = ρ + ηg).",
      "exactDistinction": "Growth discounting reflects expected future wealth differences; pure time preference (ρ > 0) weights future people’s welfare lower *simply because they live later*, which climate ethicists reject as morally arbitrary."
    }
  ],
  "questions": [
    {
      "id": "em-q1",
      "number": 1,
      "tier": "Basic",
      "topic": "Experimental Philosophy",
      "sourceAnchor": "Joshua Knobe, \"Intentional Action and Side Effects in Ordinary Language\" (Analysis, 2003)",
      "stem": "What does the classic \"Knobe Effect\" (side-effect effect) demonstrate in experimental philosophy?",
      "options": [
        "Philosophers and non-philosophers give identical answers on every Gettier case",
        "People universally refuse to attribute intentions to corporate executives",
        "People judge a foreseen bad side effect (harming the environment) as intentional, but judge an identically foreseen good side effect (helping the environment) as unintentional",
        "Children under age ten cannot distinguish accidents from deliberate acts"
      ],
      "correctIndex": 2,
      "correctExplanation": "Knobe (2003) found a dramatic asymmetry: when a chairman says he does not care about the environment while approving a profitable program, respondents overwhelmingly say he *intentionally* harmed the environment in the harm version, yet say he *did not* intentionally help it in the help version.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Uniformity Fabrication",
          "whyTempting": "Defenders of traditional methods stress intuition stability.",
          "refutation": "Weinberg et al. (2001) reported cultural variation on Gettier cases, and Knobe’s effect specifically concerns moral-valence asymmetry in intentional action."
        },
        "1": {
          "trapName": "Blanket Denial Error",
          "whyTempting": "The chairman claims he only cared about profits.",
          "refutation": "Over 80% of subjects *did* attribute intentionality in the harm vignette."
        },
        "3": {
          "trapName": "Developmental Distortion",
          "whyTempting": "Moral-psychology studies sometimes test children.",
          "refutation": "Knobe’s 2003 finding tested adult ordinary language judgments (and subsequent studies even found the Knobe effect in young children)."
        }
      }
    },
    {
      "id": "em-q2",
      "number": 2,
      "tier": "Basic",
      "topic": "Social Epistemology",
      "sourceAnchor": "C. Thi Nguyen, \"Echo Chambers and Epistemic Bubbles\" (Episteme, 2020)",
      "stem": "According to C. Thi Nguyen, what is the crucial structural difference between an epistemic bubble and an echo chamber?",
      "options": [
        "An epistemic bubble exists only online, whereas an echo chamber exists only in print newspapers",
        "Echo chambers dissolve immediately when exposed to contrary facts, whereas epistemic bubbles resist all evidence",
        "An epistemic bubble requires intentional censorship, whereas an echo chamber is purely accidental",
        "An epistemic bubble omits outside voices passively, whereas an echo chamber actively trains members to distrust outside sources"
      ],
      "correctIndex": 3,
      "correctExplanation": "Nguyen (2020) defines epistemic bubbles as exclusionary social networks formed by passive omission/filtering (easily burst by exposure), whereas echo chambers actively erect trust barriers discrediting all outsiders.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Medium-Specific Fabrication",
          "whyTempting": "Online algorithms are often blamed for bubbles.",
          "refutation": "Both structures can occur offline (social clubs, partisan congregations) as well as online."
        },
        "1": {
          "trapName": "Resilience Inversion",
          "whyTempting": "Flips which structure is fragile vs. resilient.",
          "refutation": "Bubbles burst easily upon exposure to missing facts; echo chambers resist outside facts by treating them as enemy propaganda."
        },
        "2": {
          "trapName": "Mechanism Reversal",
          "whyTempting": "Swaps the accidental vs. active mechanisms.",
          "refutation": "Bubbles often arise accidentally from homophily/personalization, whereas echo chambers actively cultivate insider/outsider trust asymmetry."
        }
      }
    },
    {
      "id": "em-q3",
      "number": 3,
      "tier": "Basic",
      "topic": "Philosophy of Information",
      "sourceAnchor": "Luciano Floridi, The Philosophy of Information (2011), Ch. 4",
      "stem": "Under Luciano Floridi’s General Definition of Information plus his veridicality thesis, what makes something \"semantic information\" rather than \"misinformation\"?",
      "options": [
        "It must be transmitted over fiber-optic cables at speeds exceeding 1 Gbps",
        "It must be well-formed, meaningful data that is also truthful",
        "It must be encrypted with public-key cryptography",
        "It must contain zero uncertainty under Shannon entropy"
      ],
      "correctIndex": 1,
      "correctExplanation": "Floridi defines semantic information as well-formed, meaningful, and *truthful* data; false well-formed meaningful data is classified as *misinformation* (or *disinformation* when intentionally deceptive).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physical Carrier Literalism",
          "whyTempting": "Associates information strictly with modern telecom.",
          "refutation": "Semantic information is substrate-independent and existed long before fiber optics."
        },
        "2": {
          "trapName": "Security Conflation",
          "whyTempting": "Confuses information theory with cybersecurity.",
          "refutation": "Encryption hides data; it has no bearing on whether content is true semantic information."
        },
        "3": {
          "trapName": "Shannon-vs.-Semantic Confusion",
          "whyTempting": "Shannon theory relates information to surprise/entropy.",
          "refutation": "Shannon’s mathematical theory of communication abstracts away from semantic truth and meaning altogether."
        }
      }
    },
    {
      "id": "em-q4",
      "number": 4,
      "tier": "Basic",
      "topic": "Existential Risk",
      "sourceAnchor": "Toby Ord, The Precipice (2020); Nick Bostrom (2013)",
      "stem": "What distinguishes an \"existential catastrophe\" (as defined by Nick Bostrom and Toby Ord) from an ordinary global catastrophe?",
      "options": [
        "An existential catastrophe permanently destroys humanity’s long-term potential (through extinction or irreversible civilizational collapse), whereas a global catastrophe still permits eventual recovery",
        "An existential catastrophe affects only a single municipality, whereas a global catastrophe affects the whole planet",
        "Existential catastrophes are caused strictly by asteroids, never by human technology",
        "Existential catastrophes occur only in philosophical thought experiments, never in physical reality"
      ],
      "correctIndex": 0,
      "correctExplanation": "Ord and Bostrom define existential risk as threatening either human extinction or permanent, unrecoverable collapse of humanity’s potential—distinguishing it from terrible tragedies from which civilization can rebuild.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Scale Reversal",
          "whyTempting": "Misreads the relative scopes.",
          "refutation": "Existential catastrophes are *greater* in long-term severity than recoverable global catastrophes, not smaller."
        },
        "2": {
          "trapName": "Natural-Risk Restriction",
          "whyTempting": "Asteroids and supervolcanoes are classic X-risks.",
          "refutation": "Ord’s *The Precipice* argues that *anthropogenic* risks (nuclear war, engineered pandemics, unaligned AI) far outweigh natural background X-risks this century."
        },
        "3": {
          "trapName": "Fictionalism Error",
          "whyTempting": "Treats X-risk studies as sci-fi.",
          "refutation": "Ord analyzes real empirical probabilities of nuclear, biological, climate, and AI risks."
        }
      }
    },
    {
      "id": "em-q5",
      "number": 5,
      "tier": "Basic",
      "topic": "Philosophy of Information",
      "sourceAnchor": "Luciano Floridi, The Fourth Revolution (2014)",
      "stem": "In Luciano Floridi’s historical narrative, what is the \"Fourth Revolution\" associated with Alan Turing?",
      "options": [
        "The discovery that Earth orbits the Sun",
        "The replacement of all philosophical inquiry by astrophysics",
        "The invention of steam-powered printing presses in the Renaissance",
        "The decentering of human cognitive uniqueness as humanity recognizes itself as informational organisms (\"inforgs\") embedded in an Infosphere"
      ],
      "correctIndex": 3,
      "correctExplanation": "After Copernicus (cosmological decentering), Darwin (biological), and Freud (psychological unconscious), Turing’s computational revolution inaugurates the Fourth Revolution: recognizing ourselves as *inforgs* sharing an *infosphere* with smart artificial agents.",
      "distractorAnalysis": {
        "0": {
          "trapName": "First-Revolution Substitution",
          "whyTempting": "Part of Floridi’s four-part sequence.",
          "refutation": "Heliocentrism is the *First* (Copernican) Revolution in Floridi’s schema."
        },
        "1": {
          "trapName": "Scientistic Elimination Error",
          "whyTempting": "Assumes revolutions replace philosophy with physics.",
          "refutation": "Floridi argues the Fourth Revolution makes conceptual philosophy of information *more* urgent, not obsolete."
        },
        "2": {
          "trapName": "Industrial-History Mix-Up",
          "whyTempting": "Printing transformed information circulation.",
          "refutation": "Floridi’s four scientific/philosophical revolutions are Copernicus, Darwin, Freud, and Turing."
        }
      }
    },
    {
      "id": "em-q6",
      "number": 6,
      "tier": "Basic",
      "topic": "Climate Ethics",
      "sourceAnchor": "Stephen M. Gardiner, A Perfect Moral Storm (2011)",
      "stem": "Which three \"storms\" converge in Stephen Gardiner’s diagnosis of climate change as a \"perfect moral storm\"?",
      "options": [
        "Maritime, Atmospheric, and Geological storms",
        "Global, Intergenerational, and Theoretical storms",
        "Monetary, Electoral, and Military storms",
        "Epistemic, Aesthetic, and Linguistic storms"
      ],
      "correctIndex": 1,
      "correctExplanation": "Gardiner (2006, 2011) identifies three converging structural obstacles: the Global Storm (spatial dispersion and fragmented states), the Intergenerational Storm (temporal dispersion and backloading onto future generations), and the Theoretical Storm (inadequate ethical/economic tools).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Meteorological Literalism",
          "whyTempting": "Takes \"storm\" in a literal earth-science sense.",
          "refutation": "Gardiner’s \"storms\" are structural moral and institutional predicaments, not physical weather systems."
        },
        "2": {
          "trapName": "Realpolitik Reduction",
          "whyTempting": "Policy debates focus on budgets and elections.",
          "refutation": "Those are secondary symptoms, not Gardiner’s three named moral storms."
        },
        "3": {
          "trapName": "Arbitrary Branch List",
          "whyTempting": "Uses standard philosophical subfields.",
          "refutation": "Gardiner explicitly structures the book around Global, Intergenerational, and Theoretical storms."
        }
      }
    },
    {
      "id": "em-q7",
      "number": 7,
      "tier": "Basic",
      "topic": "Metametaphysics",
      "sourceAnchor": "Jonathan Schaffer, \"On What Grounds What\" (2009)",
      "stem": "How does Jonathan Schaffer propose reorienting metaphysics away from Quine’s classic ontological question?",
      "options": [
        "From metaphysics to asserting that nothing exists at all",
        "From asking about reality to studying exclusively French poetry",
        "From logic to purely experimental particle collisions",
        "From asking \"what exists?\" to asking \"what grounds what?\" (which things are fundamental and which are derivative)"
      ],
      "correctIndex": 3,
      "correctExplanation": "Schaffer (2009) revives an Aristotelian hierarchical picture: many derivative things (numbers, tables, societies) trivially exist, so the real metaphysical question is *what grounds what*—mapping dependence back to the fundamental.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Nihilistic Misreading",
          "whyTempting": "Anti-realists sometimes deny composite objects.",
          "refutation": "Schaffer is permissive about existence (\"numbers and tables exist\") and focuses on priority."
        },
        "1": {
          "trapName": "Aesthetic Diversion",
          "whyTempting": "Random humanities contrast.",
          "refutation": "Schaffer remains squarely within analytic metaphysics."
        },
        "2": {
          "trapName": "Empirical Physics Replacement",
          "whyTempting": "Naturalized metaphysics invokes physics.",
          "refutation": "Grounding is a distinctively metaphysical explanatory relation."
        }
      }
    },
    {
      "id": "em-q8",
      "number": 8,
      "tier": "Basic",
      "topic": "Climate Justice",
      "sourceAnchor": "Henry Shue, \"Subsistence Emissions and Luxury Emissions\" (Law & Policy, 1993)",
      "stem": "What moral distinction does Henry Shue draw between \"subsistence emissions\" and \"luxury emissions\" in climate ethics?",
      "options": [
        "Every ton of CO2 has identical moral weight regardless of human need or poverty",
        "Luxury emissions have higher moral priority because they generate higher stock dividends",
        "Subsistence emissions necessary for basic human survival and dignity carry far greater moral protection than discretionary luxury emissions",
        "Subsistence emissions come exclusively from industrial aviation"
      ],
      "correctIndex": 2,
      "correctExplanation": "Shue (1993) argues it is unjust to ask impoverished populations to sacrifice survival-essential emissions (cooking, basic shelter/agriculture) before wealthy nations curb high-footprint discretionary luxury emissions.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Equal-Ton Fallacy",
          "whyTempting": "Physically, a ton of CO2 warms the planet identically.",
          "refutation": "Physical equivalence does not imply moral equivalence when lives vs. luxuries are at stake."
        },
        "1": {
          "trapName": "Market-Valuation Inversion",
          "whyTempting": "Monetary output sometimes biases cost-benefit models.",
          "refutation": "Shue explicitly subordinates luxury market preferences to basic human subsistence rights."
        },
        "3": {
          "trapName": "Example Inversion",
          "whyTempting": "Aviation is a classic *luxury* emission example.",
          "refutation": "Aviation exemplifies discretionary luxury emissions, not basic subsistence."
        }
      }
    },
    {
      "id": "em-q9",
      "number": 9,
      "tier": "Basic",
      "topic": "Longtermism",
      "sourceAnchor": "William MacAskill, What We Owe the Future (2022)",
      "stem": "What is the core thesis of \"longtermism\" as articulated by William MacAskill?",
      "options": [
        "Present poverty and suffering have zero moral value and should be completely ignored",
        "Positively influencing the long-term future is a key moral priority of our time",
        "Moral obligations expire automatically after exactly one hundred years",
        "Humans should invest exclusively in real estate rather than science"
      ],
      "correctIndex": 1,
      "correctExplanation": "MacAskill defines longtermism as the ethical view that positively shaping the long-run trajectory of civilization is a central moral priority today, because future people matter morally and there could be vastly many of them.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Present-Zero Caricature",
          "whyTempting": "Critics worry longtermism crowds out near-term aid.",
          "refutation": "MacAskill explicitly affirms that present people matter equally and distinguishes weak/strong longtermism without assigning zero value to present suffering."
        },
        "2": {
          "trapName": "Temporal Horizon Cutoff",
          "whyTempting": "Policy horizons often stop at 50–100 years.",
          "refutation": "Longtermism explicitly *rejects* arbitrary temporal cutoffs on moral concern."
        },
        "3": {
          "trapName": "Financial Literalism",
          "whyTempting": "Conflates \"long-term\" with investment portfolios.",
          "refutation": "Longtermism is a moral priority framework about civilizational trajectories, not personal real-estate investing."
        }
      }
    },
    {
      "id": "em-q10",
      "number": 10,
      "tier": "Basic",
      "topic": "X-Phi Methods",
      "sourceAnchor": "Knobe & Nichols, \"An Experimental Philosophy Manifesto\" (2008)",
      "stem": "How does the \"Positive Program\" in Experimental Philosophy differ from the \"Negative Program\"?",
      "options": [
        "The Positive Program endorses logical positivism, whereas the Negative Program endorses Hegelian dialectics",
        "The Positive Program only surveys optimistic philosophers, whereas the Negative Program surveys pessimists",
        "The Positive Program uses empirical studies constructively to uncover cognitive mechanisms behind human concepts, whereas the Negative Program aims to challenge armchair reliance on intuitions",
        "The Positive Program rejects all experiments in favor of pure introspection"
      ],
      "correctIndex": 2,
      "correctExplanation": "Negative X-Phi (e.g., Weinberg, Nichols & Stich) seeks to restrict intuition-driven armchair methodology by showing instability/bias; Positive X-Phi (e.g., Knobe, Nahmias) studies folk intuitions to build richer accounts of moral psychology and conceptual cognition.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Historical School Mix-Up",
          "whyTempting": "Links \"Positive\" to Positivism.",
          "refutation": "X-Phi is a 21st-century empirical cognitive movement, distinct from 1930s logical positivism."
        },
        "1": {
          "trapName": "Mood Pun",
          "whyTempting": "Takes \"positive/negative\" emotionally.",
          "refutation": "The distinction is methodological (constructive cognitive explanation vs. debunking critique), not emotional."
        },
        "3": {
          "trapName": "Self-Contradictory Inversion",
          "whyTempting": "Inverts experimental vs. armchair.",
          "refutation": "Both wings of X-Phi are empirical and experimental."
        }
      }
    },
    {
      "id": "em-q11",
      "number": 11,
      "tier": "Basic",
      "topic": "Philosophy of Information",
      "sourceAnchor": "Luciano Floridi, The Ethics of Information (2013)",
      "stem": "In Luciano Floridi’s Information Ethics, what is the foundational moral harm (\"metaphysical evil\" in a secular informational sense) that ethical agents ought to prevent?",
      "options": [
        "Writing poetry in natural languages rather than Python",
        "Thermodynamic heat dissipation inside solar panels",
        "Entropy—understood as the impoverishment, corruption, or destruction of informational entities and the Infosphere",
        "Asking skeptical questions in philosophy seminars"
      ],
      "correctIndex": 2,
      "correctExplanation": "Floridi’s patient-oriented Information Ethics treats every informational entity as having a minimal baseline of intrinsic moral worth (ontic respect) and defines informational evil as *entropy*—the destruction or impoverishment of being/information.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Coding Chauvinism",
          "whyTempting": "Associates \"information\" solely with programming.",
          "refutation": "Floridi’s Infosphere encompasses biological, cultural, and natural-language entities as well as digital code."
        },
        "1": {
          "trapName": "Thermodynamic Conflation",
          "whyTempting": "Borrows the physics meaning of \"entropy.\"",
          "refutation": "Floridi explicitly warns against confusing informational/ontic entropy (destruction of entities) with thermodynamic entropy in physics."
        },
        "3": {
          "trapName": "Anti-Inquiry Caricature",
          "whyTempting": "Frames uncertainty as disorder.",
          "refutation": "Philosophical inquiry enriches informational understanding rather than causing ontic entropy."
        }
      }
    },
    {
      "id": "em-q12",
      "number": 12,
      "tier": "Basic",
      "topic": "Metametaphysics",
      "sourceAnchor": "Amie Thomasson, Ontology Made Easy (2015)",
      "stem": "What central claim defines Amie Thomasson’s \"Easy Ontology\"?",
      "options": [
        "Ontology requires only flipping a coin to decide which entities exist",
        "Ordinary existence questions (like \"do tables or numbers exist?\") are settled straightforwardly by empirical observation plus conceptual rules of use, without deep metaphysical mysteries",
        "Only subatomic quarks exist, and tables are illusions",
        "All existence claims are meaningless nonsense"
      ],
      "correctIndex": 1,
      "correctExplanation": "Thomasson (2015) argues in a neo-Carnapian spirit that once you satisfy the ordinary application conditions of a sortal concept (\"table,\" \"number\"), the existence claim follows trivially without needing extra \"heavyweight\" metaphysical truthmakers.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Arbitrariness Parody",
          "whyTempting": "Misreads \"easy\" as \"arbitrary.\"",
          "refutation": "Easy ontology relies on strict conceptual rules and empirical world conditions, not coin flips."
        },
        "2": {
          "trapName": "Mereological Nihilism Confusion",
          "whyTempting": "Nihilism is a rival metametaphysical position (van Inwagen / Rosen & Dorr).",
          "refutation": "Thomasson explicitly *rejects* mereological nihilism and affirms tables exist."
        },
        "3": {
          "trapName": "Positivist Verificationism Error",
          "whyTempting": "Conflates Carnapian deflationism with calling ordinary claims meaningless.",
          "refutation": "Thomasson holds ordinary existence statements are *meaningful and often true*—only heavyweight *Ontologese* disputes misfire."
        }
      }
    },
    {
      "id": "em-q13",
      "number": 13,
      "tier": "Intermediate",
      "topic": "Cross-Cultural X-Phi",
      "sourceAnchor": "Machery, Mallon, Nichols & Stich, \"Semantics, Cross-Cultural Style\" (Cognition, 2004)",
      "stem": "What did Machery, Mallon, Nichols, and Stich (2004) find when testing Kripke’s Gödel/Schmidt reference thought experiment across Western and East Asian undergraduates?",
      "options": [
        "All participants unanimously endorsed Russellian descriptivism",
        "All participants worldwide unanimously endorsed Kripke’s causal-historical theory",
        "Western participants leaned more toward Kripkean causal-historical reference intuitions, whereas East Asian participants leaned significantly more toward descriptivist intuitions",
        "Participants could not understand who Gödel was so zero responses were recorded"
      ],
      "correctIndex": 2,
      "correctExplanation": "Machery et al. (2004) reported statistically significant cross-cultural divergence: US participants gave causal-historical responses (the name \"Gödel\" refers to Gödel even if Schmidt wrote the proof), while Hong Kong participants gave more descriptivist responses (referring to whoever fits the description).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Opposite-Uniformity Error",
          "whyTempting": "Swaps the outcome direction.",
          "refutation": "Neither group was 100% unanimous, and Western participants favored causal-historical responses."
        },
        "1": {
          "trapName": "Armchair Universality Assumption",
          "whyTempting": "Kripke assumed his Gödel intuition was universally shared.",
          "refutation": "The paper’s entire point was demonstrating *non-universal*, culturally varying semantic intuitions."
        },
        "3": {
          "trapName": "Null-Data Fabrication",
          "whyTempting": "Suggests thought experiments fail comprehension.",
          "refutation": "Vignettes explained the background explicitly and yielded clear, replicable (though debated) statistical differences."
        }
      }
    },
    {
      "id": "em-q14",
      "number": 14,
      "tier": "Intermediate",
      "topic": "X-Phi & Free Will",
      "sourceAnchor": "Shaun Nichols & Joshua Knobe, \"Moral Responsibility and Determinism\" (Noûs, 2007)",
      "stem": "In Nichols & Knobe’s (2007) experiment on folk free-will intuitions, how did \"abstract\" versus \"concrete/affective\" framing affect participants’ verdicts on determinism?",
      "options": [
        "Framing had zero effect; 50% chose compatibilism in every condition",
        "In abstract framing everyone was compatibilist, and in concrete framing everyone was fatalist",
        "In abstract framing, most participants judged deterministic agents NOT morally responsible (incompatibilist), whereas in concrete horrific-crime framing, most judged them morally responsible (compatibilist)",
        "Participants refused to read the deterministic universe premise"
      ],
      "correctIndex": 2,
      "correctExplanation": "Nichols & Knobe (2007) discovered that when asked abstractly about a deterministic Universe A, ~86% gave incompatibilist answers; when given a vivid concrete story (Bill murdering his family) in Universe A, ~72% judged Bill fully morally responsible—suggesting affective performance bias or dual-process tension.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Null-Effect Denial",
          "whyTempting": "Assumes philosophical views are stable across presentation.",
          "refutation": "The huge swing between abstract (~86% incompatibilist) and concrete (~72% compatibilist) is the paper’s headline result."
        },
        "1": {
          "trapName": "Direction Reversal",
          "whyTempting": "Remembers there is a split, but flips abstract vs. concrete.",
          "refutation": "Abstract reflection triggers incompatibilism; concrete emotional outrage triggers compatibilist blame."
        },
        "3": {
          "trapName": "Comprehension Failure Excuse",
          "whyTempting": "Some critics claim subjects forget determinism in emotional vignettes.",
          "refutation": "Subjects passed determinism comprehension checks; the clash arises between cold theory and hot affective blame."
        }
      }
    },
    {
      "id": "em-q15",
      "number": 15,
      "tier": "Intermediate",
      "topic": "Grounding Logic",
      "sourceAnchor": "Kit Fine, \"Guide to Ground\" (2012); Jonathan Schaffer (2009)",
      "stem": "Which structural properties are standardly attributed to full metaphysical grounding (\"A grounds B\")?",
      "options": [
        "Pure temporal succession from past events to future events",
        "Reflexivity, symmetry, and intransitivity",
        "Irreflexivity, asymmetry, and transitivity (forming a strict partial order)",
        "Strict equivalence to logical implication (A ⊢ B)"
      ],
      "correctIndex": 2,
      "correctExplanation": "Standard grounding orthodoxy (Fine, Schaffer, Rosen) holds that nothing grounds itself (irreflexive), if A grounds B then B does not ground A (asymmetric), and if A grounds B and B grounds C then A grounds C (transitive)—forming a strict partial order.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Causation-Grounding Conflation",
          "whyTempting": "Both causation and grounding are asymmetric dependence relations.",
          "refutation": "Grounding is typically synchronic/constitutive (\"the bowl is fragile in virtue of its molecular lattice\"), unlike diachronic physical causation."
        },
        "1": {
          "trapName": "Equivalence-Relation Confusion",
          "whyTempting": "Identity and modal co-necessitation are reflexive and symmetric.",
          "refutation": "Grounding is an *explanatory priority* relation: if Socrates grounds {Socrates}, {Socrates} cannot ground Socrates."
        },
        "3": {
          "trapName": "Logical-Entailment Reduction",
          "whyTempting": "Disjunction grounding (\"P grounds P ∨ Q\") resembles entailment.",
          "refutation": "P entails P ∧ P, and P ∨ ¬P is entailed by any Q, yet Q does not metaphysically ground P ∨ ¬P or P."
        }
      }
    },
    {
      "id": "em-q16",
      "number": 16,
      "tier": "Intermediate",
      "topic": "Priority Monism",
      "sourceAnchor": "Jonathan Schaffer, \"Monism: The Priority of the Whole\" (Philosophical Review, 2010)",
      "stem": "How does Jonathan Schaffer’s \"Priority Monism\" differ from \"Existence Monism\"?",
      "options": [
        "There is no difference; both assert only one entity exists",
        "Priority Monism denies the universe exists, whereas Existence Monism affirms infinite universes",
        "Priority Monism holds particles ground the cosmos, whereas Existence Monism holds minds ground matter",
        "Priority Monism holds that many parts exist but are grounded in the one fundamental cosmos, whereas Existence Monism holds that only the single whole exists and parts do not exist"
      ],
      "correctIndex": 3,
      "correctExplanation": "Schaffer (2010) distinguishes *Existence Monism* (Horgan & Potrč’s \"blobject\": literally only one concrete object exists) from *Priority Monism*: parts (tables, electrons) genuinely exist, but the cosmos as an integrated whole is ontologically fundamental and grounds them.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Monism Collapse Error",
          "whyTempting": "Historically \"monism\" was often assumed to deny plurality of objects.",
          "refutation": "Schaffer’s entire paper hinges on separating *number of existing things* from *number of fundamental things*."
        },
        "1": {
          "trapName": "Absurd Nihilism Inversion",
          "whyTempting": "Distorts \"priority.\"",
          "refutation": "Priority Monism affirms the cosmos’s fundamental reality."
        },
        "2": {
          "trapName": "Pluralism-Monism Mix-Up",
          "whyTempting": "Atoms-ground-whole is *Priority Pluralism*.",
          "refutation": "Schaffer specifically defends top-down grounding (whole grounds parts), opposing atomistic priority pluralism."
        }
      }
    },
    {
      "id": "em-q17",
      "number": 17,
      "tier": "Intermediate",
      "topic": "Philosophy of Information",
      "sourceAnchor": "Luciano Floridi, The Philosophy of Information (2011), Ch. 15 (\"Informational Structural Realism\")",
      "stem": "What does Luciano Floridi’s \"Informational Structural Realism\" (ISR) maintain about the ultimate nature of reality?",
      "options": [
        "Reality consists exclusively of Cartesian immaterial minds exchanging telepathic signals",
        "Knowledge is limited to structural relations, and at the appropriate Level of Abstraction reality itself consists of informational structures",
        "Scientific theories are purely fictional instruments with no structural connection to the world",
        "Only English ASCII characters exist at the fundamental physical level"
      ],
      "correctIndex": 1,
      "correctExplanation": "Floridi’s ISR synthesizes epistemic and ontic structural realism: mind-independent reality can be faithfully modeled as structural relata/differences (informational objects) across Levels of Abstraction without falling into naive substance metaphysics or anti-realist instrumentalism.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Idealist Misreading",
          "whyTempting": "Associates \"information\" with mental ideas.",
          "refutation": "Floridi defends a realist, non-idealist structural ontology."
        },
        "2": {
          "trapName": "Instrumentalism Confusion",
          "whyTempting": "Anti-realists also talk about \"models.\"",
          "refutation": "ISR is explicitly a form of *structural realism*, rejecting pure fictionalism."
        },
        "3": {
          "trapName": "Digital-Encoding Literalism",
          "whyTempting": "Conflates ontological structure with text encoding.",
          "refutation": "Informational structures are abstract relational differences, not ASCII bytes."
        }
      }
    },
    {
      "id": "em-q18",
      "number": 18,
      "tier": "Intermediate",
      "topic": "Moral Corruption",
      "sourceAnchor": "Stephen M. Gardiner, A Perfect Moral Storm (2011), Ch. 9",
      "stem": "In Stephen Gardiner’s climate ethics, what is \"moral corruption\"?",
      "options": [
        "Accepting cash bribes from fossil-fuel lobbyists",
        "Rejecting all forms of renewable energy out of aesthetic preference",
        "The chemical corrosion of urban monuments by acid rain",
        "The subtle psychological distortion where structural temptations lead agents to disguise self-serving inaction behind lofty moral or economic rationalizations"
      ],
      "correctIndex": 3,
      "correctExplanation": "Drawing on Kant’s discussion of self-deception, Gardiner defines moral corruption as the subversion of moral reasoning under the \"perfect storm\": agents avoid facing intergenerational duty by inventing distracting controversies or distorted cost-benefit excuses.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Bribery Literalism",
          "whyTempting": "Takes \"corruption\" in its legal/financial sense.",
          "refutation": "Gardiner’s concept is *epistemic-moral* self-deception affecting ordinary citizens and theorists, not illegal bribery."
        },
        "1": {
          "trapName": "Aesthetic NIMBYism",
          "whyTempting": "NIMBYism occurs around wind turbines.",
          "refutation": "Moral corruption is far broader: systemic rationalization of buck-passing onto the vulnerable and future."
        },
        "2": {
          "trapName": "Physical Decay Pun",
          "whyTempting": "Plays on \"corrosion/corruption.\"",
          "refutation": "Unrelated to Gardiner’s ethical argument."
        }
      }
    },
    {
      "id": "em-q19",
      "number": 19,
      "tier": "Intermediate",
      "topic": "Epistemic Bubbles & Echo Chambers",
      "sourceAnchor": "C. Thi Nguyen, \"Echo Chambers and Epistemic Bubbles\" (2020)",
      "stem": "Why does C. Thi Nguyen argue that simply introducing diverse viewpoints or fact-checks often strengthens rather than breaks an echo chamber?",
      "options": [
        "Because fact-checkers always make arithmetic mistakes",
        "Because echo chamber members physically cannot read text outside their group",
        "Because echo chambers are equipped with \"discrediting\" beliefs that interpret external criticism as proof of an adversarial conspiracy, reinforcing trust in insiders",
        "Because diversity of evidence is mathematically impossible to transmit online"
      ],
      "correctIndex": 2,
      "correctExplanation": "Echo chambers function like epistemic cults (inspired by Kathleen Hall Jamieson & Joseph Cappella): they pre-emptively brand outside authorities as corrupt or malicious, so external refutations trigger \"echo-chamber reinforcement\" rather than Bayesian revision.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Fact-Checker Incompetence",
          "whyTempting": "Assumes external evidence fails because it is flawed.",
          "refutation": "Nguyen’s point holds even when outside evidence is accurate and rigorous."
        },
        "1": {
          "trapName": "Exposure-Lack Confusion",
          "whyTempting": "Describes an *epistemic bubble* (lack of access/exposure).",
          "refutation": "Echo chamber members often *see* and mock outside articles regularly; the barrier is trust inversion, not illiteracy or invisibility."
        },
        "3": {
          "trapName": "Technical Impossibility Myth",
          "whyTempting": "Sounds like a network theorem.",
          "refutation": "The mechanism is socio-epistemic trust distribution, not technical bandwidth."
        }
      }
    },
    {
      "id": "em-q20",
      "number": 20,
      "tier": "Intermediate",
      "topic": "Existential Risk Taxonomy",
      "sourceAnchor": "Toby Ord, The Precipice (2020), Ch. 2–5",
      "stem": "In Toby Ord’s assessment in *The Precipice*, how does the total existential risk from anthropogenic threats this century compare to natural background threats (like asteroids and supervolcanoes)?",
      "options": [
        "Natural asteroid impacts pose over 99% of existential risk this century",
        "Anthropogenic existential risks (nuclear war, engineered pandemics, unaligned AI) are vastly larger—by roughly orders of magnitude—than natural background risks",
        "Both natural and anthropogenic risks are literally zero",
        "Natural supervolcanoes cause 50% risk per decade"
      ],
      "correctIndex": 1,
      "correctExplanation": "Ord estimates natural existential risk per century at well under 1 in 10,000 (given humanity survived hundreds of millennia of them), whereas emerging anthropogenic threats—especially biological weapons and unaligned AI—place cumulative century risk orders of magnitude higher.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Natural-Risk Overestimation",
          "whyTempting": "Asteroid impacts are vivid and scientifically familiar.",
          "refutation": "Geological and evolutionary survival records bound natural extinction rates far below modern technological hazards."
        },
        "2": {
          "trapName": "Optimistic Complacency",
          "whyTempting": "Dismisses existential risk altogether.",
          "refutation": "Ord documents concrete physical and technological failure modes."
        },
        "3": {
          "trapName": "Statistical Absurdity",
          "whyTempting": "Arbitrary percentage.",
          "refutation": "If supervolcanoes caused 50% extinction risk per decade, Homo sapiens would not have survived 300,000 years."
        }
      }
    },
    {
      "id": "em-q21",
      "number": 21,
      "tier": "Intermediate",
      "topic": "Quantifier Variance",
      "sourceAnchor": "Eli Hirsch, \"Ontology and Alternative Languages\" (Metametaphysics, 2009)",
      "stem": "What does Eli Hirsch’s thesis of \"Quantifier Variance\" assert about ontological disputes like mereological universalism vs. nihilism?",
      "options": [
        "There is no single metaphysically privileged meaning for \"there exists\"; rival ontologists simply speak alternative languages whose quantifiers differ in breadth, making many disputes merely verbal",
        "The existential quantifier (∃) changes its logical truth table depending on the ambient temperature",
        "All numbers are imaginary and mathematical quantification is contradictory",
        "Every possible fusion of arbitrary objects definitely exists in *Ontologese*"
      ],
      "correctIndex": 0,
      "correctExplanation": "Hirsch argues that competing ontologists (e.g., whether \"a trout-turkey exists\") can charitably interpret each other’s claims as true in their respective quantifier dialects, dissolving apparent deep disagreement as verbal.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Physical Relativism Parody",
          "whyTempting": "Mocks \"variance.\"",
          "refutation": "Variance is semantic/linguistic across conceptual schemes, not physical."
        },
        "2": {
          "trapName": "Mathematical Fictionalism Confusion",
          "whyTempting": "Conflates quantifier semantics with nominalism about math.",
          "refutation": "Hirsch’s primary target is material-object composition debates, not mathematical contradiction."
        },
        "3": {
          "trapName": "Heavyweight Universalism Error",
          "whyTempting": "States David Lewis’s unrestricted composition thesis.",
          "refutation": "Hirsch deflates the dispute between universalists and anti-universalists rather than endorsing heavyweight *Ontologese* universalism."
        }
      }
    },
    {
      "id": "em-q22",
      "number": 22,
      "tier": "Intermediate",
      "topic": "Value Capture & Gamification",
      "sourceAnchor": "C. Thi Nguyen, Games: Agency as Art (2020) / \"How Twitter Gamifies Communication\" (2021)",
      "stem": "In C. Thi Nguyen’s social epistemology and aesthetics of platforms, what is \"value capture\"?",
      "options": [
        "Buying stock shares below fair market value",
        "Capturing enemy flags in multiplayer video games",
        "When an external institutional metric (like likes, citations, or followers) is substituted for a rich, nuanced internal human value, narrowing agency to gaming the simplified score",
        "Recording audio waveforms with lossless compression"
      ],
      "correctIndex": 2,
      "correctExplanation": "Nguyen analyzes how gamified platforms and institutional metrics seduce agents into replacing complex, context-sensitive values (truth, friendship, intellectual depth) with thin, quantifiable proxy scores (retweets, impact factors).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Finance Jargon Swap",
          "whyTempting": "Uses economic \"value\" phrasing.",
          "refutation": "Unrelated to asset pricing."
        },
        "1": {
          "trapName": "Game-Mechanic Literalism",
          "whyTempting": "Nguyen writes extensively on games.",
          "refutation": "Value capture is a normative distortion in real-world social platforms and institutions, even though games highlight how quantified goals work."
        },
        "3": {
          "trapName": "Signal Processing Literalism",
          "whyTempting": "Plays on \"capture.\"",
          "refutation": "Value capture is an agential and moral phenomenon, not audio engineering."
        }
      }
    },
    {
      "id": "em-q23",
      "number": 23,
      "tier": "Intermediate",
      "topic": "Climate Virtues",
      "sourceAnchor": "Dale Jamieson, Reason in a Dark Time (2014)",
      "stem": "Why does Dale Jamieson argue that climate change eludes our evolved moral psychology (\"the paradigm moral problem\")?",
      "options": [
        "Because humans have zero evolutionary capacity for altruism toward strangers",
        "Because our moral emotions evolved for clear, intentional, immediate face-to-face harms (\"Jack steals Jill’s bicycle\"), whereas climate harms are diffused, incremental, unintended, and distant in space and time",
        "Because climate science uses Celsius instead of Fahrenheit",
        "Because international treaties completely solved global emissions in 1997"
      ],
      "correctIndex": 1,
      "correctExplanation": "Jamieson famously contrasts a vivid paradigm case (an identifiable agent intentionally harming a nearby victim) with climate change, where billions of ordinary acts accumulate invisibly across decades and continents without single-agent malice.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Psychological Egoism Overreach",
          "whyTempting": "Explains inaction via pure selfishness.",
          "refutation": "Jamieson acknowledges strong human altruism when victims are salient and harms are direct; the mismatch is structural."
        },
        "2": {
          "trapName": "Unit-Scale Distractor",
          "whyTempting": "Trivial policy confusion.",
          "refutation": "Temperature units have nothing to do with moral psychology."
        },
        "3": {
          "trapName": "Historical Falsehood",
          "whyTempting": "1997 was the Kyoto Protocol.",
          "refutation": "Kyoto failed to halt global emissions growth, illustrating the exact difficulty Jamieson diagnoses."
        }
      }
    },
    {
      "id": "em-q24",
      "number": 24,
      "tier": "Intermediate",
      "topic": "Longtermism & Contingency",
      "sourceAnchor": "William MacAskill, What We Owe the Future (2022), Ch. 2",
      "stem": "Why must MacAskill’s argument for longtermism establish \"contingency\" (path-dependence) in addition to future scale and moral significance?",
      "options": [
        "Because if human history always converged inevitably on the same long-run outcome regardless of our choices, present actions could not meaningfully improve the distant future",
        "Because moral truths change randomly every Tuesday",
        "Because contingency proves the future has zero value",
        "Because historians deny that technological revolutions ever happened"
      ],
      "correctIndex": 0,
      "correctExplanation": "Longtermism rests on three pillars: future people matter (value), there could be vast numbers of them (scale), and *our actions today can durably alter the long-run trajectory* (contingency/tractability) rather than washing out rapidly.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Relativist Non Sequitur",
          "whyTempting": "Links \"contingency\" to moral relativism.",
          "refutation": "Contingency here means causal path-dependence of historical outcomes, not arbitrariness of moral truths."
        },
        "2": {
          "trapName": "Axiological Inversion",
          "whyTempting": "Confuses uncertain outcomes with zero value.",
          "refutation": "Contingency is needed precisely because the future is *immensely valuable* and open to influence."
        },
        "3": {
          "trapName": "Historiographical Fabrication",
          "whyTempting": "Inverts the role of historical evidence.",
          "refutation": "MacAskill cites historical pivots (like moral abolitionism or institutional lock-in) to argue for trajectory contingency."
        }
      }
    },
    {
      "id": "em-q25",
      "number": 25,
      "tier": "Intermediate",
      "topic": "Levels of Abstraction",
      "sourceAnchor": "Luciano Floridi, \"The Method of Levels of Abstraction\" (Minds and Machines, 2008)",
      "stem": "What philosophical mistake does Floridi’s Method of Levels of Abstraction (LoA) warn against when analyzing complex systems like minds, societies, or algorithms?",
      "options": [
        "Admitting that different sciences study different scales of organization",
        "Using mathematical variables when modeling physical systems",
        "Distinguishing between hardware and software layers in computing",
        "Conflating observables belonging to distinct LoAs or demanding a \"view from nowhere\" independent of any modeling interface"
      ],
      "correctIndex": 3,
      "correctExplanation": "Floridi shows that every model presupposes a LoA (a typed set of observables). Confusing an architectural LoA (circuits) with a semantic/agential LoA (beliefs or moral agency) generates pseudo-problems, while naive realism mistakes one LoA for the sole absolute description.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Pluralism Denial",
          "whyTempting": "Assumes LoA requires strict reductionism.",
          "refutation": "LoA embraces multi-level scientific pluralism (a Gradient of Abstractions)."
        },
        "1": {
          "trapName": "Formalism Rejection",
          "whyTempting": "LoAs are formalized with typed variables.",
          "refutation": "Floridi explicitly *uses* typed variables to formalize LoAs."
        },
        "2": {
          "trapName": "Layer-Distinction Inversion",
          "whyTempting": "Hardware/software separation is an engineering example of LoAs.",
          "refutation": "Floridi cites computer-science abstraction layers as his *positive* inspiration, not an error."
        }
      }
    },
    {
      "id": "em-q26",
      "number": 26,
      "tier": "Advanced",
      "topic": "Joint-Carving Substantivity",
      "sourceAnchor": "Theodore Sider, Writing the Book of the World (2011), Ch. 4 & 9",
      "stem": "How does Theodore Sider respond to Eli Hirsch’s quantifier-variance claim that debates over composite objects are merely verbal?",
      "options": [
        "By conceding that logic has no relation to reality and all metaphysics is poetry",
        "By arguing that the existential quantifier itself can carve reality at its logical joints (\"Ontologese\"), making one quantifier meaning objectively privileged and the dispute substantive",
        "By claiming English grammar legally binds fundamental physics",
        "By banning the use of quantifiers in predicate logic"
      ],
      "correctIndex": 1,
      "correctExplanation": "Extending David Lewis’s naturalness from predicates to logical constants (quantifiers, modality, tense), Sider argues that if one candidate quantifier meaning is uniquely more structural (joint-carving), then disputes conducted in *Ontologese* are genuinely substantive rather than verbal.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Capitulation Error",
          "whyTempting": "Describes the anti-realist conclusion Sider opposes.",
          "refutation": "Sider is a leading *realist* defender of substantive metaphysics."
        },
        "2": {
          "trapName": "Ordinary-Language Chauvinism",
          "whyTempting": "Hirsch focuses on ordinary English charity.",
          "refutation": "Sider specifically separates *Ontologese* (joint-carving metaphysical language) from everyday English."
        },
        "3": {
          "trapName": "Logical Abolitionism",
          "whyTempting": "Inverts Sider’s formal apparatus.",
          "refutation": "Sider builds his entire framework around quantificational logic and the structure operator `S`."
        }
      }
    },
    {
      "id": "em-q27",
      "number": 27,
      "tier": "Advanced",
      "topic": "Ontological Anti-Realism",
      "sourceAnchor": "David Chalmers, \"Ontological Anti-Realism\" (in Metametaphysics, 2009)",
      "stem": "In David Chalmers’s distinction between \"lightweight\" and \"heavyweight\" ontological realism, what characterizes a heavyweight realist?",
      "options": [
        "Holding that existential quantifier assertions in ontological debates possess an objective, determinate truth-value grounded in absolute reality even when ordinary empirical facts are settled",
        "Holding that physical objects have mass greater than 100 kilograms",
        "Holding that Carnap’s internal vs. external distinction dissolves all existence disputes",
        "Holding that existence depends exclusively on psychological polling"
      ],
      "correctIndex": 0,
      "correctExplanation": "Chalmers characterizes heavyweight ontological realism as believing that after all empirical microphysical truths are known, there remains a deep, determinate fact of the matter about an absolute existence quantifier (e.g., whether mereological sums really exist).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Physical Weight Pun",
          "whyTempting": "Plays on \"heavyweight.\"",
          "refutation": "The term concerns metaphysical commitment/determinacy, not gravitational mass."
        },
        "2": {
          "trapName": "Anti-Realist Reversal",
          "whyTempting": "Carnapian deflationism is Chalmers’s *own* anti-realist sympathy.",
          "refutation": "Carnapian dissolution is the hallmark of ontological *anti-realism*, not heavyweight realism."
        },
        "3": {
          "trapName": "X-Phi Conflation",
          "whyTempting": "Conflates realism with experimental surveys.",
          "refutation": "Heavyweight realists explicitly reject reducing absolute ontology to human polling."
        }
      }
    },
    {
      "id": "em-q28",
      "number": 28,
      "tier": "Advanced",
      "topic": "Expertise Defense in X-Phi",
      "sourceAnchor": "Timothy Williamson, The Philosophy of Philosophy (2007); Schwitzgebel & Cushman (2012)",
      "stem": "What empirical finding by Eric Schwitzgebel and Fiery Cushman (2012) challenged the \"Expertise Defense\" against Negative X-Phi?",
      "options": [
        "Professional philosophy PhDs exhibited order effects and framing biases on moral dilemmas (such as trolley and doctrine-of-double-effect cases) at rates comparable to non-philosophers",
        "Philosophy professors scored 100% consistently across every counterbalanced framing condition",
        "Non-philosophers outperformed philosophers on symbolic modal logic proofs",
        "Moral philosophers refused to recognize the doctrine of double effect"
      ],
      "correctIndex": 0,
      "correctExplanation": "Schwitzgebel & Cushman (2012) tested professional ethicists and philosophers alongside laypeople and found that order of presentation significantly shifted even experts’ moral intuitions and subsequent principle endorsements—undercutting assumptions that training automatically immunizes intuitions against bias.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Expertise-Immunity Assumption",
          "whyTempting": "States what the Expertise Defense predicted.",
          "refutation": "Schwitzgebel & Cushman’s data directly falsified uniform expert immunity to order effects."
        },
        "2": {
          "trapName": "Modal-Logic Distractor",
          "whyTempting": "Changes the domain from moral cases to formal proofs.",
          "refutation": "Their study examined moral judgment stability (trolley/double-effect/action-omission), not formal logic exams."
        },
        "3": {
          "trapName": "Familiarity Denial",
          "whyTempting": "Suggests lack of conceptual knowledge.",
          "refutation": "Ethicists knew the doctrine well, yet *still* showed order-dependent intuition shifts and post-hoc rationalization."
        }
      }
    },
    {
      "id": "em-q29",
      "number": 29,
      "tier": "Advanced",
      "topic": "Strong vs. Weak Longtermism",
      "sourceAnchor": "Hilary Greaves & William MacAskill, \"The Case for Strong Longtermism\" (GPI Working Paper, 2021)",
      "stem": "What distinguishes \"strong longtermism\" (Greaves & MacAskill) from \"weak/axiological longtermism\"?",
      "options": [
        "Strong longtermism demands violent revolution, whereas weak longtermism demands voting",
        "Strong longtermism claims that for the most important decision-making contexts today, what we *ought* to do is determined primarily by effects on the far future, not merely that future value is large",
        "Weak longtermism claims human extinction would be good, whereas strong longtermism opposes extinction",
        "Strong longtermism ignores all uncertainty and probability calculations"
      ],
      "correctIndex": 1,
      "correctExplanation": "Axiological longtermism states that the moral value of the long-term future is huge; *strong* longtermism takes the further *deontic* step that in our most consequential choices, optimizing expected far-future impact dominates what we ought to do overall.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Political Radicalism Caricature",
          "whyTempting": "Reads \"strong\" as militant.",
          "refutation": "Both versions are purely ethical/decision-theoretic theses about expected value and right action."
        },
        "2": {
          "trapName": "Antinatalist Confusion",
          "whyTempting": "Contrasts optimism vs. pessimism.",
          "refutation": "Both weak and strong longtermism view premature extinction as catastrophic."
        },
        "3": {
          "trapName": "Certainty Fallacy",
          "whyTempting": "Assumes strong claims ignore uncertainty.",
          "refutation": "Greaves & MacAskill explicitly rely on *expected value* under severe epistemic uncertainty."
        }
      }
    },
    {
      "id": "em-q30",
      "number": 30,
      "tier": "Advanced",
      "topic": "Cluelessness Objection",
      "sourceAnchor": "Hilary Greaves, \"Cluelessness\" (Proceedings of the Aristotelian Society, 2016); James Lenman (2000)",
      "stem": "What is \"complex cluelessness\" in consequentialist ethics and longtermism?",
      "options": [
        "Cases where an action’s foreseeable near-term benefit could trigger vast, inscrutable positive or negative ripple effects over centuries whose probabilities cannot meaningfully be bounded",
        "Simple arithmetic errors made when counting donations",
        "Forgetting to read the consent form in an empirical study",
        "Complete ignorance of all laws of physics in the present moment"
      ],
      "correctIndex": 0,
      "correctExplanation": "Greaves (2016) distinguishes *simple* cluelessness (zero idea what might happen) from *complex cluelessness* (e.g., saving a life or funding development alters who is born, shifting future history in ways whose net sign over millennia resists precise probability assignment).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Computational Slip Error",
          "whyTempting": "Trivializes \"cluelessness.\"",
          "refutation": "Cluelessness is an epistemic limitation of causal forecasting over chaotic long horizons, not arithmetic mistakes."
        },
        "2": {
          "trapName": "Research-Ethics Misplacement",
          "whyTempting": "Sounds like procedural oversight.",
          "refutation": "Unrelated to IRB consent forms."
        },
        "3": {
          "trapName": "Near-Term Ignorance Confusion",
          "whyTempting": "Confuses far-future chaos with ignorance of immediate physical laws.",
          "refutation": "We know immediate causal laws well; cluelessness concerns chaotic, identity-shifting long-run cascades."
        }
      }
    },
    {
      "id": "em-q31",
      "number": 31,
      "tier": "Advanced",
      "topic": "Climate Discounting",
      "sourceAnchor": "Nicholas Stern, The Economics of Climate Change (2007); John Broome, Climate Matters (2012)",
      "stem": "Why do philosophers like John Broome and Stephen Gardiner criticize high \"pure time preference\" rates (δ or ρ) in climate-economics cost-benefit models?",
      "options": [
        "Because positive discount rates make climate mitigation look *too* urgent and expensive",
        "Because pure time preference discounts future people’s well-being merely for living later in time, violating the impartial moral principle that location in time is as irrelevant as location in space",
        "Because economists forgot how to calculate compound interest",
        "Because future generations will definitely be immortal and immune to heat stress"
      ],
      "correctIndex": 1,
      "correctExplanation": "Following Frank Ramsey’s famous remark that discounting later enjoyment is \"ethically indefensible,\" Broome and Gardiner reject high pure time preference (ρ) as generational discrimination—unlike growth-based discounting (ηg), which tracks diminishing marginal utility if future people are richer.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Sign Reversal Error",
          "whyTempting": "Forgets how discounting shrinks future damages.",
          "refutation": "Higher discount rates shrink the present value of future climate damages, making immediate mitigation look *less* urgent, not more."
        },
        "2": {
          "trapName": "Technical Incompetence Caricature",
          "whyTempting": "Dismisses the math.",
          "refutation": "The dispute is strictly normative (how to value future lives), not algebraic."
        },
        "3": {
          "trapName": "Sci-Fi Immortality Assumption",
          "whyTempting": "Exaggerates technological optimism.",
          "refutation": "Even optimistic growth scenarios face physical heat thresholds and non-substitutable ecosystem collapse."
        }
      }
    },
    {
      "id": "em-q32",
      "number": 32,
      "tier": "Advanced",
      "topic": "Grounding Skepticism",
      "sourceAnchor": "Jessica Wilson, \"No Work for a Theory of Grounding\" (Inquiry, 2014)",
      "stem": "What is Jessica Wilson’s central skeptical critique of contemporary \"Big-G\" Grounding theorists like Fine and Schaffer?",
      "options": [
        "Physical objects do not depend on their parts in any sense whatsoever",
        "Abstract \"Grounding\" is too metaphysically coarse-grained to resolve substantive questions (like physicalism vs. dualism), which actually turn on specific \"small-g\" relations like type-identity, realization, or emergence",
        "All metaphysics should be replaced by behavioral X-Phi surveys",
        "Grounding is symmetric and reflexive rather than asymmetric"
      ],
      "correctIndex": 1,
      "correctExplanation": "Wilson (2014) argues that merely saying \"the mental is grounded in the physical\" leaves undecided whether physicalism, emergentism, or epiphenomenalism holds; real explanatory work is done by specific *small-g* metaphysical relations.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dependence Nihilism",
          "whyTempting": "Assumes skeptics about Grounding deny all dependence.",
          "refutation": "Wilson strongly *endorses* specific small-g dependence relations (realization, constitution, etc.); she doubts only the utility of one umbrella Big-G primitive."
        },
        "2": {
          "trapName": "Methodological Swap",
          "whyTempting": "Mixes two emerging fields from this suite.",
          "refutation": "Wilson is a traditional analytic metaphysician, not an X-Phi reductionist."
        },
        "3": {
          "trapName": "Property Inversion",
          "whyTempting": "Contradicts standard grounding axioms.",
          "refutation": "Wilson’s objection is under-informativeness (\"too coarse\"), not claiming grounding is symmetric."
        }
      }
    },
    {
      "id": "em-q33",
      "number": 33,
      "tier": "Advanced",
      "topic": "X-Phi & Knowledge",
      "sourceAnchor": "Weinberg, Nichols & Stich, \"Normativity and Epistemic Intuitions\" (2001)",
      "stem": "In Weinberg, Nichols, and Stich (2001), what epistemic significance was attached to cultural differences on Gettier and Truetemp cases between Western and East Asian participants?",
      "options": [
        "It proved that knowledge requires only true belief without justification",
        "If intuition-based epistemology reflects culturally local cognitive styles rather than universal truth-tracking, philosophers cannot treat their own group’s case intuitions as authoritative norms",
        "It demonstrated that East Asian participants have no concept of truth",
        "It vindicated Cartesian foundationalism completely"
      ],
      "correctIndex": 1,
      "correctExplanation": "Weinberg et al. (2001) reported higher rates of \"really knows\" verdicts on Gettier-like cases among East Asian participants and higher sensitivity to reliability in Truetemp cases among Western participants—challenging \"intuition-driven romanticism\" in epistemology.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Substantive Theory Leap",
          "whyTempting": "Confuses methodological skepticism with endorsing a simpler definition of knowledge.",
          "refutation": "The paper challenges the *method* of relying on uncalibrated intuitions, rather than proving JTB or TB is true."
        },
        "2": {
          "trapName": "Cultural Deficit Misreading",
          "whyTempting": "Misinterprets variation as absence of epistemic concepts.",
          "refutation": "Both groups possess sophisticated epistemic norms; their intuitive boundary-drawing on edge thought experiments diverged."
        },
        "3": {
          "trapName": "Foundationalist Inversion",
          "whyTempting": "Reverses the paper’s conclusion.",
          "refutation": "Cross-cultural variation undermines Cartesian armchair certainty about epistemic intuitions."
        }
      }
    },
    {
      "id": "em-q34",
      "number": 34,
      "tier": "Advanced",
      "topic": "Value Lock-In",
      "sourceAnchor": "Nick Bostrom (2014); William MacAskill, What We Owe the Future (2022), Ch. 4",
      "stem": "Why do longtermists view \"value lock-in\" (assisted by persistent digital institutions or aligned/unaligned superintelligent agents) as an existential-scale hazard even if humanity does not go extinct?",
      "options": [
        "Because lock-in only affects municipal zoning permits",
        "Because locked values prevent software engineers from updating smartphone operating systems",
        "Because moral progress ended permanently in the nineteenth century",
        "Because locking in a flawed, authoritarian, or morally stunted global value system permanently across future millennia would destroy almost all of humanity’s potential for moral progress"
      ],
      "correctIndex": 3,
      "correctExplanation": "Ord’s and MacAskill’s definition of existential catastrophe explicitly includes *unrecoverable dystopian lock-in*: if technology allows a regime or static specification to permanently freeze moral reflection, humanity forfeits future moral discovery and flourishing without physical extinction.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Scale Trivialization",
          "whyTempting": "Minimizes the scope of lock-in.",
          "refutation": "Municipal rules are reversible; existential value lock-in is global and near-permanent."
        },
        "1": {
          "trapName": "Software Versioning Pun",
          "whyTempting": "Conflates civilizational lock-in with vendor software lock-in.",
          "refutation": "MacAskill analyzes permanent global institutional/ideological stagnation, not smartphone OS updates."
        },
        "2": {
          "trapName": "Historical Endism Error",
          "whyTempting": "Echoes \"end of history\" rhetoric.",
          "refutation": "Longtermists warn *against* assuming current morality is complete—moral progress is fragile and ongoing."
        }
      }
    },
    {
      "id": "em-q35",
      "number": 35,
      "tier": "Advanced",
      "topic": "Epistemic Engineering & Trust",
      "sourceAnchor": "C. Thi Nguyen (2020) & Regina Rini (2017) on Partisan Testimony",
      "stem": "Why does C. Thi Nguyen characterize joining an echo chamber as a \"social epistemic trap\" that can be hard for a rational truth-seeker to escape from the inside?",
      "options": [
        "Because echo chambers exist exclusively on encrypted dark-web servers",
        "Because echo chambers erase all long-term memory through hypnosis",
        "Because members are forbidden from using logic or modus ponens",
        "Because once an agent adopts the echo chamber’s core distrust of outside experts, every subsequent internal reasoning step appears locally rational while remaining globally cut off from correction"
      ],
      "correctIndex": 3,
      "correctExplanation": "Nguyen shows echo chambers are frighteningly compatible with individual local rationality: given distorted prior credibility assignments (outsiders are liars, insiders are honest), updating on evidence actually reinforces false beliefs rather than dissolving them.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Underground-Tech Myth",
          "whyTempting": "Confuses mainstream social media/cable dynamics with the dark web.",
          "refutation": "Echo chambers thrive openly on mainstream broadcasts, social platforms, and closed communities."
        },
        "1": {
          "trapName": "Sci-Fi Mind-Control Myth",
          "whyTempting": "Explains irrational persistence via coercion.",
          "refutation": "Nguyen’s insight is that *no* hypnosis is needed—distorted testimonial trust networks suffice."
        },
        "2": {
          "trapName": "Deductive Incompetence Fallacy",
          "whyTempting": "Assumes conspiracy thinkers are simply illogical.",
          "refutation": "Echo-chamber members often reason intensely and logically *within* their rigged credibility premises."
        }
      }
    },
    {
      "id": "em-q36",
      "number": 36,
      "tier": "Advanced",
      "topic": "Philosophy of Information & Privacy",
      "sourceAnchor": "Luciano Floridi, \"Four Challenges for a Theory of Informational Privacy\" (2006) / The Ethics of Information (2013)",
      "stem": "How does Floridi’s ontological theory of informational privacy differ from standard \"control-over-data\" or \"access-restriction\" views?",
      "options": [
        "It reduces privacy strictly to monetary licensing fees paid to individuals",
        "It argues personal information has zero moral connection to human identity",
        "It claims privacy requires destroying all written language",
        "It treats personal information as *constitutive* of a person’s informational identity (\"you are your information\"), so unauthorized breaches are analogous to kidnapping or bodily trespass rather than mere property theft"
      ],
      "correctIndex": 3,
      "correctExplanation": "Within Floridi’s Information Ethics, persons are constituted as informational organisms (*inforgs*); thus, invading or distorting someone’s informational sphere violates *who they are* ontologically, explaining why privacy breaches feel personally invasive even without financial loss.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Property-Licensing Reduction",
          "whyTempting": "Reflects economic \"data dividend\" proposals.",
          "refutation": "Floridi explicitly contrasts his ontological \"constitutive\" view with reductive property/ownership models."
        },
        "1": {
          "trapName": "Identity Detachment Error",
          "whyTempting": "Matches crude \"data is just external metadata\" models.",
          "refutation": "Floridi explicitly defends *constitutive* identity (\"we are our information\")."
        },
        "2": {
          "trapName": "Literacy Abolition Parody",
          "whyTempting": "Hyperbolic reaction to informational friction.",
          "refutation": "Floridi develops privacy theory for constructive stewardship of the Infosphere, not abolishing writing."
        }
      }
    },
    {
      "id": "em-q37",
      "number": 37,
      "tier": "Advanced",
      "topic": "Grounding & Explanation",
      "sourceAnchor": "Michael Raven (2015); Fine (2012); Dasgupta (2014)",
      "stem": "What separates \"unionism\" from \"separatism\" regarding the relationship between metaphysical grounding and metaphysical explanation?",
      "options": [
        "Unionists identify grounding with metaphysical explanation itself, whereas separatists treat grounding as a worldly mind-independent dependence relation that *backs* explanations (just as causation backs causal explanations)",
        "Unionists advocate labor unions for university philosophers, whereas separatists oppose academic tenure",
        "Unionists claim only minds exist, whereas separatists claim only quarks exist",
        "Separatists claim nothing can ever explain anything else"
      ],
      "correctIndex": 0,
      "correctExplanation": "Michael Raven (2015) coined this taxonomy: unionists (e.g., Fine, Litland) hold grounding *is* a form of non-causal explanation, while separatists (e.g., Schaffer, Audi) hold grounding is a worldly ontic relation that *grounds/backs* metaphysical explanations without being identical to them.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Political-Labor Pun",
          "whyTempting": "Reads \"unionism/separatism\" politically.",
          "refutation": "In metametaphysics, Raven’s terms strictly classify the grounding-explanation nexus."
        },
        "2": {
          "trapName": "Idealism-vs.-Atomism Confusion",
          "whyTempting": "Invokes classic metaphysical camps.",
          "refutation": "Both unionists and separatists can be physicalists or pluralists; they disagree on whether grounding is epistemic/explanatory or purely ontic."
        },
        "3": {
          "trapName": "Explanatory Nihilism",
          "whyTempting": "Misreads \"separatism\" as denying explanation.",
          "refutation": "Separatists affirm metaphysical explanations—they simply distinguish the worldly backing relation from the explanation itself."
        }
      }
    },
    {
      "id": "em-q38",
      "number": 38,
      "tier": "Advanced",
      "topic": "Non-Identity & Climate Policy",
      "sourceAnchor": "Derek Parfit (1984); Caney (2014); Gardiner (2011)",
      "stem": "Why does Parfit’s Non-Identity Problem create a conceptual puzzle for purely victim-affecting (\"person-affecting\") objections to reckless climate pollution?",
      "options": [
        "Because broad energy and climate policies alter who meets whom and when children are conceived, meaning future people born after centuries of high emissions might not otherwise have existed at all, so they cannot claim the policy made *them personally* worse off than non-existence",
        "Because future humans will not possess personal names",
        "Because carbon dioxide molecules cannot be individually tracked across state borders",
        "Because person-affecting ethics rejects all duties toward currently living infants"
      ],
      "correctIndex": 0,
      "correctExplanation": "Since drastic climate-policy choices shift demographic timelines, different specific individuals exist under mitigation vs. depletion. Provided their lives remain worth living, a narrow \"nobody is made worse off than they would otherwise have been\" test struggles to condemn the reckless policy—pushing ethicists toward impersonal or rights-threshold principles.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Nominal Literalism",
          "whyTempting": "Plays on \"identity.\"",
          "refutation": "Non-identity concerns *numerical* personal identity (which specific people come into existence), not naming."
        },
        "2": {
          "trapName": "Physical Tracking Distractor",
          "whyTempting": "Sounds like a causation-tracing issue.",
          "refutation": "Even with perfect emissions tracing, the counterfactual existence shift creates the Non-Identity Problem."
        },
        "3": {
          "trapName": "Living-Infants Conflation",
          "whyTempting": "Confuses already-existing children with not-yet-conceived generations.",
          "refutation": "Currently living infants already have fixed identities and can directly be harmed; the puzzle arises for *future non-identical* people."
        }
      }
    },
    {
      "id": "em-q39",
      "number": 39,
      "tier": "Expert",
      "topic": "Counterfactuals & Expertise Defense",
      "sourceAnchor": "Timothy Williamson, The Philosophy of Philosophy (2007), Ch. 6–7",
      "stem": "How does Timothy Williamson’s account of philosophical method in *The Philosophy of Philosophy* seek to bypass traditional \"Cartesian intuition\" attacks from X-Phi?",
      "options": [
        "By arguing that Gettier and similar case judgments are exercises of ordinary *counterfactual reasoning* (evaluating \"what would follow if such a case obtained\"), not a mysterious faculty of infallible \"intuition\" or purely analytic linguistic rules",
        "By conceding that philosophy is strictly a branch of empirical sociology",
        "By asserting that philosophers possess a special sixth sensory organ for Platonic Forms",
        "By claiming all counterfactual conditionals are truth-valueless"
      ],
      "correctIndex": 0,
      "correctExplanation": "Williamson (2007) rejects both rationalist \"special intuition\" talk and linguistic conceptualism (\"epistemological analyticity\"). Instead, he treats case judgments as counterfactual evaluations continuous with everyday and scientific modal cognition—which explains why training sharpens them without invoking magical faculties.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Naturalistic Capitulation",
          "whyTempting": "Sounds close to X-Phi’s empirical turn.",
          "refutation": "Williamson defends *armchair* philosophy against X-Phi reductionism."
        },
        "2": {
          "trapName": "Rationalist Caricature",
          "whyTempting": "Many rationalists talk about non-empirical intuition.",
          "refutation": "Williamson explicitly distances himself from \"special faculty\" rationalism."
        },
        "3": {
          "trapName": "Counterfactual Nihilism",
          "whyTempting": "Positivists were skeptical of modality.",
          "refutation": "Williamson builds his entire method on the truth-aptness and epistemic reliability of counterfactual reasoning."
        }
      }
    },
    {
      "id": "em-q40",
      "number": 40,
      "tier": "Expert",
      "topic": "Grounding & Fundamentality Regress",
      "sourceAnchor": "Jonathan Schaffer (2009); Kit Fine (2012); Matteo Morganti / Bliss (2013) on Metaphysical Infinitism",
      "stem": "What position challenges standard \"Metaphysical Foundationalism\" (the thesis that all grounding chains must terminate in an ungrounded fundamental base)?",
      "options": [
        "Metaphysical Infinitism (or \"gunk\" / non-well-founded grounding), which maintains that reality could descend infinitely through ever-more-fundamental levels without a bottom layer",
        "Logical Positivism’s claim that grounding chains terminate in sensory protocol sentences",
        "Naive realism about unicorns",
        "Aristotle’s doctrine of four causes in *Physics* II"
      ],
      "correctIndex": 0,
      "correctExplanation": "While Schaffer’s foundationalism requires grounding chains to be well-founded (terminating in a fundamental base), Bliss (2013), Morganti (2014), and Tahko examine *metaphysical infinitism* (\"gunk\" or infinite descent) and coherentist mutual-dependence models that deny well-foundedness is a logical necessity.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Epistemic-vs.-Metaphysical Foundationalism Mix-Up",
          "whyTempting": "Protocol sentences belong to epistemic foundationalism (Neurath/Carnap debates).",
          "refutation": "Metaphysical foundationalism concerns *ontic grounding chains*, not epistemic sensory beliefs."
        },
        "2": {
          "trapName": "Irrelevant Meinongianism",
          "whyTempting": "Classic ontological example.",
          "refutation": "Unicorns concern non-existent objects, not the well-foundedness of grounding orders."
        },
        "3": {
          "trapName": "Classical Foundationalist Inversion",
          "whyTempting": "Aristotle inspired Schaffer’s grounding revival.",
          "refutation": "Aristotle himself favored *stopping* infinite regresses in unmoved/fundamental substances rather than defending infinitism."
        }
      }
    },
    {
      "id": "em-q41",
      "number": 41,
      "tier": "Expert",
      "topic": "Easy Ontology & Bad Company Objection",
      "sourceAnchor": "Amie Thomasson, Ontology Made Easy (2015); Ross Cameron / Ted Sider objections",
      "stem": "What is the \"Bad Company Objection\" raised against Amie Thomasson’s Easy Ontology, and how does she reply?",
      "options": [
        "Critics claim Frege’s Axiom V proves tables do not exist; she replies tables are abstract sets",
        "Critics warn that Thomasson collaborated with corporate tech monopolies; she replies by donating royalties",
        "Critics warn that if conceptual application rules make existence claims \"easy,\" absurd concepts (like \"incars\" or racist slurs/bogus spirits) would automatically generate real entities; Thomasson replies that non-empty existence still requires empirical satisfaction of worldly conditions and coherent, defect-free concepts",
        "Critics argue no two objects can share the same spatial region; she replies by endorsing dualism"
      ],
      "correctIndex": 2,
      "correctExplanation": "Echoing the neo-Fregean \"Bad Company\" problem (which pairs consistent abstraction principles with inconsistent ones like Basic Law V), critics worry Easy Ontology’s trivial inferences inflate ontology with bizarre or contradictory terms. Thomasson restricts valid easy inferences to non-defective, empirically fulfilled application conditions (excluding inconsistent or false-presupposition terms like \"witch\" or \"phlogiston\").",
      "distractorAnalysis": {
        "0": {
          "trapName": "Fregean Confusion",
          "whyTempting": "Mentions Frege’s inconsistent Basic Law V (which *does* motivate Bad Company worries).",
          "refutation": "Thomasson never claims tables are abstract sets; she defends concrete ordinary objects via sortal application rules."
        },
        "1": {
          "trapName": "Corporate-Ethics Pun",
          "whyTempting": "Reads \"Bad Company\" literally.",
          "refutation": "In philosophy of math and metametaphysics, \"Bad Company\" is a standard technical label from Crispin Wright’s neo-Fregean debates."
        },
        "3": {
          "trapName": "Co-Location Problem Swap",
          "whyTempting": "Statue/clay co-location is another material-constitution puzzle.",
          "refutation": "That is a puzzle about coinciding objects, not the Bad Company objection to easy existence inferences."
        }
      }
    },
    {
      "id": "em-q42",
      "number": 42,
      "tier": "Expert",
      "topic": "Population Axiology & Longtermism",
      "sourceAnchor": "Derek Parfit (1984); Hilary Greaves & William MacAskill (2021); Arrhenius Impossibility Theorems",
      "stem": "Why do Gustaf Arrhenius’s impossibility theorems in population ethics matter directly to longtermist moral prioritization?",
      "options": [
        "They prove no population axiology can simultaneously satisfy every seemingly plausible intuition (avoiding both the Repugnant Conclusion and the Sadistic Conclusion/anti-egalitarianism), forcing longtermists to make explicit, contested axiomatic choices",
        "They prove that maximizing total utility never favors creating happy future lives",
        "They demonstrate that existential risk prevention violates Bayes’s Theorem",
        "They establish mathematically that Earth’s population will peak in 2040"
      ],
      "correctIndex": 0,
      "correctExplanation": "Arrhenius (2000, *Future Generations*) proved formal impossibility results showing *Total* utilitarianism implies the Repugnant Conclusion while *Average* utilitarianism implies bizarre \"Sadistic\" or \"Mere Addition\" failures—meaning longtermist expected-value calculations cannot remain neutral among contested population axiologies.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Total-View Inversion",
          "whyTempting": "Confuses Total vs. Average utilitarianism.",
          "refutation": "Total utilitarianism *does* favor adding positive-welfare lives (which drives the Repugnant Conclusion)."
        },
        "2": {
          "trapName": "Epistemic-Axiological Conflation",
          "whyTempting": "Mentions Bayes’s Theorem alongside expected value.",
          "refutation": "Arrhenius’s theorems govern *axiological orderings* of populations, not Bayesian probability updating."
        },
        "3": {
          "trapName": "Demographic Prediction Confusion",
          "whyTempting": "Conflates \"population ethics\" with UN demographic projections.",
          "refutation": "Population axiology concerns moral value comparisons across variable-sized populations, not empirical birth-rate forecasts."
        }
      }
    },
    {
      "id": "em-q43",
      "number": 43,
      "tier": "Expert",
      "topic": "Fanaticism & Expected Value",
      "sourceAnchor": "Nick Bostrom, \"Pascal’s Mugging\" (2009); Hayden Wilkinson (2022) on Moral Fanaticism",
      "stem": "What philosophical dilemma does \"Pascal’s Mugging\" pose for unbounded expected-value reasoning in existential risk and longtermism?",
      "options": [
        "Expected-value maximization prohibits buying any form of health insurance",
        "Street muggers routinely cite Blaise Pascal when stealing philosophy textbooks",
        "An unbounded utility function paired with non-zero tiny credences lets hypothetical astronomical payoffs dominate decision theory even at vanishingly microscopic probabilities",
        "Bounded utility functions always recommend ignoring all future generations"
      ],
      "correctIndex": 2,
      "correctExplanation": "Bostrom’s \"Pascal’s Mugging\" shows that if value scales without bound and one assigns non-zero probability to a mugger claiming magical powers over trillions of lives, standard EU maximization says pay up—forcing longtermists to grapple with boundedness, scope-sensitivity, or probability-thresholding without discarding realistic high-stakes X-risks (where probabilities are ~1–10%, not 10^-100).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Risk-Aversion Reversal",
          "whyTempting": "Insurance relies on diminishing marginal utility of money.",
          "refutation": "Expected-utility theory with concave utility over wealth *supports* buying insurance."
        },
        "1": {
          "trapName": "Anachronistic Literalism",
          "whyTempting": "Takes the thought experiment’s colorful framing literally.",
          "refutation": "It is a formal decision-theoretic counterexample to naive unbounded EU maximization."
        },
        "3": {
          "trapName": "Bounded-Implies-Zero Fallacy",
          "whyTempting": "Assumes bounding utility destroys longtermism.",
          "refutation": "Difference-making boundedness (e.g., capping extreme stakes far beyond galaxy-scale) can reject 10^-50 muggings while still prioritizing 10% existential risks."
        }
      }
    },
    {
      "id": "em-q44",
      "number": 44,
      "tier": "Expert",
      "topic": "Knobe Effect Mechanisms",
      "sourceAnchor": "Joshua Knobe (2010), \"Person as Scientist, Person as Moralist\"; Edouard Machery (2008)",
      "stem": "In Knobe’s later theoretical synthesis (\"Person as Scientist, Person as Moralist\", 2010), how does he interpret the Knobe Effect’s impact on cognitive science and philosophy?",
      "options": [
        "Moral judgment is strictly an error introduced by failing high-school biology",
        "Moral considerations do not merely bias a purely value-free folk concept from outside; rather, normative evaluation is built directly into the default cognitive competence guiding concepts like \"intentional,\" \"cause,\" and \"doing vs. allowing\"",
        "Only verbs in Romance languages exhibit moral-valence asymmetries",
        "The Knobe Effect disappears completely whenever people reflect for more than five seconds"
      ],
      "correctIndex": 1,
      "correctExplanation": "In *Person as Scientist, Person as Moralist* (2010), Knobe argues against treating moral asymmetries as mere \"performance noise\" on top of an isolated \"scientist\" module—proposing instead that moral evaluation fundamentally shapes ordinary causal and intentionality cognition.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Performance-Error Simplification",
          "whyTempting": "Rival theorists (like Alicke’s blame-validation or Adams & Steadman) *do* treat it as pragmatic/performance bias.",
          "refutation": "Knobe’s 2010 thesis *opposes* the pure bias/noise view, claiming normativity penetrates core competence."
        },
        "2": {
          "trapName": "Linguistic Narrowing Error",
          "whyTempting": "Cross-linguistic replication checks are common.",
          "refutation": "The Knobe effect replicates across English, Hindi, German, Japanese, and many non-Romance languages."
        },
        "3": {
          "trapName": "Cognitive-Reflection Myth",
          "whyTempting": "System-2 deliberation fixes some heuristics.",
          "refutation": "The Knobe effect persists strongly even among reflective adults and trained philosophers."
        }
      }
    },
    {
      "id": "em-q45",
      "number": 45,
      "tier": "Expert",
      "topic": "Philosophy of Information & Epistemology",
      "sourceAnchor": "Luciano Floridi, The Philosophy of Information (2011), Ch. 8–10 (\"The Logic of Being Informed\" & Networked Knowledge)",
      "stem": "How does Luciano Floridi propose replacing Gettier-vulnerable \"justified true belief\" (JTB) analyses with an information-theoretic account of knowledge?",
      "options": [
        "By returning to strict Cartesian innate ideas deduced without sensory input",
        "By claiming that any random guess automatically counts as knowledge if typed into a search engine",
        "By denying that truth plays any role in semantic information",
        "By analyzing knowledge via *accounted* semantic information: true semantic information embedded in an explanatory network of mutual accounts/questions-and-answers, bypassing purely mentalistic belief-justification loops"
      ],
      "correctIndex": 3,
      "correctExplanation": "Floridi’s *network theory of account* (Ch. 10–12 of *The Philosophy of Information*) models epistemic agents as holding semantic information stabilized by mutually supportive question-answer accounts, aiming to dissolve classic Gettier luck and semantic externalism puzzles.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Rationalist Regression",
          "whyTempting": "Associates conceptual frameworks with Cartesianism.",
          "refutation": "Floridi’s LoA-based Informational Structural Realism is anti-Cartesian and constructionist-realist."
        },
        "1": {
          "trapName": "Search-Engine Epistemology Caricature",
          "whyTempting": "Conflates information retrieval with epistemic account.",
          "refutation": "Floridi explicitly requires an *account* (explanatory informational network), not lucky search hits."
        },
        "2": {
          "trapName": "Veridicality Denial",
          "whyTempting": "Confuses Shannon entropy with Floridi’s semantic information.",
          "refutation": "Floridi insists semantic information *entails* truth (veridicality thesis)."
        }
      }
    },
    {
      "id": "em-q46",
      "number": 46,
      "tier": "Expert",
      "topic": "Grounding & Meta-Grounding",
      "sourceAnchor": "Karen Bennett (2011); Louis deRosset (2013); Shamik Dasgupta (2014) on Meta-Grounding",
      "stem": "What is the \"meta-grounding\" question posed by Karen Bennett, Louis deRosset, and Shamik Dasgupta?",
      "options": [
        "Whether soil grounding rods protect supercomputers from lightning",
        "Whether philosophical journals should double-blind review metaphysics papers",
        "If A grounds B, what (if anything) grounds the *grounding fact itself*—i.e., what grounds the fact \"[A grounds B]\"?",
        "How many axioms Zermelo-Fraenkel set theory contains"
      ],
      "correctIndex": 2,
      "correctExplanation": "Meta-grounding asks whether relational facts like \"[A grounds B]\" are themselves fundamental, grounded purely in A (Bennett/deRosset), or grounded in essence/autonomous facts (Dasgupta’s \"autonomous\" facts that are neither grounded nor fundamental in the ordinary sense).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Electrical Engineering Pun",
          "whyTempting": "Takes \"grounding\" electrically.",
          "refutation": "Unrelated to electrical earthing."
        },
        "1": {
          "trapName": "Publishing-Process Confusion",
          "whyTempting": "Reads \"meta-\" as sociology of the profession.",
          "refutation": "Meta-grounding is an internal structural puzzle in the metaphysics of grounding."
        },
        "3": {
          "trapName": "Set-Theory Axiom Count",
          "whyTempting": "Set theory appears in grounding examples ({Socrates}).",
          "refutation": "ZFC axiom counting does not answer what grounds grounding facts."
        }
      }
    },
    {
      "id": "em-q47",
      "number": 47,
      "tier": "Expert",
      "topic": "Individual Climate Duties",
      "sourceAnchor": "Walter Sinnott-Armstrong, \"It’s Not My Fault\" (2005); Avram Hiller (2011); Julia Nefsky (2017)",
      "stem": "What paradox does Walter Sinnott-Armstrong’s \"Sunday Joyride\" challenge pose for individual carbon ethics, and how do consequentialist/collective replies (e.g., Hiller, Nefsky) answer it?",
      "options": [
        "Nefsky concedes that collective harms never require individual restraint",
        "Sinnott-Armstrong proves gasoline cars emit oxygen rather than carbon dioxide",
        "Hiller argues only billionaires have moral duties regarding driving",
        "Sinnott-Armstrong argues one individual joyride causes no perceptible marginal climate harm, so individual moral duty fails; replies invoke expected threshold-crossing harm (Hiller) or non-redundant causal contribution to collective harm (Nefsky)"
      ],
      "correctIndex": 3,
      "correctExplanation": "In \"It’s Not My Fault: Global Warming and Individual Moral Obligations\" (2005), Sinnott-Armstrong contends a single joyride makes zero difference to climate victims, pointing toward collective political action; Hiller counters that tiny expected threshold risks yield sizable expected harm, while Nefsky argues individual acts matter as non-superfluous parts of ongoing collective harms.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Inversion of Nefsky",
          "whyTempting": "Misreads her critique of simple difference-making.",
          "refutation": "Nefsky *defends* individual moral reasons in collective-harm cases rather than absolving individuals."
        },
        "1": {
          "trapName": "Physical Chemistry Absurdity",
          "whyTempting": "Fabricates an empirical premise.",
          "refutation": "Sinnott-Armstrong fully accepts CO2 physics; his puzzle is *marginal moral causation*."
        },
        "2": {
          "trapName": "Class-Exemption Misreading",
          "whyTempting": "Conflates luxury-emissions arguments with threshold-causation arguments.",
          "refutation": "Hiller’s expected-value calculation applies to *every* individual’s marginal emissions."
        }
      }
    },
    {
      "id": "em-q48",
      "number": 48,
      "tier": "Expert",
      "topic": "Epistemic Bubbles & Algorithmic Personalization",
      "sourceAnchor": "C. Thi Nguyen (2020); Eli Pariser (2011); Thi Nguyen & Williams (2020) on Moral Outrage Porn",
      "stem": "Why can social-media recommendation algorithms simultaneously create epistemic bubbles *and* foster echo chambers through \"outrage porn\" and adversarial framing?",
      "options": [
        "Engagement optimization both omits nuanced cross-cutting explanations (bubbles) and amplifies caricatured outgroup hostility that deepens insider trust-discrediting narratives (echo chambers)",
        "Algorithms are programmed to output exclusively blank white screens whenever political topics appear",
        "Recommendation engines obey Rawls’s Difference Principle automatically",
        "Personalization guarantees users read peer-reviewed philosophy journals daily"
      ],
      "correctIndex": 0,
      "correctExplanation": "When engagement models reward high-arousal clicks, they simultaneously isolate users from charitable counter-arguments while feeding distorted, infuriating clips of the outgroup—turning passive filtering into active testimonial distrust.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Censorship-Blankout Myth",
          "whyTempting": "Assumes filtering means hiding everything political.",
          "refutation": "Engagement algorithms thrive on *amplifying* polarizing political outrage, not blanking it."
        },
        "2": {
          "trapName": "Rawlsian Algorithmic Fantasy",
          "whyTempting": "Drops a canonical political concept.",
          "refutation": "Engagement optimization maximizes watch-time/ad clicks, not the welfare of the least advantaged."
        },
        "3": {
          "trapName": "Epistemic Utopia Inversion",
          "whyTempting": "Inverts actual platform incentives.",
          "refutation": "Viral outrage clips systematically displace slow, nuanced scholarship."
        }
      }
    },
    {
      "id": "em-q49",
      "number": 49,
      "tier": "Expert",
      "topic": "Maxipok & Differential Tech Development",
      "sourceAnchor": "Nick Bostrom, \"Existential Risks\" (2002) & \"The Vulnerable World Hypothesis\" (2019)",
      "stem": "What strategic principle does Bostrom’s \"differential technological development\" prescribe for managing existential risks?",
      "options": [
        "Restricting all funding exclusively to 19th-century steam engineering",
        "Freezing all scientific research permanently across every discipline",
        "Developing the most destructive possible technologies first so humanity adapts quickly",
        "Retarding the development of dangerous offensive/destabilizing technologies while accelerating defensive, safety, and governance technologies relative to them"
      ],
      "correctIndex": 3,
      "correctExplanation": "Unlike crude anti-technology moratoria, differential technological development seeks to alter the *sequence* and relative pace of innovation—accelerating alignment, biosecurity defense, and institutional verification ahead of hazardous capability breakthroughs.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Archaic Tech Parody",
          "whyTempting": "Exaggerates precaution.",
          "refutation": "Differential development targets modern frontier safety (AI alignment, metagenomic screening), not steam engines."
        },
        "1": {
          "trapName": "Total-Freeze Caricature",
          "whyTempting": "Confuses differential pacing with blanket Luddism.",
          "refutation": "Bostrom stresses *accelerating* protective and beneficial technologies while slowing hazardous ones."
        },
        "2": {
          "trapName": "Accelerationist Inversion",
          "whyTempting": "Mirrors naive \"move fast and break things\" tech ideology.",
          "refutation": "For irreversible existential hazards (\"black balls\" in Bostrom’s Vulnerable World Hypothesis), trial-and-error adaptation is fatal."
        }
      }
    },
    {
      "id": "em-q50",
      "number": 50,
      "tier": "Expert",
      "topic": "Cross-Frontier Synthesis",
      "sourceAnchor": "Synthesis: Knobe (2003), Floridi (2011), Schaffer/Sider (2009–2011), Ord/Gardiner (2011–2020), Nguyen (2020)",
      "stem": "Which overarching methodological pattern unifies Experimental Philosophy, Philosophy of Information, Metametaphysics, Climate/X-Risk Ethics, and Digital Social Epistemology?",
      "options": [
        "Each field exposes how classical philosophical abstractions (intuition, representation, existence, moral duty, testimony) break down or transform when confronted with empirical cognition, hyperintensional dependence, planetary/millennial scales, and mediated trust architectures",
        "Each field proves that philosophy has collapsed into purely non-normative computer hardware engineering",
        "Each field endorses complete epistemic relativism claiming no true statements exist",
        "Each field focuses exclusively on pre-Socratic cosmology without contemporary relevance"
      ],
      "correctIndex": 0,
      "correctExplanation": "Contemporary emerging philosophy simultaneously sharpens formal precision (hyperintensional grounding, LoAs, expected-value axiologies) and confronts empirical reality (cognitive bias in X-Phi, algorithmic echo chambers, intergenerational climate and X-risk storms).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Engineering Reductionism",
          "whyTempting": "PI, AI X-risk, and digital platforms involve computing.",
          "refutation": "Normative ethics, metametaphysics, and epistemology remain irreducibly philosophical across all five domains."
        },
        "2": {
          "trapName": "Relativist Collapse",
          "whyTempting": "Misreads LoAs, quantifier variance, or intuition variation as truth-nihilism.",
          "refutation": "Floridi defends veridical semantic information, Sider defends objective structure, and Nguyen diagnoses *defective* vs. sound trust networks."
        },
        "3": {
          "trapName": "Chronological Inversion",
          "whyTempting": "Contrasts ancient with emerging topics.",
          "refutation": "Suite 23 explicitly examines 21st-century methodological and planetary frontiers."
        }
      }
    }
  ]
};

export default suite;
