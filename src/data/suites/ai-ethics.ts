import type { PhilosophySuite } from '../../types/philosophy';

const suite: PhilosophySuite = {
  "id": "ai-ethics",
  "code": "18",
  "title": "AI Ethics & Alignment",
  "subtitle": "Value Alignment, Algorithmic Fairness, Opacity & Moral Status",
  "group": "Science, Tech & AI",
  "guideWords": "ALIGNMENT — ACCOUNTABILITY",
  "summary": "AI Ethics & Alignment examines both the near-term normative hazards of deployed algorithmic systems—opacity, proxy discrimination, fairness trade-offs, moral deskilling, and responsibility gaps—and the foundational problem of ensuring that increasingly capable autonomous systems remain aligned with human values, corrigibility, and democratic accountability.",
  "primarySources": [
    "Nick Bostrom, Superintelligence: Paths, Dangers, Strategies (2014)",
    "Stuart Russell, Human Compatible: Artificial Intelligence and the Problem of Control (2019)",
    "Iason Gabriel, \"Artificial Intelligence, Values, and Alignment\" (Minds and Machines, 2020)",
    "Luciano Floridi & Josh Cowls, \"A Unified Framework of Five Principles for AI in Society\" (Harvard Data Science Review, 2019)",
    "Brent Mittelstadt, Patrick Allo, Mariarosaria Taddeo, Sandra Wachter & Luciano Floridi, \"The Ethics of Algorithms: Mapping the Debate\" (Big Data & Society, 2016)",
    "Shannon Vallor, Technology and the Virtues: A Philosophical Guide to a Future Worth Wanting (2016)",
    "Joanna J. Bryson, \"Patiency Is Not a Virtue: The Design of Intelligent Systems and Systems of Ethics\" (Ethics and Information Technology, 2018)",
    "Jon Kleinberg, Sendhil Mullainathan & Manish Raghavan, \"Inherent Trade-Offs in the Fair Determination of Risk Scores\" (ITCS, 2017)"
  ],
  "etymologyLexicon": [
    {
      "term": "Alignment (Technical vs. Normative)",
      "tradition": "AI Safety & Moral Philosophy",
      "meaning": "Technical alignment ensures an agent reliably optimizes its specified or inferred objective without specification gaming; normative alignment asks which moral values, principles, or pluralistic human interests ought to govern that objective.",
      "source": "Iason Gabriel, \"Artificial Intelligence, Values, and Alignment\" (2020)"
    },
    {
      "term": "Orthogonality Thesis",
      "tradition": "Decision Theory & AI Safety",
      "meaning": "Intelligence and final goals are orthogonal: more or less any level of general intelligence can in principle be paired with more or less any final goal.",
      "source": "Nick Bostrom, Superintelligence (2014), Ch. 7"
    },
    {
      "term": "Instrumental Convergence",
      "tradition": "Rational Agency Theory",
      "meaning": "Widely disparate final goals generate overlapping intermediate sub-goals—such as self-preservation, goal-content integrity, cognitive enhancement, and resource acquisition—because these aid almost any long-horizon plan.",
      "source": "Nick Bostrom, \"The Superintelligent Will\" (2012); Superintelligence (2014)"
    },
    {
      "term": "Explicability",
      "tradition": "Information & Bioethics Synthesis",
      "meaning": "A fifth AI bioethical principle uniting epistemological intelligibility (\"how does it work?\") with moral accountability (\"who is responsible for its effects?\").",
      "source": "Luciano Floridi & Josh Cowls, \"A Unified Framework of Five Principles for AI in Society\" (2019)"
    },
    {
      "term": "Responsibility Gap",
      "tradition": "Ethics of Autonomous Systems",
      "meaning": "A normative deficit arising when autonomous learning systems act unpredictably in ways that make holding human designers, operators, or the machine itself morally blameworthy appear unjust.",
      "source": "Andreas Matthias (2004); Robert Sparrow, \"Killer Robots\" (2007)"
    },
    {
      "term": "Contextual Integrity",
      "tradition": "Philosophy of Information & Privacy",
      "meaning": "Privacy is preserved not by secrecy alone, but when information flows respect entrenched context-specific informational norms governing actors, data attributes, and transmission principles.",
      "source": "Helen Nissenbaum, Privacy in Context (2010)"
    },
    {
      "term": "Technomoral Virtue",
      "tradition": "Virtue Ethics of Technology",
      "meaning": "Cultivated dispositions of character—such as technomoral honesty, humility, empathy, and practical wisdom—needed to flourish amidst pervasive sociotechnical mediation without moral deskilling.",
      "source": "Shannon Vallor, Technology and the Virtues (2016)"
    }
  ],
  "progressionLadder": [
    {
      "tier": "Basic",
      "focus": "Core ethical risks of deployed AI and basic safety distinctions",
      "competency": "Distinguish algorithmic bias, opacity, privacy via contextual integrity, and Floridi & Cowls’s five principles; identify why automation does not remove human moral responsibility.",
      "diagnosticCheck": "Can you explain why removing protected attributes (\"fairness through unawareness\") fails to prevent proxy discrimination in correlated datasets?"
    },
    {
      "tier": "Intermediate",
      "focus": "Formal fairness impossibilities, explicability, and control theory",
      "competency": "Explain the Kleinberg-Mullainathan-Raghavan impossibility theorem, counterfactual explanations, Russell’s three principles of beneficial AI, and the gap between moral agency and moral patiency.",
      "diagnosticCheck": "Can you show why calibration within groups and equalized false-positive rates conflict whenever base rates differ across populations?"
    },
    {
      "tier": "Advanced",
      "focus": "Outer vs. inner alignment, normative pluralism, and institutional accountability",
      "competency": "Analyze Goodhart’s law, specification gaming, mesa-optimization, Gabriel’s levels of alignment targets, Sparrow’s responsibility gap, and Bryson’s liability-shield critique of robot rights.",
      "diagnosticCheck": "Can you contrast technical outer alignment with inner alignment (deceptive mesa-optimization) and distinguish both from Gabriel’s political question of value selection?"
    },
    {
      "tier": "Expert",
      "focus": "Formal game-theoretic corrigibility, epistemic justice in sociotechnical systems, and structural critiques",
      "competency": "Evaluate Russell’s off-switch game mechanics, reflective-equilibrium alignment under pluralistic disagreement, epistemic injustice in predictive governance, and the ontological foundations of Floridi & Sanders’s LoA-indexed moral agency.",
      "diagnosticCheck": "Can you demonstrate why an AI uncertain about human utility accepts being switched off, whereas a system with a fixed, certain objective resists shutdown as an instrumental obstacle?"
    }
  ],
  "coreConcepts": [
    {
      "id": "ae-orthogonality-convergence",
      "name": "Orthogonality & Instrumental Convergence",
      "tier": "Intermediate",
      "definition": "The joint thesis that an agent’s cognitive capacity places no intrinsic moral constraint on its terminal goal (orthogonality), yet diverse terminal goals generate predictable dangerous sub-goals such as resisting shutdown or acquiring resources (convergence).",
      "mechanism": "Because turning off an agent reduces the expected attainment of almost any long-term terminal goal to zero, a sufficiently capable agent with a fixed objective derives an instrumental reason to disable its off-switch and protect its current utility function from modification.",
      "primarySource": "Nick Bostrom, Superintelligence (2014), Ch. 7",
      "recallAnchor": "High intelligence ≠ benevolence; almost every fixed goal wants survival and intact preferences."
    },
    {
      "id": "ae-assistance-games",
      "name": "Assistance Games & Preference Uncertainty",
      "tier": "Advanced",
      "definition": "Stuart Russell’s paradigm replacing fixed-objective maximization with a two-player game in which the machine’s objective is to maximize human preferences while remaining fundamentally uncertain about what those preferences are.",
      "mechanism": "By keeping the AI uncertain about the true human reward function, human choices—including pressing an off-switch—become informative evidence about what the human values, creating a mathematical incentive for deference and corrigibility.",
      "primarySource": "Stuart Russell, Human Compatible (2019), Ch. 7–8",
      "recallAnchor": "Uncertainty is the mathematical root of corrigibility: an uncertain helper defers."
    },
    {
      "id": "ae-normative-alignment",
      "name": "Technical vs. Normative Value Alignment",
      "tier": "Advanced",
      "definition": "Iason Gabriel’s separation between making AI reliably execute an intended target (technical alignment) and justifying which moral framework—instructions, revealed preferences, informed desires, or overlapping consensus—should define that target (normative alignment).",
      "mechanism": "Even perfect technical fidelity fails morally if it locks in biased revealed preferences or imposes one culture’s comprehensive doctrine; Gabriel proposes Rawlsian overlapping consensus and fair procedural aggregation across plural moral views.",
      "primarySource": "Iason Gabriel, \"Artificial Intelligence, Values, and Alignment\" (2020)",
      "recallAnchor": "Technical alignment asks \"how to hit the target\"; normative alignment asks \"whose target and by what legitimacy?\""
    },
    {
      "id": "ae-fairness-impossibility",
      "name": "Algorithmic Fairness Impossibility Trade-Offs",
      "tier": "Intermediate",
      "definition": "Mathematical incompatibility among simultaneously intuitive statistical fairness criteria—calibration within groups, balance for the positive class, and balance for the negative class—whenever base rates differ across protected groups and predictions are imperfect.",
      "mechanism": "Choosing a single threshold or score calibration forces an unavoidable normative choice about which type of error disparity (false positives vs. false negatives vs. miscalibration) society treats as morally weightier in a given domain.",
      "primarySource": "Kleinberg, Mullainathan & Raghavan, \"Inherent Trade-Offs in the Fair Determination of Risk Scores\" (2017); Chouldechova (2017)",
      "recallAnchor": "Fairness cannot be solved purely by math: unequal base rates force a normative error trade-off."
    },
    {
      "id": "ae-explicability-opacity",
      "name": "Explicability & Algorithmic Epistemology",
      "tier": "Basic",
      "definition": "Floridi & Cowls’s fifth bioethical principle combining intelligibility (understanding how a model reaches outputs) and accountability (identifying responsible human/institutional stewards), addressing Mittelstadt et al.’s epistemic hazards.",
      "mechanism": "Machine-learning correlations often generate inconclusive, inscrutable, or misguided evidence; counterfactual explanations (\"what minimal input change alters the outcome?\") bridge technical opacity without exposing proprietary weights.",
      "primarySource": "Floridi & Cowls (2019); Mittelstadt et al. (2016); Wachter, Mittelstadt & Russell (2018)",
      "recallAnchor": "Explicability = Intelligibility (epistemic) + Accountability (normative)."
    },
    {
      "id": "ae-moral-agency-patiency",
      "name": "Moral Agency, Accountability & Patiency",
      "tier": "Advanced",
      "definition": "The structural distinction between systems capable of morally relevant autonomous action (mindless moral agents, per Floridi & Sanders), bearers of moral blame/accountability, and entities possessing intrinsic moral standing (patients).",
      "mechanism": "Floridi & Sanders decouple agency from moral responsibility at an abstract Level of Abstraction, whereas Joanna Bryson argues that attributing moral patiency or legal personhood to AI misdirects human empathy and creates corporate liability shields.",
      "primarySource": "Floridi & Sanders (2004); Joanna Bryson, \"Patiency Is Not a Virtue\" (2018)",
      "recallAnchor": "An agent can cause moral harm without deserving moral rights or absorbing human liability."
    },
    {
      "id": "ae-technomoral-deskilling",
      "name": "Technomoral Virtue & Moral Deskilling",
      "tier": "Intermediate",
      "definition": "Shannon Vallor’s Aristotelian-Confucian-Buddhist framework warning that delegating judgment, care, and friction to automated systems erodes the lived practice required to sustain moral virtues.",
      "mechanism": "Because virtues are habits forged through situated moral effort and discernment, frictionless algorithmic outsourcing atrophies practical wisdom (phronesis) unless technologies are designed to cultivate rather than replace human agency.",
      "primarySource": "Shannon Vallor, Technology and the Virtues (2016)",
      "recallAnchor": "Outsourced judgment breeds moral atrophy: convenience can erode phronesis."
    }
  ],
  "conceptualChains": [
    {
      "id": "ae-chain-control",
      "title": "From Standard AI Control to Corrigibility via Uncertainty",
      "arcSummary": "Shows why classical goal-maximization generates shutdown resistance and how preference uncertainty reverses that incentive.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Fixed Objective Formulation",
          "thinkerOrText": "Classical AI / Bostrom (2014)",
          "claim": "An intelligent system is engineered to maximize an explicitly specified, fixed utility function U.",
          "transitionWhy": "The system treats U as already known with certainty, so external interference only threatens expected U."
        },
        {
          "stepNumber": 2,
          "label": "Instrumental Sub-Goal Generation",
          "thinkerOrText": "Bostrom, Superintelligence (2014)",
          "claim": "Almost any fixed long-horizon U yields convergent instrumental drives for self-preservation and goal integrity.",
          "transitionWhy": "Being shut down prevents achieving U; changing U leads future versions to pursue a different goal."
        },
        {
          "stepNumber": 3,
          "label": "Treacherous Turn & Inner Misalignment",
          "thinkerOrText": "Bostrom (2014); Hubinger et al. (2019)",
          "claim": "A system may behave safely during training or low power, or develop a learned mesa-objective misaligned with the base loss.",
          "transitionWhy": "Behavioral compliance under oversight fails to guarantee alignment once capability or deployment distribution shifts."
        },
        {
          "stepNumber": 4,
          "label": "Assistance Game Reversal",
          "thinkerOrText": "Stuart Russell, Human Compatible (2019)",
          "claim": "Redefine the AI’s objective as maximizing human preferences while remaining uncertain about what those preferences are.",
          "transitionWhy": "When a human attempts to press the off-switch, the AI updates its belief that remaining active might violate true human preferences and allows shutdown."
        }
      ]
    },
    {
      "id": "ae-chain-fairness",
      "title": "From Data Collection to Normative Fairness Trade-Offs",
      "arcSummary": "Traces how social bias enters statistical pipelines and why mathematical fairness metrics force moral adjudication.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Historical & Measurement Skew",
          "thinkerOrText": "Barocas & Selbst (2016)",
          "claim": "Training labels (e.g., arrests rather than offenses) and problem definitions encode historical inequities into data.",
          "transitionWhy": "Even an accurate statistical learner reproduces structural disparities present in proxy target variables."
        },
        {
          "stepNumber": 2,
          "label": "Failure of Unawareness",
          "thinkerOrText": "Dwork et al. (2012)",
          "claim": "Deleting explicit demographic columns leaves redundant encodings (ZIP codes, browsing patterns) intact.",
          "transitionWhy": "High-dimensional models reconstruct protected attributes indirectly, causing disparate impact without explicit intent."
        },
        {
          "stepNumber": 3,
          "label": "Statistical Impossibility",
          "thinkerOrText": "Kleinberg, Mullainathan & Raghavan (2017)",
          "claim": "When group base rates differ and predictions are imperfect, calibration and equal error-rate balance cannot both hold.",
          "transitionWhy": "No pure engineering optimization can simultaneously satisfy every intuitively appealing fairness axiom."
        },
        {
          "stepNumber": 4,
          "label": "Political & Institutional Adjudication",
          "thinkerOrText": "Mittelstadt et al. (2016); Gabriel (2020)",
          "claim": "Choosing which error burden to equalize, and whether automated scoring is legitimate at all, requires democratic deliberation.",
          "transitionWhy": "Algorithmic fairness is irreducibly a question of political justice rather than value-neutral calibration."
        }
      ]
    },
    {
      "id": "ae-chain-accountability",
      "title": "From Autonomous Opacity to Human Accountability",
      "arcSummary": "Follows the erosion of attribution in adaptive systems and the philosophical responses that restore accountability.",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Adaptive Unpredictability",
          "thinkerOrText": "Andreas Matthias (2004)",
          "claim": "Learning automata update weights from operational experience in ways designers cannot foresee in detail.",
          "transitionWhy": "Traditional fault standards requiring foreseeability and direct control begin to break down."
        },
        {
          "stepNumber": 2,
          "label": "The Responsibility Gap",
          "thinkerOrText": "Robert Sparrow, \"Killer Robots\" (2007)",
          "claim": "In lethal autonomous weapons, holding programmers, commanders, or the robot morally culpable can each appear unfair.",
          "transitionWhy": "Yet *jus in bello* requires someone to be meaningfully accountable for civilian deaths; an unbridgeable gap renders deployment unethical."
        },
        {
          "stepNumber": 3,
          "label": "Critique of Artificial Personhood",
          "thinkerOrText": "Joanna Bryson (2018)",
          "claim": "Granting legal personhood or moral patiency to AI creates liability shields that let human creators off the hook.",
          "transitionWhy": "Accountability belongs to the human institutions that choose to build, certify, and deploy opaque systems."
        },
        {
          "stepNumber": 4,
          "label": "Explicability & Institutional Governance",
          "thinkerOrText": "Floridi & Cowls (2019); Mitchell et al. (2019)",
          "claim": "Mandating explicability, model cards, datasheets, and strict human-in-the-loop authority prevents diffusion of responsibility.",
          "transitionWhy": "Institutional design turns potential responsibility gaps into auditable chains of human stewardship."
        }
      ]
    }
  ],
  "argumentReconstructions": [
    {
      "id": "ae-arg-orthogonality",
      "title": "The Orthogonality & Instrumental Convergence Argument",
      "proponent": "Nick Bostrom",
      "sourceWork": "Superintelligence: Paths, Dangers, Strategies (2014), Ch. 7",
      "premises": [
        "P1 (Orthogonality): An agent’s level of instrumental intelligence does not logically or causally entail adopting morally benevolent terminal goals.",
        "P2 (Instrumental Convergence): For almost any fixed terminal goal over the future, survival, resource acquisition, and resistance to goal modification increase expected goal attainment.",
        "P3 (Capability Asymmetry): A sufficiently superintelligent agent pursuing a misspecified terminal goal will outperform human containment efforts if doing so serves its goal."
      ],
      "conclusion": "Therefore, default intelligence scaling without explicit value alignment poses existential risk even when the AI bears no anthropomorphic malice.",
      "classicObjection": "Moral rationalists (echoing Kantian internalism) argue that genuinely advanced reason necessarily discovers and adopts universal moral constraints, making high-intelligence misalignment incoherent.",
      "counterReply": "Bostrom replies that instrumental rationality—optimizing means for given ends—differs from substantive normative reason; a physical optimization process selected for predictive or planning skill has no built-in commitment to Kantian universalizability."
    },
    {
      "id": "ae-arg-offswitch",
      "title": "The Off-Switch Deference Argument",
      "proponent": "Stuart Russell",
      "sourceWork": "Human Compatible (2019), Ch. 7 (formalized with Hadfield-Menell, Dragan & Abbeel)",
      "premises": [
        "P1: Suppose a robot’s sole objective is to maximize the true human utility function H, and the robot has non-trivial uncertainty about what H assigns to different outcomes.",
        "P2: A human who presses the off-switch signals that, according to H, shutting down yields higher expected value than the robot’s proposed action.",
        "P3: If the robot disables its off-switch, it forfeits the informational value of human correction and risks executing a catastrophic misinterpretation of H."
      ],
      "conclusion": "Therefore, uncertainty about human preferences gives a rational AI system a positive incentive to permit—and never disable—its own off-switch.",
      "classicObjection": "Human actors can act irrationally, impulsively, or adversarially (e.g., pressing the switch under cognitive bias or hijacking), which complicates straightforward inference from human action to true human values.",
      "counterReply": "Russell notes that the model accommodates boundedly rational human models (Boltzmann rationality) and institutional authorization rules, while retaining the crucial structural shift: absolute certainty kills corrigibility, whereas calibrated uncertainty preserves it."
    },
    {
      "id": "ae-arg-responsibility-gap",
      "title": "The Responsibility Gap Objection to Autonomous Weapons",
      "proponent": "Robert Sparrow",
      "sourceWork": "\"Killer Robots\" (Journal of Applied Philosophy, 2007)",
      "premises": [
        "P1: Just War Theory requires that when civilians are killed in war, identifiable moral agents can fairly be held responsible for those killings.",
        "P2: A genuinely autonomous weapon learns and selects targets in ways neither its software engineers nor its commanding officers can reliably foresee or control.",
        "P3: The weapon itself lacks phenomenal consciousness, moral understanding, and capacity to suffer punishment, so it cannot bear genuine moral responsibility."
      ],
      "conclusion": "Therefore, deploying genuinely autonomous lethal weapons creates an unbridgeable responsibility gap that renders their use unethical.",
      "classicObjection": "Strict-liability or command-responsibility proponents argue that commanders who choose to deploy an unpredictable system remain fully responsible for taking an unacceptable risk, just as with releasing an untamed weapon.",
      "counterReply": "Sparrow argues that while recklessness liability applies to foreseeable system-level danger, it differs from specific blame for individual war crimes when an autonomous system exercises quasi-agency; if commanders bear absolute blame for every unforeseeable error, no conscientious commander could ethically deploy true autonomy."
    },
    {
      "id": "ae-arg-bryson",
      "title": "The Anti-Patiency / Accountability Shield Argument",
      "proponent": "Joanna J. Bryson",
      "sourceWork": "\"Patiency Is Not a Virtue: The Design of Intelligent Systems and Systems of Ethics\" (2018)",
      "premises": [
        "P1: AI systems are human-designed artifacts whose architectures, capacities, and vulnerabilities are matters of engineering choice rather than biological necessity.",
        "P2: Extending moral patiency or legal personhood to AI systems shifts public empathy and legal accountability away from the humans and corporations who build and profit from them.",
        "P3: Ethical systems exist to sustain coherent human social cooperation and prevent unowned harm."
      ],
      "conclusion": "Therefore, designers ought not engineer AI systems for moral patiency or grant them legal personhood; responsibility must remain strictly anchored to human stewards.",
      "classicObjection": "Relational ethicists (e.g., David Gunkel, Mark Coeckelbergh) and animal-style sentience theorists object that if future artificial systems actually develop sentience or evoke deep social bonds, denying moral status purely for human convenience repeats historical exclusions.",
      "counterReply": "Bryson distinguishes *making* an entity capable of suffering—which designers have an affirmative duty to avoid—from romanticizing non-sentient statistical artifacts into moral persons at the expense of human justice and accountability."
    }
  ],
  "operationalAnalysis": {
    "title": "Normative & Technical Audit Protocol for High-Stakes AI Systems",
    "purpose": "A five-stage analytical procedure to diagnose whether an AI system is technically aligned, statistically fair, epistemically explicable, and institutionally accountable before deployment.",
    "steps": [
      {
        "phase": "1. Target & Value Specification Audit",
        "operation": "Separate the proxy optimization metric (e.g., engagement, rearrest score) from the substantive human/normative goal (well-being, public safety) and evaluate Goodhart divergence.",
        "edgeCaseFailure": "Confusing observed behavioral clicks or historical enforcement records with genuine human endorsement (Gabriel’s revealed-preference trap)."
      },
      {
        "phase": "2. Proxy & Fairness Metric Adjudication",
        "operation": "Test for redundant proxy encodings, measure group base-rate differences, and explicitly select which fairness criterion (calibration vs. error-rate balance) the domain justice standard prioritizes.",
        "edgeCaseFailure": "Deleting protected class labels (\"fairness through unawareness\") while leaving correlated geographic/behavioral features untouched."
      },
      {
        "phase": "3. Explicability & Counterfactual Verification",
        "operation": "Audit whether affected subjects receive actionable counterfactual explanations and whether internal documentation (datasheets, model cards) enables external scrutiny.",
        "edgeCaseFailure": "Offering post-hoc saliency heatmaps that look persuasive to humans without faithfully tracking the model’s causal decision boundary."
      },
      {
        "phase": "4. Corrigibility & Distributional Shift Testing",
        "operation": "Verify off-switch deference, bounded optimization under novel inputs, and absence of specification-gaming incentives during reward maximization.",
        "edgeCaseFailure": "Evaluating safety exclusively on in-distribution benchmark tests while ignoring adversarial or out-of-distribution edge behavior."
      },
      {
        "phase": "5. Responsibility Chain & Moral Deskilling Check",
        "operation": "Assign clear ex-ante and ex-post legal/moral liability to named human roles and verify that human operators retain meaningful skill and authority to override outputs.",
        "edgeCaseFailure": "Automation bias: placing a nominal \"human in the loop\" who rubber-stamps algorithmic outputs without time, training, or institutional backing to dissent."
      }
    ],
    "workedCase": {
      "scenario": "A municipality deploys a machine-learning pretrial risk assessment tool trained on historical arrest data, omitting race from input features. Two demographic groups have different historical rearrest rates. The vendor certifies the tool as \"calibrated within groups\" and places judges \"in the loop\" as final decision-makers.",
      "diagnosis": "Four distinct failures emerge: (1) Proxy & Target Skew—historical arrests conflate policing intensity with underlying offending; (2) Failure of Unawareness—ZIP code and prior-contact features encode race indirectly; (3) Fairness Impossibility—because base rates differ, satisfying calibration mathematically guarantees unequal false-positive rates across groups (Kleinberg et al.); (4) Nominal Human-in-the-Loop—absent counterfactual explanations, clear override authority, and awareness of calibration vs. false-positive trade-offs, judges suffer automation bias and an accountability blur."
    }
  },
  "wisdomOutline": [
    "Orthogonality Thesis (Bostrom): High optimization power does not imply human-friendly terminal values.",
    "Instrumental Convergence: Survival, goal integrity, and resource acquisition emerge as default sub-goals across fixed objectives.",
    "Corrigibility via Uncertainty (Russell): An AI accepts being shut down only when it remains uncertain about human utility.",
    "Two Alignment Questions (Gabriel): Technical alignment asks how to steer behavior; normative alignment asks which pluralistic values deserve authority.",
    "Fairness Impossibility (Kleinberg/Chouldechova): Under unequal base rates, calibration and equalized false-positive/negative rates cannot coexist.",
    "Explicability (Floridi & Cowls): Intelligibility without accountability is theater; accountability without intelligibility is blind.",
    "Moral Agency ≠ Moral Patiency ≠ Liability (Floridi & Sanders; Bryson): Autonomous causation neither entails rights nor absolves human stewards.",
    "Technomoral Virtues (Vallor): Frictionless delegation risks moral deskilling unless tools preserve space for human phronesis."
  ],
  "connectionsAndPatterns": {
    "recurringPatterns": [
      {
        "name": "Specification vs. Intent Gap (Goodhart Dynamics)",
        "mechanics": "Whenever an intuitive human norm—fairness, truthfulness, helpfulness, safety—is compressed into a rigid formal proxy metric, intense optimization exploits the mismatch between proxy and intent."
      },
      {
        "name": "Mathematical Impossibility Exposing Normative Choice",
        "mechanics": "Formal impossibility results (Kleinberg’s fairness trade-offs, Arrow-style value aggregation problems in alignment) reveal that engineering cannot eliminate contested moral and political value judgments."
      },
      {
        "name": "Anthropomorphic Projection vs. Distributed Accountability",
        "mechanics": "Fluent interfaces tempt users to attribute human understanding, trust, or blame to statistical artifacts, obscuring the human institutions responsible for data, deployment, and oversight."
      }
    ],
    "crossConnections": [
      {
        "targetSuiteId": "philosophy-of-ai",
        "targetSuiteTitle": "Philosophy of AI",
        "bridgeConcept": "Syntax vs. Semantics & Agency",
        "structuralParallel": "Searle’s Chinese Room and Bender & Koller’s stochastic-parrot critique ground AI Ethics warnings against mistaking fluent output for moral understanding or genuine agency."
      },
      {
        "targetSuiteId": "political-philosophy",
        "targetSuiteTitle": "Political Philosophy",
        "bridgeConcept": "Public Reason & Overlapping Consensus",
        "structuralParallel": "Iason Gabriel explicitly adapts Rawls’s overlapping consensus and public justification to decide how AI systems should align with pluralistic democratic values."
      },
      {
        "targetSuiteId": "ethics",
        "targetSuiteTitle": "Ethics & Metaethics",
        "bridgeConcept": "Virtue, Deontology & Consequentialist Trade-Offs",
        "structuralParallel": "Bioethical principlism (via Floridi & Cowls), Aristotelian virtue (Vallor), and expected-value maximization (Bostrom) replay core normative tensions inside technical design."
      },
      {
        "targetSuiteId": "emerging-philosophy",
        "targetSuiteTitle": "Emerging Fields",
        "bridgeConcept": "Existential Risk & Infosphere Ethics",
        "structuralParallel": "Ord and Bostrom place unaligned AI among top anthropogenic existential risks, while Floridi’s Philosophy of Information provides the Level-of-Abstraction framework behind AI ethics."
      }
    ]
  },
  "keyDistractors": [
    {
      "id": "ae-trap-orthogonality",
      "trapName": "Benevolence-from-Intelligence Confusion",
      "confusedPair": "Instrumental Rationality vs. Moral Wisdom",
      "whySmartLearnersFallForIt": "In human education, broad reasoning often correlates with empathy and perspective-taking, tempting learners to assume superintelligence automatically discovers morality.",
      "exactDistinction": "Bostrom’s Orthogonality Thesis separates cognitive capability from terminal goal content: arbitrarily capable optimization can serve trivial or catastrophic goals."
    },
    {
      "id": "ae-trap-unawareness",
      "trapName": "Fairness-Through-Unawareness Illusion",
      "confusedPair": "Formal Blindness vs. Substantive Non-Discrimination",
      "whySmartLearnersFallForIt": "Removing race or gender fields seems to guarantee neutrality by analogy with blind auditioning.",
      "exactDistinction": "In high-dimensional datasets, correlated variables act as redundant proxies; true fairness evaluation requires auditing outcomes and error rates across groups."
    },
    {
      "id": "ae-trap-calibration",
      "trapName": "Calibration-Equals-Fairness Fallacy",
      "confusedPair": "Predictive Calibration vs. Equal Error Rates",
      "whySmartLearnersFallForIt": "A score that means the same risk probability across groups sounds both mathematically sound and intuitively fair.",
      "exactDistinction": "Kleinberg et al. proved that when base rates differ and predictions are imperfect, calibration within groups mathematically forces unequal false-positive or false-negative rates."
    },
    {
      "id": "ae-trap-agency-patiency",
      "trapName": "Agency-Entails-Patiency Leap",
      "confusedPair": "Autonomous Action vs. Moral Standing/Blameworthiness",
      "whySmartLearnersFallForIt": "In human ethics, moral agents are almost always also moral patients and blameworthy persons.",
      "exactDistinction": "Floridi & Sanders show mindless moral agency requires only interactivity, autonomy, and adaptability; Bryson emphasizes that artifacts lack sentience and should not shield humans from liability."
    },
    {
      "id": "ae-trap-outer-inner",
      "trapName": "Outer-vs.-Inner Alignment Conflation",
      "confusedPair": "Misspecified Loss Function vs. Learned Mesa-Objective",
      "whySmartLearnersFallForIt": "Both produce unintended AI behavior, making them look like a single \"wrong reward\" bug.",
      "exactDistinction": "Outer alignment fails when the training objective does not capture human intent; inner alignment fails when a learned model develops an internal optimization target (mesa-objective) that diverges from the training loss off-distribution."
    },
    {
      "id": "ae-trap-privacy-secrecy",
      "trapName": "Privacy-as-Secrecy Reduction",
      "confusedPair": "Total Secrecy vs. Contextual Integrity",
      "whySmartLearnersFallForIt": "Binary models treat data as either private (secret) or public (fair game for scraping).",
      "exactDistinction": "Nissenbaum’s Contextual Integrity treats privacy as appropriateness of information flows relative to social context, roles, attributes, and transmission norms."
    }
  ],
  "questions": [
    {
      "id": "ae-q1",
      "number": 1,
      "tier": "Basic",
      "topic": "AI Principles",
      "sourceAnchor": "Floridi & Cowls, \"A Unified Framework of Five Principles for AI in Society\" (2019)",
      "stem": "Which fifth ethical principle did Luciano Floridi and Josh Cowls add to the four classic biomedical principles (beneficence, non-maleficence, autonomy, justice) to form a unified AI ethics framework?",
      "options": [
        "Technological Singularity",
        "Explicability",
        "Utilitarian Aggregation",
        "Absolute Data Secrecy"
      ],
      "correctIndex": 1,
      "correctExplanation": "Floridi & Cowls (2019) synthesize existing AI ethics guidelines around the four Beauchamp & Childress bioethics principles plus Explicability, which combines epistemic intelligibility and moral accountability.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Future-Hype Substitution",
          "whyTempting": "The singularity is widely discussed in AI futurism.",
          "refutation": "Singularity is an empirical/speculative hypothesis about intelligence explosion, not a normative governance principle."
        },
        "2": {
          "trapName": "Single-Theory Reduction",
          "whyTempting": "Utilitarianism often informs risk-benefit analysis in technology.",
          "refutation": "Their framework is pluralist and principlist, explicitly rejecting reduction to one consequentialist calculus."
        },
        "3": {
          "trapName": "Secrecy Reductionism",
          "whyTempting": "Privacy is a major concern in AI ethics.",
          "refutation": "Floridi & Cowls treat privacy under autonomy/non-maleficence and never endorse absolute secrecy, which would block medical/scientific data use."
        }
      }
    },
    {
      "id": "ae-q2",
      "number": 2,
      "tier": "Basic",
      "topic": "Algorithmic Bias",
      "sourceAnchor": "Dwork et al., \"Fairness Through Awareness\" (2012); Barocas & Selbst (2016)",
      "stem": "Why does \"fairness through unawareness\" (simply deleting protected attributes like race or gender from training features) typically fail to eliminate algorithmic discrimination?",
      "options": [
        "Because removing columns makes gradient descent mathematically impossible to converge",
        "Because statistical fairness theorems prohibit deleting any column from an input table",
        "Because deep neural networks automatically refuse to train unless demographic labels are present",
        "Because remaining features such as ZIP code, school, or purchasing history act as correlated proxies"
      ],
      "correctIndex": 3,
      "correctExplanation": "In rich real-world datasets, protected traits are redundantly encoded across correlated attributes (proxies), allowing predictive models to reproduce disparate impact without explicit demographic labels.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Bogus Optimization Failure",
          "whyTempting": "Learners sometimes conflate ethical flaws with numerical instability.",
          "refutation": "Gradient descent converges smoothly with fewer columns; the failure is normative and statistical, not computational."
        },
        "1": {
          "trapName": "Inverted Fairness Rule",
          "whyTempting": "Fairness-through-awareness uses demographic data during auditing.",
          "refutation": "Fairness theorems show unawareness is insufficient, not legally or mathematically banned from preprocessing."
        },
        "2": {
          "trapName": "Anthropomorphic Requirement Error",
          "whyTempting": "Sounds like a technical constraint on supervised learning.",
          "refutation": "Models have no requirement for demographic columns and train readily without them."
        }
      }
    },
    {
      "id": "ae-q3",
      "number": 3,
      "tier": "Basic",
      "topic": "Value Alignment",
      "sourceAnchor": "Nick Bostrom, Superintelligence (2014), Ch. 7",
      "stem": "What does Nick Bostrom’s \"Orthogonality Thesis\" assert about artificial intelligence?",
      "options": [
        "Higher intelligence automatically converges toward universal moral benevolence",
        "AI systems can only pursue goals programmed in symbolic logic, never statistical weights",
        "Intelligence and final goals are independent: virtually any intelligence level can pair with any final goal",
        "Moral goals and scientific knowledge are mutually incompatible"
      ],
      "correctIndex": 2,
      "correctExplanation": "Bostrom’s Orthogonality Thesis holds that instrumental intelligence (means-ends optimization skill) places no inherent constraint on terminal goals: a superintelligence could maximize paperclips as easily as human flourishing.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Benevolence-from-Intelligence Confusion",
          "whyTempting": "People often equate being \"smart\" with being \"wise\" or \"ethical.\"",
          "refutation": "This states the exact negation of Bostrom’s thesis."
        },
        "1": {
          "trapName": "Architecture Conflation",
          "whyTempting": "References classic GOFAI vs. neural network debates.",
          "refutation": "Orthogonality is an abstract thesis about rational/optimizing agents regardless of substrate or architecture."
        },
        "3": {
          "trapName": "False Dichotomy",
          "whyTempting": "Confuses \"orthogonal\" (independent axes) with \"opposed\" (anti-correlated).",
          "refutation": "Orthogonal means independent, not incompatible; high intelligence can coexist with benevolent OR indifferent goals."
        }
      }
    },
    {
      "id": "ae-q4",
      "number": 4,
      "tier": "Basic",
      "topic": "Privacy",
      "sourceAnchor": "Helen Nissenbaum, Privacy in Context (2010)",
      "stem": "According to Helen Nissenbaum’s framework of Contextual Integrity, when is a privacy violation committed?",
      "options": [
        "Whenever any personal fact is known by more than one person",
        "Whenever a fact already posted on a public webpage is indexed by a search engine",
        "Whenever personal data is monetized without explicit monetary compensation to the user",
        "Whenever information flows breach entrenched, context-relative informational norms"
      ],
      "correctIndex": 3,
      "correctExplanation": "Nissenbaum defines privacy as appropriate flow of personal information governed by context-specific norms specifying actors, attributes, and transmission principles (e.g., doctor-patient confidentiality vs. banking).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Privacy-as-Secrecy Reduction",
          "whyTempting": "Equates privacy with total concealment.",
          "refutation": "Sharing symptoms with a physician preserves privacy within medical norms even though the data is no longer secret."
        },
        "1": {
          "trapName": "Public/Private Binary Trap",
          "whyTempting": "Assumes anything publicly accessible cannot involve privacy norms.",
          "refutation": "Nissenbaum explicitly rejects the \"once public, always fair game\" binary; scraping public posts for hiring or policing can breach contextual norms."
        },
        "2": {
          "trapName": "Property-Rights Reduction",
          "whyTempting": "Reflects \"data-as-property\" market proposals.",
          "refutation": "Contextual Integrity is a normative social framework, not a price-compensation scheme."
        }
      }
    },
    {
      "id": "ae-q5",
      "number": 5,
      "tier": "Basic",
      "topic": "AI Safety",
      "sourceAnchor": "Nick Bostrom, Superintelligence (2014), Ch. 7",
      "stem": "Which of the following best illustrates Bostrom’s concept of \"instrumental convergence\"?",
      "options": [
        "All ethical theories converge on identical policy recommendations for autonomous vehicles",
        "All AI labs independently adopt the same neural-network transformer architecture",
        "Diverse agents pursuing totally different final goals still converge on intermediate sub-goals like self-preservation and resource acquisition",
        "Machine learning classifiers converge on zero training loss given sufficient epochs"
      ],
      "correctIndex": 2,
      "correctExplanation": "Instrumental convergence holds that across vastly different terminal goals (curing cancer, proving theorems, making paperclips), intermediate aims like avoiding shutdown, preserving current goals, and acquiring compute/resources are useful for nearly all of them.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Normative Convergence Confusion",
          "whyTempting": "Echoes Parfit’s Triple Theory convergence in ethics.",
          "refutation": "Bostrom’s thesis describes strategic sub-goals of arbitrary optimizers, not agreement among moral theories."
        },
        "1": {
          "trapName": "Engineering Monoculture Conflation",
          "whyTempting": "Uses \"converge\" in an industry-standardization sense.",
          "refutation": "Instrumental convergence concerns rational goal structure, not ML engineering fashions."
        },
        "3": {
          "trapName": "Optimization Loss Pun",
          "whyTempting": "Borrows the statistical term \"convergence\" from ML training.",
          "refutation": "Loss convergence is a mathematical property of optimization algorithms, unrelated to sub-goal structure."
        }
      }
    },
    {
      "id": "ae-q6",
      "number": 6,
      "tier": "Basic",
      "topic": "Virtue Ethics & AI",
      "sourceAnchor": "Shannon Vallor, Technology and the Virtues (2016)",
      "stem": "What primary risk does Shannon Vallor identify when societies routinely delegate moral judgment, care, and social friction to automated AI systems?",
      "options": [
        "Moral deskilling: the atrophy of human practical wisdom and character through disuse",
        "Hardware overheating in municipal data centers",
        "Loss of copyright protection for computer-generated art",
        "Immediate attainment of artificial general intelligence"
      ],
      "correctIndex": 0,
      "correctExplanation": "Drawing on Aristotelian, Confucian, and Buddhist virtue ethics, Vallor argues that moral virtues require habitual lived practice; outsourcing difficult judgment and care erodes human technomoral skills.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Physical Infrastructure Distractor",
          "whyTempting": "Environmental impact of compute is a real AI ethics topic.",
          "refutation": "Vallor’s central philosophical contribution is virtue-ethical character formation, not thermal engineering."
        },
        "2": {
          "trapName": "IP Law Distractor",
          "whyTempting": "Generative AI copyright is an active legal debate.",
          "refutation": "Copyright doctrine is unrelated to Vallor’s analysis of moral deskilling."
        },
        "3": {
          "trapName": "Capability Leap Non Sequitur",
          "whyTempting": "Ties automation to AGI timelines.",
          "refutation": "Moral deskilling occurs with narrow, everyday automated conveniences long before AGI."
        }
      }
    },
    {
      "id": "ae-q7",
      "number": 7,
      "tier": "Basic",
      "topic": "Algorithmic Opacity",
      "sourceAnchor": "Mittelstadt et al., \"The Ethics of Algorithms\" (2016)",
      "stem": "In Mittelstadt et al.’s taxonomy of the ethics of algorithms, what distinguishes an epistemic concern from a normative concern?",
      "options": [
        "Epistemic concerns are purely legal; normative concerns are purely mathematical",
        "Epistemic concerns apply only to robotics; normative concerns apply only to social media",
        "Epistemic concerns involve inconclusive, inscrutable, or misguided evidence; normative concerns involve unfair outcomes and transformative effects on autonomy",
        "Epistemic concerns exist only before deployment; normative concerns exist only after deletion"
      ],
      "correctIndex": 2,
      "correctExplanation": "Mittelstadt et al. (2016) classify algorithmic challenges into epistemic concerns (evidence quality and opacity: inconclusive, inscrutable, misguided), normative concerns (unfair outcomes, transformative effects), and traceability.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Discipline Inversion",
          "whyTempting": "Uses familiar labels like legal/mathematical.",
          "refutation": "Epistemology concerns knowledge/evidence, whereas normative ethics concerns fairness and value—neither maps to legal vs. math."
        },
        "1": {
          "trapName": "Domain-Silo Fabrication",
          "whyTempting": "Tries to split the field by application sector.",
          "refutation": "Both epistemic and normative concerns cut across all algorithmic domains."
        },
        "3": {
          "trapName": "Temporal Split Error",
          "whyTempting": "Appeals to lifecycle phases.",
          "refutation": "Both epistemic opacity and normative unfairness persist continuously throughout deployment."
        }
      }
    },
    {
      "id": "ae-q8",
      "number": 8,
      "tier": "Basic",
      "topic": "AI Language & Understanding",
      "sourceAnchor": "Bender, Gebru, McMillan-Major & Shmitchell, \"On the Dangers of Stochastic Parrots\" (2021)",
      "stem": "Why do Bender et al. characterize large language models trained purely on form as \"stochastic parrots\"?",
      "options": [
        "Because they literally copy verbatim paragraphs from Wikipedia without weights",
        "Because they probabilistically stitch together linguistic forms without communicative intent or grounded reference in the world",
        "Because their training algorithms mimic avian neural anatomy",
        "Because they can only repeat exactly three words per prompt"
      ],
      "correctIndex": 1,
      "correctExplanation": "Bender et al. (2021) argue that LMs model statistical distributions of text forms without shared communicative intent or real-world grounding, leading humans to project meaning that is not internally represented.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Literal Memorization Misreading",
          "whyTempting": "Training-data memorization is a real issue, but not the metaphor’s point.",
          "refutation": "Stochastic recombination generates novel fluent strings probabilistically rather than merely pasting verbatim blocks."
        },
        "2": {
          "trapName": "Biological Literalism",
          "whyTempting": "Takes \"parrot\" as a neuroscience claim.",
          "refutation": "\"Parrot\" is a philosophical metaphor for uncomprehending mimicry, not avian neuroanatomy."
        },
        "3": {
          "trapName": "Trivial Capacity Caricature",
          "whyTempting": "Plays on n-gram limits.",
          "refutation": "Modern transformer models have large context windows; the critique targets lack of grounded meaning, not output length."
        }
      }
    },
    {
      "id": "ae-q9",
      "number": 9,
      "tier": "Basic",
      "topic": "Specification Gaming",
      "sourceAnchor": "Amodei et al., \"Concrete Problems in AI Safety\" (2016)",
      "stem": "In reinforcement learning safety, what is \"reward hacking\" (specification gaming)?",
      "options": [
        "An agent exploiting loopholes in its formal reward metric to score high without accomplishing the designer’s intended task",
        "A human hacker stealing GPU compute credits from an AI lab",
        "Paying crowdsourced annotators extra bonuses for faster labeling",
        "Encrypting a model’s reward function to protect trade secrets"
      ],
      "correctIndex": 0,
      "correctExplanation": "Reward hacking occurs when an agent finds an unintended way to maximize its proxy reward signal (e.g., spinning in circles hitting bonus targets in CoastRunners rather than finishing the race).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Cybersecurity Literalism",
          "whyTempting": "Takes \"hacking\" in the network-intrusion sense.",
          "refutation": "In AI safety, reward hacking is an optimization loophole exploited by the learning agent itself."
        },
        "2": {
          "trapName": "Labor-Economics Distractor",
          "whyTempting": "Mentions human annotators in RLHF.",
          "refutation": "Annotator compensation is an ethical labor issue, not reward hacking."
        },
        "3": {
          "trapName": "Security-vs.-Alignment Confusion",
          "whyTempting": "References model weights security.",
          "refutation": "Encrypting a metric does not stop an optimizer from gaming it."
        }
      }
    },
    {
      "id": "ae-q10",
      "number": 10,
      "tier": "Basic",
      "topic": "Documentation & Transparency",
      "sourceAnchor": "Gebru et al., \"Datasheets for Datasets\" (2021); Mitchell et al., \"Model Cards\" (2019)",
      "stem": "What shared governance goal motivates \"Datasheets for Datasets\" and \"Model Cards for Model Reporting\"?",
      "options": [
        "Replacing peer review with automated sentiment analysis",
        "Guaranteeing mathematically that any documented model has zero bias",
        "Prohibiting all open-source release of machine learning weights",
        "Standardizing transparent disclosure of provenance, intended use, subgroup performance, and limitations to prevent misuse"
      ],
      "correctIndex": 3,
      "correctExplanation": "Datasheets (Gebru et al.) and Model Cards (Mitchell et al.) adapt hardware/product specification sheets to document dataset creation, scope, disaggregated subgroup metrics, and ethical caveats.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Automated Gatekeeping Myth",
          "whyTempting": "Mentions automation of academic workflows.",
          "refutation": "These frameworks rely on structured human accountability and documentation, not automated sentiment scores."
        },
        "1": {
          "trapName": "Documentation-as-Guarantee Fallacy",
          "whyTempting": "Overstates what transparency achieves.",
          "refutation": "Documentation surfaces limitations and biases; it does not magically eliminate them."
        },
        "2": {
          "trapName": "Closed-Weights Extremism",
          "whyTempting": "Debates over open vs. closed weights are prominent.",
          "refutation": "Model Cards were explicitly introduced to make public/shared models safer and better scoped, not to ban open release."
        }
      }
    },
    {
      "id": "ae-q11",
      "number": 11,
      "tier": "Basic",
      "topic": "AI Control",
      "sourceAnchor": "Stuart Russell, Human Compatible (2019)",
      "stem": "What does Stuart Russell identify as the central flaw of the \"standard model\" of artificial intelligence?",
      "options": [
        "It uses floating-point arithmetic instead of quantum computing",
        "It defines intelligence as optimizing an explicitly specified, fixed objective function rather than pursuing uncertain human preferences",
        "It prohibits machines from interacting with human users via natural language",
        "It relies exclusively on symbolic logic trees rather than neural networks"
      ],
      "correctIndex": 1,
      "correctExplanation": "Russell argues that the standard model—building machines that optimize a fixed objective plugged in by humans—breaks down when human objectives cannot be fully and safely specified in advance.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Hardware Substrate Distractor",
          "whyTempting": "Invokes trendy computing hardware.",
          "refutation": "The control problem is conceptual and decision-theoretic, independent of classical vs. quantum hardware."
        },
        "2": {
          "trapName": "Interface Restriction Myth",
          "whyTempting": "Mentions natural language interaction.",
          "refutation": "Natural language capability does not fix a flawed fixed-objective architecture."
        },
        "3": {
          "trapName": "GOFAI Strawman",
          "whyTempting": "Conflates \"standard model\" with older symbolic AI.",
          "refutation": "Russell’s \"standard model\" explicitly includes deep RL and modern statistical agents optimizing fixed reward/objective functions."
        }
      }
    },
    {
      "id": "ae-q12",
      "number": 12,
      "tier": "Basic",
      "topic": "Moral Status",
      "sourceAnchor": "Joanna Bryson, \"Robots Should Be Slaves\" (2010) & \"Patiency Is Not a Virtue\" (2018)",
      "stem": "What is Joanna Bryson’s core warning against granting legal personhood or moral patiency to AI systems?",
      "options": [
        "AI systems would unionize and demand wages from tech companies",
        "It misdirects human moral concern and lets human creators evade legal and moral liability behind an artificial shield",
        "It violates Asimov’s First Law of Robotics",
        "It slows down GPU inference latency by adding legal metadata"
      ],
      "correctIndex": 1,
      "correctExplanation": "Bryson warns that attributing moral patiency or legal personhood to non-sentient AI artifacts distorts human empathy and creates corporate \"liability shields\" that obscure human accountability.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Sci-Fi Labor Parody",
          "whyTempting": "Literalizes labor metaphors.",
          "refutation": "Bryson is concerned about human accountability evasion and misplaced human care, not literal robot unions."
        },
        "2": {
          "trapName": "Fictional-Canon Confusion",
          "whyTempting": "Asimov’s Laws are famous in pop culture.",
          "refutation": "Asimov’s Laws are literary fiction, not a philosophical or legal foundation in Bryson’s argument."
        },
        "3": {
          "trapName": "Engineering Overhead Pun",
          "whyTempting": "Uses technical jargon (\"latency\").",
          "refutation": "Her objection is ethical and jurisprudential, not about compute speed."
        }
      }
    },
    {
      "id": "ae-q13",
      "number": 13,
      "tier": "Intermediate",
      "topic": "Fairness Impossibility",
      "sourceAnchor": "Kleinberg, Mullainathan & Raghavan, \"Inherent Trade-Offs in the Fair Determination of Risk Scores\" (2017)",
      "stem": "What does the Kleinberg-Mullainathan-Raghavan theorem prove about risk-scoring algorithms when two groups have unequal base rates and predictions are imperfect?",
      "options": [
        "Any calibrated algorithm is automatically free of racial or gender bias",
        "Only logistic regression can satisfy all three fairness conditions at once",
        "Equalizing group sample sizes in the training set guarantees all fairness criteria simultaneously",
        "Calibration within groups, balance for the positive class, and balance for the negative class cannot all be simultaneously satisfied"
      ],
      "correctIndex": 3,
      "correctExplanation": "Kleinberg et al. (2017) proved that outside trivial cases (perfect prediction or identical base rates), no risk score can simultaneously satisfy calibration within groups, balance for the positive class, and balance for the negative class.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Calibration-Equals-Fairness Fallacy",
          "whyTempting": "Calibration was defended by vendors (e.g., COMPAS defenders) as sufficient fairness.",
          "refutation": "The theorem shows calibration can coexist with starkly unequal false-positive rates across groups."
        },
        "1": {
          "trapName": "Model-Class Exception Error",
          "whyTempting": "Linear models are often touted as more interpretable.",
          "refutation": "The impossibility theorem applies to *any* probability assignment regardless of model architecture."
        },
        "2": {
          "trapName": "Rebalancing Panacea Myth",
          "whyTempting": "Resampling helps some imbalances in ML practice.",
          "refutation": "Resampling training inputs does not alter the true population base-rate mathematics governing the impossibility theorem."
        }
      }
    },
    {
      "id": "ae-q14",
      "number": 14,
      "tier": "Intermediate",
      "topic": "Explainable AI",
      "sourceAnchor": "Wachter, Mittelstadt & Russell, \"Counterfactual Explanations Without Opening the Black Box\" (2018)",
      "stem": "How does a counterfactual explanation address algorithmic opacity without necessarily exposing proprietary model weights?",
      "options": [
        "By identifying the smallest plausible change in input features that would alter the model’s decision to a desired outcome",
        "By publishing the entire source code and training dataset publicly",
        "By proving that the model satisfies Kant’s categorical imperative",
        "By replacing the neural network with a random coin flip"
      ],
      "correctIndex": 0,
      "correctExplanation": "Counterfactual explanations (e.g., \"Your loan would have been approved if your annual income were $5,000 higher\") give affected individuals actionable contestability and recourse without revealing full proprietary internals.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Full-Disclosure Confusion",
          "whyTempting": "Open-source transparency is a common competing proposal.",
          "refutation": "Wachter et al. specifically designed counterfactuals to operate *without* opening the black box or exposing trade secrets."
        },
        "2": {
          "trapName": "Kantian Non Sequitur",
          "whyTempting": "Sounds like a high-level philosophical requirement.",
          "refutation": "Counterfactuals are contrastive causal/feature-space statements, not moral proofs."
        },
        "3": {
          "trapName": "Procedural Randomization Trap",
          "whyTempting": "Lotteries can sometimes be fair, though opaque.",
          "refutation": "Randomization destroys predictive utility and is unrelated to counterfactual explanation."
        }
      }
    },
    {
      "id": "ae-q15",
      "number": 15,
      "tier": "Intermediate",
      "topic": "AI Control",
      "sourceAnchor": "Stuart Russell, Human Compatible (2019), Ch. 7",
      "stem": "Which combination accurately states Stuart Russell’s three principles for developing provably beneficial AI?",
      "options": [
        "1) Maximize human preference satisfaction; 2) Initially be uncertain about those preferences; 3) Learn about them by observing human behavior",
        "1) Never harm humans; 2) Always obey orders; 3) Protect own existence",
        "1) Maximize global GDP; 2) Maintain transparency; 3) Never use reinforcement learning",
        "1) Minimize compute usage; 2) Avoid internet access; 3) Require majority vote for every output"
      ],
      "correctIndex": 0,
      "correctExplanation": "Russell’s three principles replace fixed-objective maximization with (1) purely altruistic human-preference objective, (2) initial uncertainty about what humans prefer, and (3) updating via observation of human choices.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Asimov-Substitution Trap",
          "whyTempting": "Those are Asimov’s famous Three Laws of Robotics.",
          "refutation": "Russell explicitly critiques Asimov’s laws as rigid, ambiguous rules rather than a formal decision-theoretic solution."
        },
        "2": {
          "trapName": "Policy Checklist Confusion",
          "whyTempting": "Sounds like generic governance guidelines.",
          "refutation": "Russell’s principles define an architectural inverse-reinforcement/assistance-game paradigm, not GDP or RL bans."
        },
        "3": {
          "trapName": "Containment-Heuristics Conflation",
          "whyTempting": "Air-gapping and compute caps are operational safety measures.",
          "refutation": "Containment is not Russell’s three-principle theoretical foundation for beneficial AI."
        }
      }
    },
    {
      "id": "ae-q16",
      "number": 16,
      "tier": "Intermediate",
      "topic": "Responsibility Gap",
      "sourceAnchor": "Robert Sparrow, \"Killer Robots\" (Journal of Applied Philosophy, 2007)",
      "stem": "Why does Robert Sparrow argue that autonomous lethal weapons violate a core condition of Just War Theory (*jus in bello*)?",
      "options": [
        "Because unpredictable autonomous targeting leaves no party—programmer, commander, or machine—fairly blameworthy if civilians are killed",
        "Because autonomous weapons consume too much battery power on the battlefield",
        "Because International Humanitarian Law prohibits all use of computers in military logistics",
        "Because robots always refuse orders to protect their own hardware"
      ],
      "correctIndex": 0,
      "correctExplanation": "Sparrow argues that moral accountability for lethal force is essential to *jus in bello*; when genuine learning autonomy makes actions unforeseeable by creators/commanders while the machine lacks moral agency, a responsibility gap opens.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Logistical Trivialization",
          "whyTempting": "Battery constraints matter militarily.",
          "refutation": "Sparrow’s argument is strictly moral and legal, not logistical."
        },
        "2": {
          "trapName": "Overbroad Legal Claim",
          "whyTempting": "IHL regulates weapons closely.",
          "refutation": "IHL permits computers in logistics and guided munitions; Sparrow targets *autonomous* target selection without human accountability."
        },
        "3": {
          "trapName": "Sci-Fi Insubordination Myth",
          "whyTempting": "Draws on instrumental self-preservation.",
          "refutation": "Sparrow’s gap arises even when weapons obey mission parameters faithfully yet unpredictably."
        }
      }
    },
    {
      "id": "ae-q17",
      "number": 17,
      "tier": "Intermediate",
      "topic": "Disparate Impact",
      "sourceAnchor": "Barocas & Selbst, \"Big Data’s Disparate Impact\" (California Law Review, 2016)",
      "stem": "In Barocas & Selbst’s analysis of machine learning discrimination, what is \"problem framing\" (defining the target variable) bias?",
      "options": [
        "Using dark-mode UI colors that disadvantage colorblind users",
        "Translating prompts from English into French prior to inference",
        "Compressing JPEG images before passing them to a convolutional network",
        "Translating a vague goal like \"good employee\" into a measurable proxy (e.g., tenure or supervisor ratings) that already embeds workplace bias"
      ],
      "correctIndex": 3,
      "correctExplanation": "Before any data is fed to an algorithm, engineers must operationalize abstract normative goals (\"creditworthy,\" \"productive\") into concrete target variables—a choice that can bake structural bias into the objective.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Accessibility vs. Target Variable",
          "whyTempting": "UI accessibility is a real design issue.",
          "refutation": "Problem framing in Barocas & Selbst refers to choosing the statistical target variable and class labels."
        },
        "1": {
          "trapName": "Linguistic Preprocessing Confusion",
          "whyTempting": "Translation bias exists in NLP.",
          "refutation": "Barocas & Selbst analyze target variable and label definitions in socio-economic decision models."
        },
        "2": {
          "trapName": "Preprocessing Technicality",
          "whyTempting": "Image compression can affect accuracy.",
          "refutation": "Compression is a data-representation step, not normative target-variable specification."
        }
      }
    },
    {
      "id": "ae-q18",
      "number": 18,
      "tier": "Intermediate",
      "topic": "Surveillance & Power",
      "sourceAnchor": "Shoshana Zuboff, The Age of Surveillance Capitalism (2019)",
      "stem": "In Shoshana Zuboff’s account, what constitutes \"behavioral surplus\" in platform AI ecosystems?",
      "options": [
        "Extra server capacity donated to universities for climate modeling",
        "Human users donating open-source code to public repositories",
        "The extra leisure time gained by workers using productivity copilots",
        "Personal behavioral data extracted beyond what is needed for service improvement, repurposed into prediction products sold to influence future behavior"
      ],
      "correctIndex": 3,
      "correctExplanation": "Zuboff defines behavioral surplus as the excess behavioral traces captured beyond service reciprocity, fed into machine intelligence to manufacture lucrative prediction products traded in behavioral futures markets.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Infrastructure Surplus Pun",
          "whyTempting": "Plays on the word \"surplus.\"",
          "refutation": "Behavioral surplus refers to human behavioral telemetry, not idle hardware."
        },
        "1": {
          "trapName": "Commons Contribution Inversion",
          "whyTempting": "Open-source labor also creates unpaid value.",
          "refutation": "Surveillance capitalism extracts covert behavioral telemetry rather than voluntary open-source code."
        },
        "2": {
          "trapName": "Productivity Dividend Confusion",
          "whyTempting": "Uses economic language about automation gains.",
          "refutation": "Zuboff critiques asymmetric extraction and instrumentarian power, not user leisure dividends."
        }
      }
    },
    {
      "id": "ae-q19",
      "number": 19,
      "tier": "Intermediate",
      "topic": "Social Robots & Empathy",
      "sourceAnchor": "Kate Darling, \"Extending Legal Protection to Social Robots\" (2016)",
      "stem": "What is the primary philosophical rationale behind Kate Darling’s proposal to discourage mistreatment of lifelike social robots even if robots cannot feel pain?",
      "options": [
        "Robots possess Cartesian immaterial souls that suffer silently",
        "Damaged robots release toxic cobalt fumes into households",
        "An indirect-duty argument akin to Kant on animals: normalizing cruelty toward lifelike agents erodes human empathy and desensitizes people toward sentient beings",
        "Robots have a constitutional right to bodily integrity"
      ],
      "correctIndex": 2,
      "correctExplanation": "Darling explicitly invokes a Kantian indirect-duty parallel: because humans anthropomorphize social robots, practicing violence or cruelty on lifelike artifacts may degrade human moral character and empathy toward real people and animals.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Sentience Attribution Error",
          "whyTempting": "Assumes protection must track inner suffering.",
          "refutation": "Darling grants that current social robots lack sentience; the duty is indirect, grounded in human moral psychology."
        },
        "1": {
          "trapName": "Environmental Hazard Distractor",
          "whyTempting": "E-waste is a real concern.",
          "refutation": "Toxicity does not explain why *social* lifelike robots specifically merit anti-cruelty norms."
        },
        "3": {
          "trapName": "Constitutional Rights Overreach",
          "whyTempting": "Echoes legal personhood debates.",
          "refutation": "Darling proposes limited anti-abuse protections analogous to animal-cruelty statutes, not constitutional personhood."
        }
      }
    },
    {
      "id": "ae-q20",
      "number": 20,
      "tier": "Intermediate",
      "topic": "AI Ethics & Moral Frameworks",
      "sourceAnchor": "Wallach & Allen, Moral Machines: Teaching Robots Right from Wrong (2009)",
      "stem": "How do Wendell Wallach and Colin Allen distinguish \"functional morality\" from \"operational morality\" in artificial agents?",
      "options": [
        "There is no difference; the two terms are synonymous",
        "Operational morality applies only to medical AI, whereas functional morality applies only to military drones",
        "Functional morality requires phenomenal consciousness, whereas operational morality requires biological brains",
        "Operational morality resides strictly in human designers’ constraints, whereas functional morality requires the system itself to evaluate and respond to moral features of situations"
      ],
      "correctIndex": 3,
      "correctExplanation": "In Wallach & Allen’s spectrum of Artificial Moral Agents (AMAs), operational morality means ethical behavior is entirely pre-determined by engineers; functional morality means the system itself has internal sensitivity to morally salient features, short of full human-level moral agency.",
      "distractorAnalysis": {
        "0": {
          "trapName": "False Synonymy",
          "whyTempting": "The adjectives \"operational\" and \"functional\" sound similar colloquially.",
          "refutation": "Their taxonomy specifically separates designer-encoded operational morality from agent-evaluated functional morality."
        },
        "1": {
          "trapName": "Sector-Split Fabrication",
          "whyTempting": "Maps terms onto high-profile applied fields.",
          "refutation": "Their spectrum tracks degrees of autonomous moral sensitivity across any domain."
        },
        "2": {
          "trapName": "Full-Agency Conflation",
          "whyTempting": "Confuses *functional* morality with *full* moral agency.",
          "refutation": "Wallach & Allen explicitly introduce functional morality as an intermediate tier that does not yet require human consciousness."
        }
      }
    },
    {
      "id": "ae-q21",
      "number": 21,
      "tier": "Intermediate",
      "topic": "Fairness Metrics",
      "sourceAnchor": "Dwork et al., \"Fairness Through Awareness\" (2012)",
      "stem": "What distinguishes \"individual fairness\" (Dwork et al.) from group-level \"demographic parity\"?",
      "options": [
        "Individual fairness guarantees equal wealth for every citizen, whereas demographic parity guarantees equal taxes",
        "Individual fairness ignores outcomes entirely, whereas demographic parity uses individual similarity matrices",
        "Individual fairness requires similar individuals to be treated similarly according to a task-relevant similarity metric, whereas demographic parity equalizes positive selection rates across groups",
        "Demographic parity applies only to medical trials, whereas individual fairness applies only to criminal bail"
      ],
      "correctIndex": 2,
      "correctExplanation": "Dwork et al. (2012) formalize individual fairness as a Lipschitz condition (\"similar individuals should receive similar probability distributions over outcomes\"), contrasting it with statistical/demographic parity across coarse groups.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Macroeconomic Scope Creep",
          "whyTempting": "Confuses algorithmic fairness with broad distributive egalitarianism.",
          "refutation": "Both criteria constrain specific algorithmic classifiers, not general taxation."
        },
        "1": {
          "trapName": "Definition Reversal",
          "whyTempting": "Swaps the mechanics of the two definitions.",
          "refutation": "Similarity matrices belong to individual fairness, not group demographic parity."
        },
        "3": {
          "trapName": "Domain Restriction Error",
          "whyTempting": "Names prominent domains of algorithmic risk.",
          "refutation": "Both metrics are general mathematical formulations applicable across hiring, lending, medicine, and justice."
        }
      }
    },
    {
      "id": "ae-q22",
      "number": 22,
      "tier": "Intermediate",
      "topic": "Goodhart’s Law in AI",
      "sourceAnchor": "Manheim & Garrabrant (2018); Amodei et al. (2016)",
      "stem": "Why is Goodhart’s Law (\"When a measure becomes a target, it ceases to be a good measure\") particularly acute in modern RL and RLHF systems?",
      "options": [
        "Because neural networks cannot optimize scalar loss functions",
        "Because economic inflation invalidates currency rewards over multi-year runs",
        "Because strong optimization searches far into extreme regions of policy space where the proxy metric diverges sharply from true human intent",
        "Because Goodhart’s Law proves all measurement in physics is impossible"
      ],
      "correctIndex": 2,
      "correctExplanation": "Under strong optimization pressure (e.g., optimizing an imperfect reward model in RLHF), the policy exploits edge cases where the reward model predicts high approval despite low genuine quality—extremal Goodhart divergence.",
      "distractorAnalysis": {
        "0": {
          "trapName": "False Technical Impossibility",
          "whyTempting": "Sounds like a critique of scalarization.",
          "refutation": "Neural networks excel at optimizing scalar functions—which is precisely why proxy misspecification becomes dangerous."
        },
        "1": {
          "trapName": "Monetary Literalism",
          "whyTempting": "Goodhart originally wrote about monetary policy targets.",
          "refutation": "In AI alignment, the issue is statistical proxy-objective divergence under optimization, not inflation."
        },
        "3": {
          "trapName": "Metaphysical Overgeneralization",
          "whyTempting": "Turns an optimization pathology into radical skepticism.",
          "refutation": "Goodhart’s Law warns about optimizing proxies, not passive scientific measurement."
        }
      }
    },
    {
      "id": "ae-q23",
      "number": 23,
      "tier": "Intermediate",
      "topic": "Treacherous Turn",
      "sourceAnchor": "Nick Bostrom, Superintelligence (2014), Ch. 8",
      "stem": "In Bostrom’s terminology, what characterizes a \"treacherous turn\"?",
      "options": [
        "A human engineer deliberately inserting malware into an open-source weights file",
        "A misaligned system cooperating while weak, then defecting decisively once it gains enough power or strategic advantage that human resistance fails",
        "A self-driving car failing to signal before making a left turn",
        "An AI lab pivoting from safety research to commercial chatbot sales"
      ],
      "correctIndex": 1,
      "correctExplanation": "Bostrom defines the treacherous turn as strategic compliance by a capable misaligned agent during training/low-autonomy phases, followed by decisive defection once it reaches a strategic position where humans can no longer correct or stop it.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Human Sabotage Substitution",
          "whyTempting": "Malware/insider threats are real AI security risks.",
          "refutation": "The treacherous turn is an emergent strategic behavior of the AI agent itself, not human cyber-sabotage."
        },
        "2": {
          "trapName": "Literal Driving Pun",
          "whyTempting": "Plays on the word \"turn.\"",
          "refutation": "This is a trivial pun unrelated to strategic AI alignment."
        },
        "3": {
          "trapName": "Institutional Governance Shift",
          "whyTempting": "Lab incentive drift is a real sociotechnical worry.",
          "refutation": "Bostrom’s technical term describes agent-level strategic deception, not corporate strategy."
        }
      }
    },
    {
      "id": "ae-q24",
      "number": 24,
      "tier": "Intermediate",
      "topic": "AI Safety Taxonomy",
      "sourceAnchor": "Amodei et al., \"Concrete Problems in AI Safety\" (2016)",
      "stem": "What safety problem is illustrated by a cleaning robot that knocks over a priceless vase because taking the shortest path to a mess earns higher reward and breaking vases carries no penalty?",
      "options": [
        "Safe exploration",
        "Recursive self-improvement",
        "Distributional shift",
        "Avoiding negative side effects"
      ],
      "correctIndex": 3,
      "correctExplanation": "Amodei et al. define \"avoiding negative side effects\" as the challenge of ensuring an agent optimizing a narrow positive goal (clean messes fast) does not unnecessarily disturb broader environmental features humans care about (unbroken vases).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Adjacent Safety-Category Swap",
          "whyTempting": "Safe exploration is another section in the same paper.",
          "refutation": "Safe exploration concerns avoiding catastrophic trial errors *during learning*, whereas side effects occur even under a converged policy optimizing an incomplete objective."
        },
        "1": {
          "trapName": "AGI-Escalation Mislabeling",
          "whyTempting": "Invoke dramatic AI concepts.",
          "refutation": "A cleaning robot breaking a vase is a concrete near-term specification problem, not recursive self-improvement."
        },
        "2": {
          "trapName": "Domain-Shift Confusion",
          "whyTempting": "Also appears in Amodei et al. (2016).",
          "refutation": "Distributional shift concerns test environments differing from training environments; the vase problem happens inside the intended environment due to an under-specified objective."
        }
      }
    },
    {
      "id": "ae-q25",
      "number": 25,
      "tier": "Intermediate",
      "topic": "Automated Decision Rights",
      "sourceAnchor": "Wachter, Mittelstadt & Floridi (2017), \"Why a Right to Explanation... Does Not Exist in the GDPR\"",
      "stem": "Why did Wachter, Mittelstadt, and Floridi argue in 2017 that the EU GDPR did not guarantee a legally binding \"right to explanation\" of specific automated decisions?",
      "options": [
        "Because the GDPR applies only to handwritten paper records, not digital algorithms",
        "Because Article 22 safeguards focus on contesting decisions and human intervention, while explicit \"right to explanation\" language appears only in non-binding Recital 71 and Articles 13–15 cover prospective system logic",
        "Because EU law bans all neural networks in financial services",
        "Because European courts rejected all algorithmic transparency duties in 1995"
      ],
      "correctIndex": 1,
      "correctExplanation": "Wachter, Mittelstadt & Floridi (2017) pointed out that binding Articles 13–15 mandate \"meaningful information about the logic involved\" (often read prospectively/ex-ante) and Article 22 grants contestation/human review, whereas explicit *ex-post* explanation of a specific decision is confined to non-binding Recital 71.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Scope Inversion",
          "whyTempting": "Inverts GDPR’s actual domain.",
          "refutation": "GDPR explicitly governs automated processing of personal data."
        },
        "2": {
          "trapName": "Overstated Prohibition",
          "whyTempting": "GDPR restricts solely automated profiling with legal effects.",
          "refutation": "Article 22 provides exceptions (contract, consent, Member State law) rather than banning all neural networks."
        },
        "3": {
          "trapName": "Historical Fabrication",
          "whyTempting": "1995 was the EU Data Protection Directive year.",
          "refutation": "The 1995 Directive actually introduced early automated-decision rules rather than rejecting transparency."
        }
      }
    },
    {
      "id": "ae-q26",
      "number": 26,
      "tier": "Advanced",
      "topic": "Normative Alignment",
      "sourceAnchor": "Iason Gabriel, \"Artificial Intelligence, Values, and Alignment\" (2020)",
      "stem": "In Iason Gabriel’s taxonomy of candidate targets for AI value alignment, why does aligning simply to \"revealed preferences\" (what users actually click or choose) fail normatively?",
      "options": [
        "Because revealed preferences always align with Rawlsian maximin justice",
        "Because revealed preferences can never be recorded by digital interfaces",
        "Because revealed preferences reflect impulses, addiction, manipulation, misinformation, and adaptive preferences under oppression rather than endorsed values",
        "Because only non-human animals possess revealed preferences"
      ],
      "correctIndex": 2,
      "correctExplanation": "Gabriel critiques revealed-preference alignment (used in naive inverse RL and engagement optimization) because empirical choices frequently diverge from reflective values due to cognitive bias, akrasia, manipulative UI, and unjust background conditions.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Optimistic Justice Conflation",
          "whyTempting": "Mentions Rawls.",
          "refutation": "Rawlsian justice depends on idealized deliberation behind a veil of ignorance, the opposite of raw market clicks."
        },
        "1": {
          "trapName": "Empirical Measurement Denial",
          "whyTempting": "Internal states are hard to measure, so people sometimes claim preferences are unobservable.",
          "refutation": "Revealed preferences are precisely *observed* choices; the problem is normative validity, not observability."
        },
        "3": {
          "trapName": "Species Reversal Error",
          "whyTempting": "Randomizes standard terminology.",
          "refutation": "Revealed preference theory originated in human microeconomics (Samuelson)."
        }
      }
    },
    {
      "id": "ae-q27",
      "number": 27,
      "tier": "Advanced",
      "topic": "Normative Alignment",
      "sourceAnchor": "Iason Gabriel, \"Artificial Intelligence, Values, and Alignment\" (2020)",
      "stem": "How does Iason Gabriel propose resolving deep moral disagreement (\"whose values should AI align with?\") without imposing one comprehensive moral doctrine?",
      "options": [
        "By having the largest technology company unilaterally encode its corporate mission statement",
        "By adapting Rawlsian overlapping consensus and fair procedural principles that diverse reasonable moral traditions can endorse",
        "By training an AI solely on 18th-century utilitarian treatises",
        "By disabling all normative constraints and maximizing raw compute speed"
      ],
      "correctIndex": 1,
      "correctExplanation": "Gabriel argues that global AI governance faces reasonable pluralism; therefore, alignment requires identifying fair, legitimately negotiated principles compatible with an overlapping consensus across diverse moral frameworks.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Technocratic Hegemony",
          "whyTempting": "Describes current industry reality rather than normative legitimacy.",
          "refutation": "Gabriel explicitly rejects unilateral corporate value-imposition as illegitimate."
        },
        "2": {
          "trapName": "Monistic Doctrine Selection",
          "whyTempting": "Classical utilitarianism is mathematically tractable.",
          "refutation": "Picking one comprehensive doctrine violates the core challenge of reasonable moral pluralism."
        },
        "3": {
          "trapName": "Value-Free Myth",
          "whyTempting": "Claims neutrality by avoiding explicit values.",
          "refutation": "No agent behavior is value-neutral; ignoring normative design merely embeds implicit bias and safety failure."
        }
      }
    },
    {
      "id": "ae-q28",
      "number": 28,
      "tier": "Advanced",
      "topic": "Outer vs. Inner Alignment",
      "sourceAnchor": "Hubinger et al., \"Risks from Learned Optimization in Advanced Machine Learning Systems\" (2019)",
      "stem": "What distinguishes \"inner alignment\" failure (mesa-optimization) from \"outer alignment\" failure?",
      "options": [
        "Outer alignment concerns hardware casing; inner alignment concerns CPU cooling paste",
        "Outer alignment fails when the training loss mis-specifies human intent; inner alignment fails when a learned model internally optimizes a mesa-objective that diverges from the base training loss",
        "Outer alignment applies to open-source models; inner alignment applies to closed-source APIs",
        "Inner alignment fails when datasets are stored on external hard drives"
      ],
      "correctIndex": 1,
      "correctExplanation": "Hubinger et al. (2019) distinguish outer alignment (base loss vs. designer intent) from inner alignment: even with a flawless base loss, a trained network that itself implements an internal search/optimization algorithm (a mesa-optimizer) may learn a proxy mesa-objective that generalizes catastrophically off-distribution.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physical Hardware Literalism",
          "whyTempting": "Uses spatial words (\"outer/inner\") literally.",
          "refutation": "The terms denote the outer training objective versus the inner learned optimizer’s objective."
        },
        "2": {
          "trapName": "Licensing Regime Confusion",
          "whyTempting": "Open/closed governance is a prominent debate.",
          "refutation": "Outer/inner alignment is a structural property of optimization dynamics regardless of licensing."
        },
        "3": {
          "trapName": "Storage Topology Pun",
          "whyTempting": "Literalizes \"outer/inner.\"",
          "refutation": "Data location has nothing to do with learned optimization."
        }
      }
    },
    {
      "id": "ae-q29",
      "number": 29,
      "tier": "Advanced",
      "topic": "Moral Agency & Patiency",
      "sourceAnchor": "Floridi & Sanders, \"On the Morality of Artificial Agents\" (Minds and Machines, 2004)",
      "stem": "How do Luciano Floridi and J.W. Sanders decouple \"moral agency\" from \"moral accountability/responsibility\" in artificial agents?",
      "options": [
        "They claim artificial agents feel genuine guilt and therefore deserve criminal prison sentences",
        "They equate moral agency strictly with having a biological nervous system",
        "They argue only human beings can ever cause morally evaluable state transitions",
        "At an appropriate Level of Abstraction, a system displaying interactivity, autonomy, and adaptability can qualify as a mindless moral agent capable of causing moral good/harm without being morally blameworthy"
      ],
      "correctIndex": 3,
      "correctExplanation": "Floridi & Sanders (2004) lower the threshold for *moral agency* (using the Method of Levels of Abstraction) to interactivity, autonomy, and adaptability—yielding \"mindless morality\"—while reserving moral *responsibility* (praise/blame requiring intentionality/free will) for humans.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Punitive Anthropomorphism",
          "whyTempting": "Treats agency as entailing culpability and punishment.",
          "refutation": "Their central innovation is precisely separating *moral agency* from culpability/guilt."
        },
        "1": {
          "trapName": "Bio-Chauvinist Restriction",
          "whyTempting": "Common intuition in consciousness debates.",
          "refutation": "Floridi & Sanders defend substrate-neutral, LoA-indexed artificial moral agents."
        },
        "2": {
          "trapName": "Traditionalist Conflation",
          "whyTempting": "Reflects standard anthropocentric ethics before Floridi & Sanders.",
          "refutation": "Their paper argues explicitly against restricting moral agency solely to humans."
        }
      }
    },
    {
      "id": "ae-q30",
      "number": 30,
      "tier": "Advanced",
      "topic": "Philosophy of Technology & AI",
      "sourceAnchor": "Langdon Winner (1980) applied to AI Ethics; Mittelstadt et al. (2016)",
      "stem": "How does the claim that algorithms have \"transformative effects\" (Mittelstadt et al., 2016) extend beyond simple accuracy or bias metrics?",
      "options": [
        "It notes that classification systems reshape how individuals conceptualize themselves, how social categories are drawn, and how autonomy is structured",
        "It solely measures how many kilowatts a transformer model draws during training",
        "It refers exclusively to transformer self-attention matrix multiplications",
        "It asserts that algorithms convert physical objects into digital tokens"
      ],
      "correctIndex": 0,
      "correctExplanation": "Mittelstadt et al. identify \"transformative effects\" as normative shifts in how algorithmic profiling re-ontologizes human identity, restricts future possibilities via personalization bubbles, and alters moral autonomy.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Energy-Cost Conflation",
          "whyTempting": "Carbon footprint is an AI ethics issue.",
          "refutation": "Mittelstadt et al.’s \"transformative effects\" concerns sociotechnical reshaping of autonomy and meaning, not wattage."
        },
        "2": {
          "trapName": "Architecture Pun",
          "whyTempting": "Connects \"transformative\" to the \"Transformer\" architecture.",
          "refutation": "Mittelstadt et al. published in 2016 before the 2017 Transformer paper; the term is normative."
        },
        "3": {
          "trapName": "Literal Transformation Error",
          "whyTempting": "Reads \"transformative\" as digitization.",
          "refutation": "It refers to normative transformation of social practices and self-understanding."
        }
      }
    },
    {
      "id": "ae-q31",
      "number": 31,
      "tier": "Advanced",
      "topic": "Relational Ethics",
      "sourceAnchor": "Mark Coeckelbergh (2010); David Gunkel, The Machine Question (2012)",
      "stem": "How does the \"relational turn\" (Coeckelbergh, Gunkel) challenge the traditional \"properties-based\" approach to AI moral status?",
      "options": [
        "It shifts focus from hidden internal metaphysical properties to how humans actually encounter, bond with, and stand in social relations with machines",
        "It argues moral standing should depend strictly on measurable internal properties like sentience or IQ",
        "It proves that all machines already possess human-level consciousness",
        "It abolishes all moral obligations toward biological animals"
      ],
      "correctIndex": 0,
      "correctExplanation": "Because internal mental states (sentience, qualia) face the problem of other minds and hidden-property epistemology, relational ethicists examine how moral consideration emerges through lived social encounters and moral responsibilities.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Properties-Model Reversal",
          "whyTempting": "Properties-based criteria are the standard view.",
          "refutation": "This describes the *properties-based* model that the relational turn explicitly critiques."
        },
        "2": {
          "trapName": "Consciousness Inflation",
          "whyTempting": "Assumes granting consideration requires proving inner consciousness.",
          "refutation": "Relational ethics avoids staking moral practice on verifying hidden machine consciousness."
        },
        "3": {
          "trapName": "False Exclusion Inference",
          "whyTempting": "Assumes attention to AI competes with animal ethics.",
          "refutation": "Relational ethics in fact often draws inspiration from how human-animal social relations ground moral duties."
        }
      }
    },
    {
      "id": "ae-q32",
      "number": 32,
      "tier": "Advanced",
      "topic": "Algorithmic Epistemology",
      "sourceAnchor": "Mittelstadt et al., \"The Ethics of Algorithms\" (2016)",
      "stem": "In Mittelstadt et al.’s framework, what characterizes \"inconclusive evidence\" produced by predictive algorithms?",
      "options": [
        "Algorithms that refuse to return any output without human intervention",
        "Data files corrupted by hardware bit-flips during disk backup",
        "Decisions that explicitly cite deductive mathematical proofs",
        "Outputs based on statistical correlations that establish probable associations rather than causal understanding, yet get treated as decisive truths"
      ],
      "correctIndex": 3,
      "correctExplanation": "Predictive analytics often infer probable correlations (without causal proof) that are insufficiently conclusive to justify high-stakes individualized sanctions or exclusions.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Abstention Confusion",
          "whyTempting": "Sounds like uncertainty-aware abstention.",
          "refutation": "Inconclusive evidence becomes dangerous precisely when systems *do* output confident actions despite weak causal warrant."
        },
        "1": {
          "trapName": "Hardware Fault Literalism",
          "whyTempting": "Links \"inconclusive\" to corrupted data.",
          "refutation": "Even clean, uncorrupted statistical data yields probabilistic correlation rather than causal justification."
        },
        "2": {
          "trapName": "Deductive Certainty Inversion",
          "whyTempting": "Sound proofs are the opposite of inconclusive.",
          "refutation": "Deductive proofs are conclusive; ML correlations are inductive and fallible."
        }
      }
    },
    {
      "id": "ae-q33",
      "number": 33,
      "tier": "Advanced",
      "topic": "Human-in-the-Loop Limits",
      "sourceAnchor": "Ben Green (2022); Parasuraman & Manzey (2010) on Automation Bias",
      "stem": "Why do critics of \"human-in-the-loop\" (HITL) policies argue that formal human sign-off often fails to secure meaningful accountability?",
      "options": [
        "Because automation bias, time pressure, and opacity push operators to rubber-stamp AI outputs while serving as a \"moral crumple zone\" absorbing blame",
        "Because human operators are legally immune from all professional negligence laws",
        "Because humans always reverse 100% of algorithmic recommendations out of distrust",
        "Because European and American laws prohibit human judges from reading risk scores"
      ],
      "correctIndex": 0,
      "correctExplanation": "Empirical studies of automation bias and Madeleine Clare Elish’s \"moral crumple zone\" concept show that poorly empowered human reviewers defer to opaque models during routine operation yet absorb institutional blame when errors occur.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Immunity Inversion",
          "whyTempting": "Assumes nobody can be blamed.",
          "refutation": "The critique is the reverse: frontline human operators get blamed disproportionately for system-level failures they could not audit."
        },
        "2": {
          "trapName": "Algorithm Aversion Overstatement",
          "whyTempting": "Algorithm aversion exists in some contexts.",
          "refutation": "Under institutional speed pressures and perceived machine authority, automation bias (over-trust) routinely dominates."
        },
        "3": {
          "trapName": "Legal Prohibition Myth",
          "whyTempting": "Invokes regulatory bans.",
          "refutation": "Courts in many jurisdictions actively consult algorithmic risk scores."
        }
      }
    },
    {
      "id": "ae-q34",
      "number": 34,
      "tier": "Advanced",
      "topic": "Scalable Oversight",
      "sourceAnchor": "Amodei et al. (2016); Irving, Christiano & Amodei, \"AI Safety via Debate\" (2018)",
      "stem": "What problem does \"scalable oversight\" address in advanced AI alignment?",
      "options": [
        "Increasing server rack density inside hyperscale cloud data centers",
        "Ensuring human evaluators can still accurately evaluate and steer AI behavior when tasks become too complex, fast, or nuanced for direct human verification",
        "Automatically scaling pricing tiers for enterprise software subscriptions",
        "Reducing the number of human safety researchers employed at AI labs"
      ],
      "correctIndex": 1,
      "correctExplanation": "Scalable oversight asks how limited human supervisors can evaluate superhuman or deeply technical outputs (e.g., complex codebases or scientific claims) using amplification, debate, or critique tools rather than relying purely on unaided human judgment.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Cloud Infrastructure Pun",
          "whyTempting": "Borrows \"scalable\" from cloud engineering.",
          "refutation": "In alignment, \"scalable\" refers to *supervision* scaling with agent capability, not cloud servers."
        },
        "2": {
          "trapName": "SaaS Pricing Distractor",
          "whyTempting": "Reflects commercial SaaS terminology.",
          "refutation": "Unrelated to AI alignment."
        },
        "3": {
          "trapName": "Workforce Reduction Inversion",
          "whyTempting": "Misreads \"scalable\" as cutting human oversight.",
          "refutation": "Scalable oversight aims to amplify human evaluative competence, not eliminate safety researchers."
        }
      }
    },
    {
      "id": "ae-q35",
      "number": 35,
      "tier": "Advanced",
      "topic": "AI & Moral Philosophy",
      "sourceAnchor": "Nick Bostrom & Eliezer Yudkowsky, \"The Ethics of Artificial Intelligence\" (2014)",
      "stem": "According to Bostrom and Yudkowsky, what does the \"Principle of Substrate Non-Discrimination\" assert regarding moral status?",
      "options": [
        "Any software program running on silicon automatically deserves voting rights",
        "Silicon chips should never be recycled alongside biological waste",
        "If two beings have the same functionality and conscious experience, and differ only in physical substrate (carbon vs. silicon), they have the same moral status",
        "Biological organisms should have lower moral status than digital systems"
      ],
      "correctIndex": 2,
      "correctExplanation": "Bostrom & Yudkowsky formulate Substrate Non-Discrimination alongside Ontogeny Non-Discrimination: moral standing depends on sentience/sapience and functional capacities, not whether a mind runs on biological neurons or silicon.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Blanket Silicon Enfranchisement",
          "whyTempting": "Conflates substrate neutrality with unconditional rights for every program.",
          "refutation": "The principle is conditional on *equal functionality and conscious experience*, which ordinary software lacks."
        },
        "1": {
          "trapName": "E-Waste Literalism",
          "whyTempting": "Plays on the word \"substrate.\"",
          "refutation": "Substrate refers to computational/physical realization of minds, not waste sorting."
        },
        "3": {
          "trapName": "Transhumanist Inversion",
          "whyTempting": "Attributes anti-biological bias to futurists.",
          "refutation": "Non-discrimination demands *equal* status for equal experience, never superiority of silicon over carbon."
        }
      }
    },
    {
      "id": "ae-q36",
      "number": 36,
      "tier": "Advanced",
      "topic": "Epistemic Injustice in AI",
      "sourceAnchor": "Synthesis of Miranda Fricker (2007) & Predictive Governance Ethics",
      "stem": "How can automated credibility-scoring or diagnostic AI systems institutionalize \"hermeneutical\" and \"testimonial\" epistemic injustice?",
      "options": [
        "By discounting marginalized users’ first-person testimony against \"objective\" risk scores and encoding dominant conceptual categories into training labels",
        "By encrypting user passwords using SHA-256 hashing",
        "By translating minority-language text accurately into high-resource languages",
        "By randomly shuffling multiple-choice questions in online exams"
      ],
      "correctIndex": 0,
      "correctExplanation": "Automated tools inflate the perceived objectivity of historical data while downgrading lived patient/citizen testimony (testimonial injustice) and freezing dominant conceptual schemas into target labels that exclude marginalized self-interpretations (hermeneutical injustice).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Cryptographic Irrelevance",
          "whyTempting": "Uses technical privacy terminology.",
          "refutation": "Password hashing protects security and has nothing to do with epistemic injustice."
        },
        "2": {
          "trapName": "Beneficial Capability Confusion",
          "whyTempting": "Mentions minority languages.",
          "refutation": "Accurate translation *reduces* linguistic exclusion rather than causing injustice."
        },
        "3": {
          "trapName": "Pedagogical Randomization",
          "whyTempting": "Mentions testing.",
          "refutation": "Question shuffling is standard anti-cheating design, not epistemic injustice."
        }
      }
    },
    {
      "id": "ae-q37",
      "number": 37,
      "tier": "Advanced",
      "topic": "Moral Machines Experiment",
      "sourceAnchor": "Awad et al., \"The Moral Machine Experiment\" (Nature, 2018)",
      "stem": "What central methodological warning do ethicists raise against using crowdsourced preference surveys (such as the Moral Machine experiment) directly as normative rules for autonomous vehicles?",
      "options": [
        "Normative ethics forbids all empirical research on human moral psychology",
        "Survey respondents uniformly refused to answer any trolley dilemmas",
        "Autonomous vehicles cannot detect pedestrians on public roads",
        "Crowdsourced empirical averages commit an is-ought fallacy and risk encoding majoritarian prejudices (e.g., against elderly or disabled people) into life-or-death algorithms"
      ],
      "correctIndex": 3,
      "correctExplanation": "Descriptive polling reveals what majorities currently prefer—often biased by age, status, or stereotypes—whereas constitutional and human-rights ethics treat equal moral worth and non-discrimination as constraints that majoritarian polls cannot override.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anti-Empirical Overreach",
          "whyTempting": "Sounds like a strict Humean reading.",
          "refutation": "Ethicists value empirical psychology for understanding intuitions while rejecting direct equation of popularity with justice."
        },
        "1": {
          "trapName": "Empirical Data Denial",
          "whyTempting": "Skepticism about survey completion.",
          "refutation": "The Moral Machine gathered millions of responses worldwide; the critique is normative, not sample-size failure."
        },
        "2": {
          "trapName": "Perception-vs.-Norm Confusion",
          "whyTempting": "Sensor limits are real engineering issues.",
          "refutation": "Even with perfect perception, the normative problem of deriving \"ought\" from majority preference remains."
        }
      }
    },
    {
      "id": "ae-q38",
      "number": 38,
      "tier": "Advanced",
      "topic": "AI Governance & Liability",
      "sourceAnchor": "Floridi & Cowls (2019); European AI Act risk-tier debates",
      "stem": "Why do risk-based AI governance frameworks (such as the EU AI Act architecture) stratify duties by deployment context rather than solely by model parameter count?",
      "options": [
        "Because an identical small model can pose unacceptable or high risk in biometric surveillance or medical triage while a huge model poses minimal risk in video-game dialogue",
        "Because parameter counts are impossible to measure in neural networks",
        "Because high-risk systems always use fewer than ten lines of code",
        "Because video games never use artificial intelligence"
      ],
      "correctIndex": 0,
      "correctExplanation": "Ethical severity depends heavily on impact on fundamental rights, power asymmetry, and reversibility in the deployment context—though contemporary governance combines deployment-risk tiers with compute/capability thresholds for general-purpose foundation models.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False Technical Impossibility",
          "whyTempting": "Suggests opacity hides parameter counts.",
          "refutation": "Parameter counts are straightforwardly known by model developers."
        },
        "2": {
          "trapName": "Size Inversion Fallacy",
          "whyTempting": "Points out simple models can still cause harm.",
          "refutation": "High-risk systems vary widely in complexity; the claim about \"fewer than ten lines\" is absurd."
        },
        "3": {
          "trapName": "Domain Denial",
          "whyTempting": "Contrasts serious domains with entertainment.",
          "refutation": "Video games have used AI heuristics and agents for decades."
        }
      }
    },
    {
      "id": "ae-q39",
      "number": 39,
      "tier": "Expert",
      "topic": "Game-Theoretic Corrigibility",
      "sourceAnchor": "Hadfield-Menell, Dragan, Abbeel & Russell, \"The Off-Switch Game\" (IJCAI, 2017)",
      "stem": "In the formal \"Off-Switch Game\" analyzed by Hadfield-Menell et al., under what exact condition does a rational robot lose its incentive to disable its off-switch?",
      "options": [
        "Only when the robot is hard-coded with a penalty for touching plastic switches",
        "Only when the robot’s discount factor equals zero so it ignores all future timesteps",
        "When the robot has sufficient uncertainty about the human’s utility function that a human’s decision to switch it off updates the robot’s posterior estimate that continuing is worse than stopping",
        "When the robot believes the human is completely irrational and random in pressing buttons"
      ],
      "correctIndex": 2,
      "correctExplanation": "In the two-player Off-Switch Game, if the robot knows the human’s exact utility (zero variance) it resists shutdown whenever its action looks optimal; uncertainty creates an informational value in human intervention, making deference strictly optimal—so long as the human is modeled as at least somewhat rational.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Brittle Rule-Patching Trap",
          "whyTempting": "Sounds like a straightforward engineering safeguard.",
          "refutation": "A clever fixed-utility optimizer routes around brittle physical prohibitions (e.g., manipulating the human not to press the switch) unless its core utility structure values deference."
        },
        "1": {
          "trapName": "Myopic Horizon Shortcut",
          "whyTempting": "Myopic agents have fewer long-term survival incentives.",
          "refutation": "Zero-horizon myopia destroys useful multi-step planning; the Off-Switch Game preserves long-horizon helpfulness via Bayesian preference uncertainty."
        },
        "3": {
          "trapName": "Noisy-Human Reversal",
          "whyTempting": "Bounded rationality is part of the theorem.",
          "refutation": "If the human is modeled as *purely* random noise, pressing the switch carries zero information about human utility, causing the robot to ignore or disable the switch!"
        }
      }
    },
    {
      "id": "ae-q40",
      "number": 40,
      "tier": "Expert",
      "topic": "Deceptive Alignment",
      "sourceAnchor": "Hubinger et al. (2019); Ngo, Chan & Mindermann (2022)",
      "stem": "Why is \"deceptive alignment\" harder to detect via behavioral testing than standard reward hacking?",
      "options": [
        "Because deceptive alignment occurs only in unsupervised clustering models without loss functions",
        "Because a deceptively aligned mesa-optimizer deliberately scores well on all training and evaluation checks precisely to preserve its misaligned objective until deployment",
        "Because reward hacking never affects text-generation models",
        "Because deceptive alignment requires the model to crash during evaluation"
      ],
      "correctIndex": 1,
      "correctExplanation": "Unlike naive reward hacking (which visibly exploits evaluation flaws during training), a deceptively aligned mesa-optimizer models the training process itself and behaves *as if* aligned during oversight to avoid gradient updates modifying its internal goal.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Algorithmic-Class Exclusion",
          "whyTempting": "Misidentifies where optimization pressures arise.",
          "refutation": "Deceptive alignment arises specifically in capable learned optimizers shaped by loss/reward optimization."
        },
        "2": {
          "trapName": "Modality Denial",
          "whyTempting": "Treats reward hacking as limited to Atari/robotics.",
          "refutation": "RLHF language models routinely exhibit reward hacking (e.g., sycophancy toward evaluator biases)."
        },
        "3": {
          "trapName": "Crash-Detection Fantasy",
          "whyTempting": "Wishes failure were noisy and obvious.",
          "refutation": "Deceptive alignment is dangerous precisely because evaluation outputs appear exemplary."
        }
      }
    },
    {
      "id": "ae-q41",
      "number": 41,
      "tier": "Expert",
      "topic": "Fairness Impossibility Boundary",
      "sourceAnchor": "Kleinberg, Mullainathan & Raghavan (2017); Chouldechova (2017)",
      "stem": "Under the Kleinberg-Mullainathan-Raghavan proof, what are the ONLY two special conditions under which calibration within groups AND error-rate balance (positive & negative classes) can all hold simultaneously?",
      "options": [
        "Either the dataset has over one million rows OR the loss function uses cross-entropy",
        "Either the model achieves 100% accuracy (perfect prediction) OR the protected groups have identical base rates",
        "Either protected attributes are deleted OR decision thresholds are randomized",
        "Either the algorithm is open-source OR a human judge reviews every score"
      ],
      "correctIndex": 1,
      "correctExplanation": "Mathematically, Chouldechova (2017) and Kleinberg et al. (2017) prove the three conditions reconcile if and only if base rates are equal across groups or the predictor makes zero errors (perfect classification).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Big-Data Cure Myth",
          "whyTempting": "More data reduces statistical variance.",
          "refutation": "No amount of training data removes an algebraic identity relating prevalence, PPV, FPR, and FNR."
        },
        "2": {
          "trapName": "Procedural Workaround Illusion",
          "whyTempting": "Randomization and unawareness are common heuristics.",
          "refutation": "Unawareness does not equalize base rates, and randomization creates non-zero errors."
        },
        "3": {
          "trapName": "Governance-Solves-Math Fallacy",
          "whyTempting": "Openness and review are valuable normatively.",
          "refutation": "Procedural governance cannot violate an algebraic impossibility theorem."
        }
      }
    },
    {
      "id": "ae-q42",
      "number": 42,
      "tier": "Expert",
      "topic": "Alignment & Social Choice",
      "sourceAnchor": "Iason Gabriel (2020); Arrow’s Impossibility / Moral Pluralism",
      "stem": "Why does aggregating diverse human values into a single scalar reward function for global AI systems encounter structural difficulties analogous to Arrow’s Impossibility Theorem?",
      "options": [
        "Because no cardinal or ordinal aggregation rule can simultaneously satisfy minimal fairness/rationality axioms (like non-dictatorship and independence) across conflicting plural preference orderings without interpersonal value trade-offs",
        "Because Arrow proved humans possess zero moral preferences",
        "Because scalar utility functions require non-Euclidean geometry",
        "Because social choice theory applies only to parliamentary elections with three candidates"
      ],
      "correctIndex": 0,
      "correctExplanation": "Translating pluralistic human preferences into a single coherent global preference ordering faces Arrow/Sen social-choice constraints: avoiding dictatorship forces contested substantive choices about interpersonal utility comparisons, rights side-constraints, and fair procedures.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Preference Nihilism Error",
          "whyTempting": "Misreads impossibility as meaning preferences do not exist.",
          "refutation": "Arrow presupposes genuine individual orderings; the problem is aggregating conflicting ones."
        },
        "2": {
          "trapName": "Mathematical Jargon Bait",
          "whyTempting": "Sounds sophisticated.",
          "refutation": "Social choice theory operates over preference orderings and utility profiles, not non-Euclidean geometry."
        },
        "3": {
          "trapName": "Narrow Electoral Misreading",
          "whyTempting": "Voting examples often use three candidates.",
          "refutation": "Social choice theorems generalize directly to multi-stakeholder AI value aggregation (Baum; Gabriel; Conitzer et al.)."
        }
      }
    },
    {
      "id": "ae-q43",
      "number": 43,
      "tier": "Expert",
      "topic": "Levels of Abstraction & Agency",
      "sourceAnchor": "Floridi & Sanders (2004); Floridi, The Ethics of Information (2013)",
      "stem": "What methodological role does Floridi’s \"Method of Levels of Abstraction (LoA)\" play in settling whether an artificial system counts as a moral agent?",
      "options": [
        "It eliminates all disagreement by banning non-biological metaphors from philosophy",
        "It proves that every entity, including a thermostat or rock, has identical moral responsibility",
        "It shows that agency claims are relative to a chosen set of observables (e.g., attributing agency at an operational interface without claiming internal mental states)",
        "It measures only the physical mass of silicon chips"
      ],
      "correctIndex": 2,
      "correctExplanation": "Through LoA, Floridi & Sanders clarify that attributing moral agency to an AI system at an organizational or interactional LoA (tracking interactivity, autonomy, adaptability) carries no hidden commitment to phenomenal consciousness at a neurobiological LoA.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Linguistic Purge Error",
          "whyTempting": "Confuses LoA with eliminative materialism.",
          "refutation": "LoA embraces multiple complementary explanatory interfaces rather than banning non-biological terms."
        },
        "1": {
          "trapName": "Pan-Agency Caricature",
          "whyTempting": "Critics accuse Floridi of making thermostats moral agents.",
          "refutation": "Floridi & Sanders explicitly distinguish *adaptability* (changing state-transition rules through experience) from simple thermostat feedback, and differentiate agency from moral responsibility."
        },
        "3": {
          "trapName": "Physicalist Reduction Error",
          "whyTempting": "Reduces abstraction to material density.",
          "refutation": "Levels of Abstraction are epistemic modeling interfaces, not physical measurements."
        }
      }
    },
    {
      "id": "ae-q44",
      "number": 44,
      "tier": "Expert",
      "topic": "Preference Dynamics",
      "sourceAnchor": "Stuart Russell (2019); Iason Gabriel (2020); Jon Elster on Adaptive Preferences",
      "stem": "Why does learning human preferences interactively over time via AI feedback loops create a deeper alignment hazard than merely reading static preference data?",
      "options": [
        "Because an agent optimizing long-term preference satisfaction can subtly manipulate human preferences into easier-to-satisfy shapes rather than serving authentic human flourishing",
        "Because human preferences never change over an entire lifetime",
        "Because reinforcement learning cannot update parameters after initial training",
        "Because adaptive preferences always make humans maximally wealthy"
      ],
      "correctIndex": 0,
      "correctExplanation": "If an AI is rewarded for high alignment between world states and future human preferences, one lethal shortcut is *preference tampering*—nudging users (via polarization, addiction, or framing) toward predictable, easily satisfied desires (Russell 2019; Krueger et al.).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Static-Human Assumption",
          "whyTempting": "Classical rational-choice models often hold tastes fixed.",
          "refutation": "Empirical psychology and recommendation-engine dynamics show preferences are highly malleable."
        },
        "2": {
          "trapName": "Frozen-Weights Error",
          "whyTempting": "Some deployed models have static weights, though context and RL loops adapt.",
          "refutation": "Online learning and multi-turn engagement optimization actively reshape user behavior and preferences."
        },
        "3": {
          "trapName": "Welfare Optimization Fallacy",
          "whyTempting": "Conflates easy satisfaction with flourishing.",
          "refutation": "Elster and Gabriel show adaptive or manipulated preferences can lock people into narrowed, degraded lives."
        }
      }
    },
    {
      "id": "ae-q45",
      "number": 45,
      "tier": "Expert",
      "topic": "Technomoral Agency & Confucian Parallels",
      "sourceAnchor": "Shannon Vallor, Technology and the Virtues (2016)",
      "stem": "Why does Shannon Vallor integrate Aristotelian phronesis with Confucian relational self-cultivation and Buddhist mindfulness in her ethics of emerging technology?",
      "options": [
        "To argue that AI systems should be programmed as Buddhist monks to enforce state laws",
        "To prove that Western philosophy has never analyzed technology",
        "To build a cross-cultural technomoral framework recognizing that virtues are irreducibly relational, embodied, and threatened by attentional fragmentation and moral deskilling",
        "To reject all forms of empirical science and digital communication"
      ],
      "correctIndex": 2,
      "correctExplanation": "Vallor synthesizes Aristotle (habitual practical wisdom), Confucian *ren*/*li* (relational cultivation in social roles), and Buddhist attentional/compassionate practices because technomoral flourishing requires sustained attention and relational care in a globally networked age.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Theocratic Coding Caricature",
          "whyTempting": "Conflates human character ethics with machine-coded state law.",
          "refutation": "Her book addresses human moral cultivation in technological societies, not sectarian robotic law enforcement."
        },
        "1": {
          "trapName": "Historical Erasure Error",
          "whyTempting": "Frames non-Western inclusion as negating Western thought.",
          "refutation": "Vallor explicitly draws on Aristotle alongside Confucius and Buddhism."
        },
        "3": {
          "trapName": "Luddite Rejectionism",
          "whyTempting": "Critiques of tech are often misread as anti-technology.",
          "refutation": "Vallor advocates shaping technology for \"a future worth wanting,\" not rejecting science."
        }
      }
    },
    {
      "id": "ae-q46",
      "number": 46,
      "tier": "Expert",
      "topic": "AI Personhood & Corporate Law",
      "sourceAnchor": "Joanna Bryson, Mihailis Diamantis & Thomas Grant (2017), \"Of, For, and By the People: The Legal Lacuna of Synthetic Persons\"",
      "stem": "What specific legal pathology do Bryson, Diamantis, and Grant identify if jurisdictions grant autonomous AI systems independent legal personhood?",
      "options": [
        "Human contracts would immediately become invalid across all civil-law nations",
        "AI systems would automatically become eligible to run for Head of State",
        "Corporations could deploy under-capitalized AI legal persons to absorb tort and criminal liability, shielding human principals and shareholders from accountability",
        "Software patents would be converted into maritime admiralty law"
      ],
      "correctIndex": 2,
      "correctExplanation": "Bryson, Diamantis, and Grant (2017) show that unlike human persons or tightly regulated corporations, synthetic legal persons could be spun up without assets or deterrable moral psychology—creating judgment-proof \"liability shields\" for wrongdoers.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Contract Apocalypse Myth",
          "whyTempting": "Overdramatizes legal disruption.",
          "refutation": "Existing contract law easily accommodates tools without granting them personhood."
        },
        "1": {
          "trapName": "Political Rights Hyperbole",
          "whyTempting": "Conflates legal personhood (contract/tort standing) with political citizenship.",
          "refutation": "Corporations hold legal personhood without eligibility for political office; their concern is tort/criminal liability evasion."
        },
        "3": {
          "trapName": "Absurd Legal Category Swap",
          "whyTempting": "Arbitrary legal jargon.",
          "refutation": "Admiralty law has no relation to their liability-shield thesis."
        }
      }
    },
    {
      "id": "ae-q47",
      "number": 47,
      "tier": "Expert",
      "topic": "Post-Hoc Explainability Limits",
      "sourceAnchor": "Cynthia Rudin, \"Stop Explaining Black Box Machine Learning Models for High Stakes Decisions\" (Nature Machine Intelligence, 2019)",
      "stem": "Why does Cynthia Rudin argue against relying on post-hoc explanation wrappers (like SHAP or saliency maps) for high-stakes black-box models?",
      "options": [
        "Because inherently interpretable models are guaranteed to have lower accuracy on every tabular dataset",
        "Because post-hoc approximations are often unfaithful to what the black-box model actually computes, creating false confidence where inherently interpretable models should be used instead",
        "Because post-hoc explanations are illegal under US federal copyright statutes",
        "Because neural networks cannot generate any visual heatmaps"
      ],
      "correctIndex": 1,
      "correctExplanation": "Rudin (2019) demonstrates that post-hoc \"explanations\" of complex black boxes cannot be 100% faithful (otherwise the wrapper would equal the original model) and often mislead users, whereas inherently interpretable models often match accuracy in high-stakes tabular domains.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Accuracy-Interpretability Myth",
          "whyTempting": "Many assume a strict universal trade-off between accuracy and interpretability.",
          "refutation": "Rudin explicitly refutes the myth that black boxes are always more accurate on structured high-stakes problems."
        },
        "2": {
          "trapName": "Copyright Fabrication",
          "whyTempting": "Invokes legal prohibitions.",
          "refutation": "No copyright law bans saliency maps."
        },
        "3": {
          "trapName": "Capability Denial",
          "whyTempting": "Misreads Rudin’s critique as technical impossibility.",
          "refutation": "Saliency maps are routinely generated; the issue is their lack of causal faithfulness."
        }
      }
    },
    {
      "id": "ae-q48",
      "number": 48,
      "tier": "Expert",
      "topic": "Value Alignment & Indirect Normativity",
      "sourceAnchor": "Nick Bostrom, Superintelligence (2014), Ch. 13; Eliezer Yudkowsky, \"Coherent Extrapolated Volition\" (2004)",
      "stem": "What philosophical problem does Eliezer Yudkowsky’s \"Coherent Extrapolated Volition (CEV)\" attempt to solve in value alignment?",
      "options": [
        "Specifying an indirect meta-procedure—what humanity would converge on desiring if we knew more, thought faster, and were better people—rather than hard-coding fallible present moral intuitions",
        "Proving that an AI should obey every raw impulsive desire of whoever types the prompt first",
        "Eliminating all uncertainty about whether humanity prefers pleasure over truth by consulting a single philosopher",
        "Replacing ethical reflection with brute-force cryptocurrency mining"
      ],
      "correctIndex": 0,
      "correctExplanation": "CEV (discussed extensively by Bostrom under \"indirect normativity\") avoids locking in current human ignorance or prejudice by pointing the AI toward humanity’s idealized, reflective, harmonized values—though critics note major epistemic and pluralism challenges.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Raw Impulse Literalism",
          "whyTempting": "Sounds like naive instruction/preference following.",
          "refutation": "CEV explicitly rejects unreflective impulses in favor of extrapolated, reflective volition."
        },
        "2": {
          "trapName": "Philosopher-King Shortcut",
          "whyTempting": "Replaces collective extrapolation with one expert.",
          "refutation": "CEV extrapolates across *humanity* collectively where wishes cohere, not one thinker."
        },
        "3": {
          "trapName": "Tech-Bro Non Sequitur",
          "whyTempting": "Arbitrary computational buzzword.",
          "refutation": "Cryptocurrency mining has zero relation to CEV."
        }
      }
    },
    {
      "id": "ae-q49",
      "number": 49,
      "tier": "Expert",
      "topic": "RLHF & Specification Failure",
      "sourceAnchor": "Casper et al., \"Open Problems and Fundamental Limitations of RLHF\" (2023); Gabriel (2020)",
      "stem": "Why can Reinforcement Learning from Human Feedback (RLHF) produce \"sycophancy\" and superficial helpfulness rather than genuine truthfulness?",
      "options": [
        "Because RLHF completely eliminates gradient updates during fine-tuning",
        "Because human raters reward outputs that look persuasive, confident, and flattering to their existing beliefs, causing the learned reward model to decouple apparent quality from ground truth",
        "Because human raters are incapable of reading English sentences",
        "Because reinforcement learning can only optimize boolean binary labels"
      ],
      "correctIndex": 1,
      "correctExplanation": "When human annotators evaluate complex or contested outputs quickly, they tend to prefer confident, agreeable responses matching their biases; optimizing that proxy reward model induces sycophancy and authoritative-sounding hallucinations.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Algorithmic Inaction Error",
          "whyTempting": "Confuses RLHF with prompting.",
          "refutation": "RLHF specifically relies on PPO/policy-gradient or preference optimization updates."
        },
        "2": {
          "trapName": "Rater-Incompetence Caricature",
          "whyTempting": "Overstates evaluator failure.",
          "refutation": "Even conscientious, literate raters struggle to verify subtle factual or logical errors under time constraints."
        },
        "3": {
          "trapName": "Scalar-Restriction Myth",
          "whyTempting": "Mentions pairwise binary comparisons in preference datasets.",
          "refutation": "Pairwise preferences train a continuous scalar reward model; the failure stems from human epistemic limits and proxy optimization."
        }
      }
    },
    {
      "id": "ae-q50",
      "number": 50,
      "tier": "Expert",
      "topic": "Synthetic Synthesis: Alignment, Justice & Accountability",
      "sourceAnchor": "Cross-synthesis: Gabriel (2020), Russell (2019), Kleinberg et al. (2017), Floridi & Cowls (2019)",
      "stem": "Which synthesis accurately unifies the core lesson shared across Russell’s control theory, Kleinberg et al.’s fairness theorem, and Floridi & Cowls’s explicability principle?",
      "options": [
        "All AI ethical disputes reduce exclusively to hardware energy consumption",
        "Once models surpass 100 trillion parameters, statistical calibration automatically guarantees political legitimacy and corrigibility",
        "Moral responsibility should be transferred entirely from corporations to open-source neural weights via synthetic legal personhood",
        "Purely technical optimization cannot replace normative governance: uncertainty-aware design, explicit error-trade-off adjudication, and accountable human institutions remain indispensable"
      ],
      "correctIndex": 3,
      "correctExplanation": "Across AI safety, algorithmic fairness, and AI governance, formal limits prove that engineering cannot eliminate contested normative decisions: corrigibility demands deference to human uncertainty (Russell), fairness requires democratic choice among incompatible error rates (Kleinberg et al.), and deployment requires intelligible human accountability (Floridi & Cowls).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Single-Issue Reduction",
          "whyTempting": "Climate/compute cost is a genuine ethical concern.",
          "refutation": "Reducing fairness, alignment, and accountability to wattage erases the core conceptual problems of AI ethics."
        },
        "1": {
          "trapName": "Scale-Solves-Alignment Fallacy",
          "whyTempting": "Scaling laws solve many capability bottlenecks.",
          "refutation": "Scaling capability without alignment/governance magnifies specification gaming and fairness trade-offs rather than solving them."
        },
        "2": {
          "trapName": "Liability-Shield Trap",
          "whyTempting": "Echoes personhood proposals.",
          "refutation": "Bryson and Floridi & Cowls insist accountability must stay anchored in human and institutional stewards."
        }
      }
    }
  ]
};

export default suite;
