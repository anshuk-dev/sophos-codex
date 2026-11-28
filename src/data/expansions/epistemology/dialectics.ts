import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-foundations-architecture',
    title: 'Epistemic Architecture: From Cartesian Bedrock to Crossword Foundherentism & Infinitism',
    subfield: 'Justification & Epistemic Architecture',
    arcSummary:
      'Traces how responses to the Agrippan Trilemma evolve from infallible Cartesian foundationalism through Sellars’s critique of the Given, Modest Foundationalism, Coherentism, Haack’s Foundherentism, and Klein’s Infinitism.',
    synthesisTakeaway:
      'Architecture debates turn on avoiding both unmediated non-conceptual "Givenness" and frictionless coherentist isolation; Haack’s crossword model balances experiential clues with mutual belief coherence, while Klein tests whether non-repeating infinite reasons can sustain finite inquiry.',
    linkedConceptIds: [
      'agrippan-trilemma',
      'descartes-method-cogito-circle',
      'sellars-myth-of-given',
      'modest-foundationalism',
      'coherentism-vs-foundherentism',
      'klein-infinitism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Cartesian Infallible Foundationalism',
        thinkerOrText: 'René Descartes, Meditations I–II (1641)',
        claim:
          'To halt skeptical regress forever, non-basic empirical science must rest upon indubitable, infallible basic truths such as the Cogito.',
        transitionWhy:
          'Infallible foundations shrink to bare private moments, failing to support rich external-world knowledge without Arnauld’s Cartesian Circle.',
      },
      {
        stepNumber: 2,
        label: 'Dismantling the Myth of the Given',
        thinkerOrText: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956)',
        claim:
          'Bare, non-conceptual sensory episodes sit in the causal order, never the normative "space of reasons"—only conceptually articulated states can justify beliefs.',
        transitionWhy:
          'Appears to kill sense-datum foundationalism, pushing epistemology toward holistic coherentism or conceptually structured modest foundations.',
      },
      {
        stepNumber: 3,
        label: 'Pure Coherentism & The Isolation Objection',
        thinkerOrText: 'Laurence BonJour, The Structure of Empirical Knowledge (1985)',
        claim:
          'Justification is holistic mutual support across an agent’s belief system ("Neurath’s boat"), rejecting linear basic-belief hierarchies.',
        transitionWhy:
          'Pure coherence lacks world-contact (multiple incompatible coherent fairy tales!), forcing BonJour to add an "Observation Requirement" that reintroduces foundational pressure.',
      },
      {
        stepNumber: 4,
        label: 'Modest Fallible Foundationalism',
        thinkerOrText: 'William Alston, Robert Audi & Michael Huemer (1993–2001)',
        claim:
          'Basic beliefs require only immediate *prima facie*, defeasible justification (e.g., perceptual seemings) rather than Cartesian infallibility.',
        transitionWhy:
          'Handles fallibility cleanly yet faces worries over cognitive penetration and how mutual explanatory webs boost perceptual credibility.',
      },
      {
        stepNumber: 5,
        label: 'Haack’s Crossword Foundherentism',
        thinkerOrText: 'Susan Haack, Evidence and Inquiry (1993)',
        claim:
          'Combines causal-experiential evidence (crossword clues) with non-linear mutual coherence among beliefs (intersecting crossword entries).',
        transitionWhy:
          'Offers an ecumenical middle path—yet radical infinitists deny *any* stopping anchor can evade arbitrariness.',
      },
      {
        stepNumber: 6,
        label: 'Klein’s Dispositional Infinitism',
        thinkerOrText: 'Peter Klein, "Human Knowledge and the Infinite Regress of Reasons" (1999)',
        claim:
          'Every justified belief requires an infinite, non-repeating series of dispositionally available reasons, avoiding both circularity and arbitrary foundational stops.',
        transitionWhy:
          'Clarifies Agrippa’s infinite-regress horn, though critics press the "Inheritance Objection" asking where unconditional warrant enters an infinite chain.',
      },
    ],
  },
  {
    id: 'chain-internalism-externalism',
    title: 'Accessibilism, Process Reliabilism, Defeaters & The Bootstrapping Trap',
    subfield: 'Justification & Epistemic Architecture',
    arcSummary:
      'Follows the clash between internalist Evidentialism and externalist Reliabilism across the Clairvoyant, New Evil Demon, Generality, Defeater, and Bootstrapping counterexamples.',
    synthesisTakeaway:
      'Pure externalism explains naive perception yet struggles with subjective blamelessness and type-individuation; pure internalism honors subjective symmetry yet risks bootstrapping and anti-luminosity.',
    linkedConceptIds: [
      'process-reliabilism',
      'evidentialism-accessibilism',
      'generality-and-new-evil-demon',
      'bootstrapping-easy-knowledge',
      'pollock-defeasibility',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Goldman’s Process Reliabilism',
        thinkerOrText: 'Alvin Goldman, "What Is Justified Belief?" (1979)',
        claim:
          'Justification depends on objective truth-conduciveness of cognitive process types rather than internal reflective access.',
        transitionWhy:
          'Handles children and unreflective animals cleanly, but triggers internalist counterexamples where reliability diverges from subjective reason.',
      },
      {
        stepNumber: 2,
        label: 'Norman the Clairvoyant & New Evil Demon',
        thinkerOrText: 'Laurence BonJour (1985); Stewart Cohen (1984)',
        claim:
          'Unconsciously reliable clairvoyants lack subjective justification, whereas an Evil Demon’s deceived mental twin retains internal blameless justification despite 0% external reliability.',
        transitionWhy:
          'Forces reliabilists to add negative no-defeater clauses and distinguish weak (blameless) from strong (reliable) justification.',
      },
      {
        stepNumber: 3,
        label: 'The Generality Problem & Evidentialism',
        thinkerOrText: 'Earl Conee & Richard Feldman (1998, 2004)',
        claim:
          'Reliabilism lacks any principled rule choosing which broad or narrow process type individuates a token belief—supporting Mentalist Evidentialism instead.',
        transitionWhy:
          'Shifts focus to how propositional evidence links to doxastic basing and defeats.',
      },
      {
        stepNumber: 4,
        label: 'Pollock’s Defeasibility Architecture',
        thinkerOrText: 'John L. Pollock, Contemporary Theories of Knowledge (1986)',
        claim:
          'Prima facie reasons remain justified until struck by rebutting (evidence for ¬p) or undercutting (link-breaking) defeaters, or reinstated by defeater-defeaters.',
        transitionWhy:
          'Raises a critical threshold question: can unverified basic sources self-certify their own freedom from defeaters?',
      },
      {
        stepNumber: 5,
        label: 'Vogel & Cohen’s Bootstrapping / Easy Knowledge',
        thinkerOrText: 'Jonathan Vogel (2000); Stewart Cohen (2002)',
        claim:
          'If unverified reliable gauges (or perceptual dogmatism) yield immediate basic knowledge, simple induction or deduction illicitly certifies the gauge’s reliability without testing.',
        transitionWhy:
          'Drives contemporary epistemology toward Virtue Aptness, Hinge Epistemology, and Knowledge-First.',
      },
    ],
  },
  {
    id: 'chain-virtue-value',
    title: 'From Meno’s Statues to Swamping, Virtue Aptness & Understanding',
    subfield: 'Virtue & Knowledge-First Epistemology',
    arcSummary:
      'Traces the Epistemic Value turn from Plato’s Meno through the Swamping Problem against pure reliabilism to Sosa’s performance aptness, Greco’s credit theory, and Kvanvig’s Understanding.',
    synthesisTakeaway:
      'When truth alone holds final value, instrumental reliability gets swamped; virtue epistemologists restore value via credit-worthy agency ("true because competent"), while others relocate distinctive value to Understanding.',
    linkedConceptIds: [
      'plato-meno-theaetetus',
      'process-reliabilism',
      'epistemic-value-swamping',
      'sosa-virtue-epistemology',
      'virtue-responsibilism-vs-reliabilism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Plato’s Meno Value Puzzle',
        thinkerOrText: 'Plato, Meno 97a–98a',
        claim:
          'True opinion gets you to Larissa just as practically well as knowledge, yet knowledge is prized far more because an explanatory tether prevents truth from running away.',
        transitionWhy:
          'Leaves modern epistemology needing a non-metaphysical explanation of why knowledge beats mere lucky true belief.',
      },
      {
        stepNumber: 2,
        label: 'Veritistic Reliabilism & The Swamping Problem',
        thinkerOrText: 'Linda Zagzebski (2003); Richard Swinburne (1999)',
        claim:
          'If truth is the only intrinsic epistemic good and reliability is merely instrumental to truth, actual truth swamps reliability—like identical espressos from reliable vs. broken machines.',
        transitionWhy:
          'Refutes naive veritistic reliabilism on the Secondary Value Problem, pushing toward Virtue Epistemology.',
      },
      {
        stepNumber: 3,
        label: 'Virtue Aptness & Credit for True Belief',
        thinkerOrText: 'Ernest Sosa (2007); John Greco (2010)',
        claim:
          'Knowledge is cognitive *achievement*—accurate *because* adroit—which carries final, non-instrumental achievement value over mere lucky truth.',
        transitionWhy:
          'Debate splits over whether Fake Barn County destroys animal knowledge (Pritchard) or preserves animal while defeating reflective knowledge (Sosa).',
      },
      {
        stepNumber: 4,
        label: 'Virtue Responsibilism & Character Traits',
        thinkerOrText: 'Linda Zagzebski (1996); Jason Baehr (2011)',
        claim:
          'Genuine intellectual virtues require cultivated truth-loving character motivations (courage, humility, conscientiousness), not just reliable sub-personal eyesight.',
        transitionWhy:
          'Highlights rich inquiry virtues yet struggles with unreflective everyday perception, prompting bi-level or hybrid frameworks.',
      },
      {
        stepNumber: 5,
        label: 'The Turn to Holistic Understanding',
        thinkerOrText: 'Jonathan Kvanvig (2003); Duncan Pritchard (2010)',
        claim:
          'Even if propositional knowledge fails the Tertiary Value Problem or succumbs to Fake Barn luck, *understanding* ("grasping explanatory coherence") retains distinctive non-swamped value.',
        transitionWhy:
          'Bridges virtue epistemology with philosophy of science on scientific explanation and non-factive idealizations.',
      },
    ],
  },
  {
    id: 'chain-bayesian-formal',
    title: 'Bayesian Epistemology: From Dutch Books to Accuracy-First, Old Evidence & Sleeping Beauty',
    subfield: 'Formal & Bayesian Epistemology',
    arcSummary:
      'Maps the mathematical evolution of graded credence norms from Ramsey’s betting coherence to Lewis’s chance deference, van Fraassen’s reflection, Joyce’s truth-distance geometry, and centered-world anomalies.',
    synthesisTakeaway:
      'Formal epistemology grounds Kolmogorov coherence both pragmatically (Dutch Books) and purely epistemically (Brier Score accuracy-dominance), yet faces subtle breakdowns on old evidence, Reflection under amnesia, and self-locating Sleeping Beauty cases.',
    linkedConceptIds: [
      'bayesian-probabilism-dutch-book',
      'principal-and-reflection-principles',
      'old-evidence-and-grue',
      'accuracy-first-brier',
      'sleeping-beauty-problem',
      'lottery-and-preface-paradoxes',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Synchronic & Diachronic Dutch Books',
        thinkerOrText: 'Frank Ramsey (1926); Bruno de Finetti (1937); David Lewis (1999)',
        claim:
          'Avoiding sure financial loss across individually fair bets forces credences to obey the Kolmogorov axioms synchronically and Conditionalization diachronically.',
        transitionWhy:
          'Critics ask why avoiding clever bookmakers counts as an *epistemic* (truth-aimed) rather than merely *pragmatic* norm.',
      },
      {
        stepNumber: 2,
        label: 'Accuracy-First & Strictly Proper Scoring Rules',
        thinkerOrText: 'James Joyce (1998); Richard Pettigrew (2016)',
        claim:
          'Under strictly proper inaccuracy rules like the Brier score, any incoherent credence set is strictly farther from truth in *every* possible world than some coherent probabilistic alternative.',
        transitionWhy:
          'Vindicates Kolmogorov axioms purely epistemically, raising how formal priors connect to physical laws and future credences.',
      },
      {
        stepNumber: 3,
        label: 'Principal & Reflection Principles',
        thinkerOrText: 'David Lewis (1980); Bas van Fraassen (1984)',
        claim:
          'Rational credences defer both to known objective physical chances (barring inadmissible foreknowledge) and to one’s own anticipated rational future credences.',
        transitionWhy:
          'Tested severely when updating involves already-known historical facts or amnesia.',
      },
      {
        stepNumber: 4,
        label: 'Problem of Old Evidence & Grue Projection',
        thinkerOrText: 'Clark Glymour (1980); Nelson Goodman (1955)',
        claim:
          'Conditionalizing on known facts with P(E) = 1 yields zero confirmation boost, while Goodman’s Grue shows identical past observations confirm incompatible inductive projections.',
        transitionWhy:
          'Requires counterfactual priors, learning deductive entailments (Garber), and predicate entrenchment.',
      },
      {
        stepNumber: 5,
        label: 'Sleeping Beauty & Centered Self-Locating Updating',
        thinkerOrText: 'Adam Elga (2000) vs. David Lewis (2001)',
        claim:
          'Amnesia-induced centered uncertainty over Monday vs. Tuesday splits Bayesians into Thirders (P(Heads) = 1/3) and Halfers (P(Heads) = 1/2), breaking naive Reflection.',
        transitionWhy:
          'Reveals how indexical self-location alters Bayesian kinematics beyond uncentered world-propositions.',
      },
      {
        stepNumber: 6,
        label: 'Lockean Thresholds & Lottery/Preface Paradoxes',
        thinkerOrText: 'Henry Kyburg (1961); David Makinson (1965)',
        claim:
          'Any probability threshold < 1 for outright belief clashes with Conjunction Closure on fair lotteries and fallible books.',
        transitionWhy:
          'Separates continuous credence rationality from outright knowledge and assertion norms.',
      },
    ],
  },
  {
    id: 'chain-social-testimony-power',
    title: 'Social Epistemology: From Hume–Reid Testimony to Silencing, Standpoints & Echo Chambers',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    arcSummary:
      'Traces how epistemology moved beyond solitary Cartesian minds to study testimonial trust, structural epistemic injustice, speaker silencing, standpoint objectivity, and polarized information architectures.',
    synthesisTakeaway:
      'Human knowledge is irreducibly social; diagnosing failures therefore requires looking beyond individual bias to credibility economies, hermeneutical resources, safe uptake, and preemptive trust structures.',
    linkedConceptIds: [
      'testimonial-reductionism-antireductionism',
      'dotson-testimonial-silencing',
      'standpoint-epistemology',
      'echo-chambers-vs-bubbles',
      'epistemic-paternalism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Hume’s Testimonial Reductionism',
        thinkerOrText: 'David Hume, An Enquiry Concerning Human Understanding Sec. X (1748)',
        claim:
          'Trust in testimony is justified only inductively via prior personal correlation between speakers’ words and observed reality.',
        transitionWhy:
          'C. A. J. Coady shows individual verification covers too tiny a fraction of human knowledge—and presupposes testimony just to learn language.',
      },
      {
        stepNumber: 2,
        label: 'Reid’s Credulity & Anti-Reductionism',
        thinkerOrText: 'Thomas Reid (1764); C. A. J. Coady (1992); Jennifer Lackey (2008)',
        claim:
          'Testimony carries default non-inferential epistemic authority (Credulity + Veracity) absent defeaters, though Lackey adds speaker–hearer dual responsibility.',
        transitionWhy:
          'Default trust immediately exposes a systemic question: whose testimony receives unfair credibility deficits or structural suppression?',
      },
      {
        stepNumber: 3,
        label: 'Fricker’s Testimonial & Hermeneutical Injustice',
        thinkerOrText: 'Miranda Fricker, Epistemic Injustice (2007)',
        claim:
          'Identity prejudice deflates credibility unfairly (testimonial injustice), while gaps in collective interpretive concepts obscure marginalized harm (hermeneutical injustice).',
        transitionWhy:
          'Leads Kristie Dotson to uncover how injustice forces speakers themselves into coercive silence even when words exist.',
      },
      {
        stepNumber: 4,
        label: 'Dotson’s Quieting, Smothering & Contributory Injustice',
        thinkerOrText: 'Kristie Dotson (2011, 2012)',
        claim:
          'Audiences silence speakers by denying knower status (quieting), refusing available marginalized frameworks (contributory), or displaying incompetence that coerces self-truncation (smothering).',
        transitionWhy:
          'Prompts asking whether marginalized social location itself unlocks unique epistemic resources.',
      },
      {
        stepNumber: 5,
        label: 'Standpoint Theory & Strong Objectivity',
        thinkerOrText: 'Sandra Harding (1991); Patricia Hill Collins (1990); Donna Haraway (1988)',
        claim:
          'Critically achieved standpoints from marginalized positions reveal systemic power blind spots invisible from dominant locations ("strong objectivity").',
        transitionWhy:
          'In digital societies, however, partisan groups also weaponize group identity to shield falsehoods from outside correction.',
      },
      {
        stepNumber: 6,
        label: 'Bubbles, Echo Chambers & Epistemic Paternalism',
        thinkerOrText: 'C. Thi Nguyen (2020); Kristoffer Ahlstrom-Vij (2013)',
        claim:
          'Omissive epistemic bubbles collapse under new evidence, whereas echo chambers preemptively discredit outsiders—raising hard questions about justified institutional epistemic paternalism.',
        transitionWhy:
          'Connects individual epistemic virtue directly to institutional design and algorithmic ethics.',
      },
    ],
  },
  {
    id: 'chain-disagreement-higher-order',
    title: 'Peer Disagreement, Higher-Order Evidence & Epistemic Akrasia',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    arcSummary:
      'Follows how mutual disagreement among peers evolves into internal dilemmas over Higher-Order Evidence, Uniqueness vs. Permissivism, and whether rational agents can ever embrace Epistemic Akrasia.',
    synthesisTakeaway:
      'Disagreement isn’t merely social etiquette—it functions as higher-order evidence about our own reliability, pitting Enkrasia and Equal Weight against First-Order Evidential Fit and Permissivism.',
    linkedConceptIds: [
      'peer-disagreement',
      'epistemic-akrasia-hoe',
      'evidentialism-accessibilism',
      'intellectual-humility-epistemic-vices',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Epistemic Uniqueness & Peerhood',
        thinkerOrText: 'Richard Feldman, "Reasonable Religious Disagreements" (2007)',
        claim:
          'Given one total body of evidence E, at most one doxastic attitude toward p is fully rational—so two equally competent peers sharing E cannot both be fully reasonable when disagreeing.',
        transitionWhy:
          'Forces a choice: treat disagreement as compelling reason to conciliate, or deny Uniqueness.',
      },
      {
        stepNumber: 2,
        label: 'Equal Weight & The Independence Principle',
        thinkerOrText: 'Adam Elga (2007); David Christensen (2007)',
        claim:
          'Evaluating a peer’s reliability independently of the disputed reasoning mandates splitting confidence toward the midpoint (Conciliationism).',
        transitionWhy:
          'Invites both the Self-Defeat objection (philosophers disagree on Conciliationism!) and Thomas Kelly’s Total Evidence reply.',
      },
      {
        stepNumber: 3,
        label: 'Steadfastness, Total Evidence & Permissivism',
        thinkerOrText: 'Thomas Kelly (2010); Miriam Schoenfield (2014)',
        claim:
          'First-order evidence retains asymmetric pull when one party reasoned accurately, and Permissivism allows multiple rational weightings of shared evidence.',
        transitionWhy:
          'Sharpens into the broader Higher-Order Evidence puzzle even without a second person present.',
      },
      {
        stepNumber: 4,
        label: 'Higher-Order Evidence & Hypoxia Puzzles',
        thinkerOrText: 'David Christensen, "Higher-Order Evidence" (2010)',
        claim:
          'Evidence that your brain is hypoxic tells against trusting your proof *even while* your mathematical premises objectively entail the theorem.',
        transitionWhy:
          'Creates a direct collision between first-order logic and higher-order self-assessment.',
      },
      {
        stepNumber: 5,
        label: 'Enkrasia vs. Level-Splitting Akrasia',
        thinkerOrText: 'Sophie Horowitz (2014) vs. Maria Lasonen-Aarnio (2014)',
        claim:
          'Enkrasia forbids believing p while judging your evidence doesn’t justify p; Lasonen-Aarnio argues misleading HOE proves first-order knowledge and higher-order reasonableness can legitimately come apart.',
        transitionWhy:
          'Links directly to Williamson’s Anti-Luminosity: our access to what our own evidence supports is never perfectly transparent.',
      },
    ],
  },
  {
    id: 'chain-hinge-perception-norms',
    title: 'Perceptual Justification: Moore, Hinges, Dogmatism, Bayes & Disjunctivism',
    subfield: 'Perception, A Priori & Epistemic Norms',
    arcSummary:
      'Connects classical Moorean responses to skepticism with Wittgensteinian Hinge Epistemology, Pryor’s Dogmatism, Wright’s Transmission Failure, White’s Bayesian ceiling, and McDowell/Pritchard’s Disjunctivism.',
    synthesisTakeaway:
      'Every perceptual anti-skeptical move trades off simplicity against circularity: Dogmatism risks Bayesian incoherence, Hinges surrender evidential justification at the bedrock, and Disjunctivism reclaims direct factive access by rejecting the Highest Common Factor.',
    linkedConceptIds: [
      'moorean-dogmatism-transmission',
      'hinge-epistemology',
      'phenomenal-conservatism',
      'perceptual-justification-disjunctivism',
      'williamson-knowledge-first',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Moore’s Proof & Common Sense',
        thinkerOrText: 'G. E. Moore, "Proof of an External World" (1939)',
        claim:
          'Raising two hands proves external objects exist because ordinary perceptual certainty outweighs skeptical premises.',
        transitionWhy:
          'Critics immediately charge Moore’s visual premise begs the question against Cartesian dreaming/BIV hypotheses.',
      },
      {
        stepNumber: 2,
        label: 'Wittgenstein’s Hinges Against Moore',
        thinkerOrText: 'Ludwig Wittgenstein, On Certainty (1969)',
        claim:
          'Statements like "I have two hands" or "external things exist" are non-epistemic hinges framing doubt and testing—not hypotheses Moore can prove or know via evidence.',
        transitionWhy:
          'Pritchard and Wright refine hinges into non-belief commitments or strategic entitlements, while internalists seek direct perceptual warrant.',
      },
      {
        stepNumber: 3,
        label: 'Pryor’s Perceptual Dogmatism',
        thinkerOrText: 'James Pryor, "The Skeptic and the Dogmatist" (2000)',
        claim:
          'Visual experience immediately provides defeasible *prima facie* justification for "here is a hand" without needing prior justification for ¬BIV.',
        transitionWhy:
          'Crispin Wright and Roger White challenge whether immediate warrant can safely transmit to ¬BIV.',
      },
      {
        stepNumber: 4,
        label: 'Wright’s Transmission Failure & White’s Bayesian Critique',
        thinkerOrText: 'Crispin Wright (2004); Roger White, "Problems for Dogmatism" (2006)',
        claim:
          'Because visual hand-experience E is expected equally under H and BIV (P(E|H) = P(E|BIV) = 1), Bayes’ theorem forbids E from raising credence in ¬BIV or pushing P(H|E) above prior P(¬BIV).',
        transitionWhy:
          'Only works if veridical perceivers and BIVs share the exact same non-factive evidence E ("Highest Common Factor").',
      },
      {
        stepNumber: 5,
        label: 'Epistemological Disjunctivism',
        thinkerOrText: 'John McDowell (1982); Duncan Pritchard (2012)',
        claim:
          'Denies Highest Common Factor: in good perceptual cases, your reflectively accessible rational ground is factive ("I *see* that there is a hand"), giving distinct evidence absent in BIV worlds!',
        transitionWhy:
          'Synthesizes internalist reflective accessibility with factive externalist contact, though pressed by Williamson’s anti-luminosity and cognitive penetration worries.',
      },
      {
        stepNumber: 6,
        label: 'Cognitive Penetration & Etic Calibration',
        thinkerOrText: 'Susanna Siegel, "Cognitive Penetrability and Perceptual Justification" (2012)',
        claim:
          'If background fears or expectations infiltrate visual experience directly, seemings lose neutral epistemic independence—requiring etiological checks.',
        transitionWhy:
          'Brings perceptual epistemology back into dialogue with cognitive neuroscience and Cooperative Naturalism.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-dutch-book-ramsey',
    title: 'The Synchronic Dutch Book Argument for Probabilism',
    subfield: 'Formal & Bayesian Epistemology',
    proponent: 'Frank P. Ramsey & Bruno de Finetti',
    sourceWork: 'Frank P. Ramsey, "Truth and Probability" (1926); Bruno de Finetti, "Foresight" (1937)',
    premises: [
      'P1 (Betting Quotient Operationalization): An agent’s credence c(A) fixes the betting quotient at which she considers a wager paying $1 if A (and $0 otherwise) fair to either buy or sell at price $c(A).',
      'P2 (Additivity Violation): Suppose an agent violates Finite Additivity for mutually exclusive A and B—say c(A) + c(B) > c(A ∨ B) (or violates Non-Negativity / Normalization).',
      'P3 (Portfolio Construction): A bookie sells the agent $1 tickets on A at price c(A), on B at price c(B), and buys a $1 ticket on (A ∨ B) from the agent at price c(A ∨ B).',
    ],
    bridgeRule:
      'Linearity of fair bet valuation (Package Principle): any finite combination of individually fair bets remains mutually acceptable.',
    conclusion:
      'In every possible world (whether A holds, B holds, or neither holds), the payout balances out while the net price paid yields a guaranteed strict financial loss [c(A) + c(B) − c(A ∨ B)] > 0; hence rational credences must obey the Kolmogorov probability axioms.',
    steelmanVersion:
      'Rather than treating humans as casino gamblers, de Finetti’s Coherence Theorem exposes an internal valuation contradiction: valuing identical world-contingent payoffs at two inconsistent prices simultaneously.',
    classicObjection:
      'The Package Principle objection (Schick 1986; Maher) notes an agent with risk-aversion or non-linear utility for money may rationally judge bet X fair alone and bet Y fair alone without wanting the bundle (X + Y), and avoiding bookies is merely *pragmatic*, not *epistemic*.',
    counterReply:
      'David Christensen ("Clever Bookies and Coherent Beliefs", 1996) de-pragmatizes the argument into a purely *sanctioning* coherence norm—showing incoherence reveals internal evaluative defect even if no bookie exists, motivating Joyce’s purely alethic Accuracy-First proof.',
    seminarDebateMove:
      'Write a 3-row payout table on the whiteboard for `c(A)=0.4, c(B)=0.4, c(A∨B)=0.6` (incompatible A, B): show the agent pays `$0.20` net loss in *all three* possible states!',
    teachingAnalogy:
      'Like pricing a left shoe at $40, a right shoe at $40, and the identical pair at $60—anyone can buy the pair for $60 and sell you back the individual shoes for $80 guaranteed.',
  },
  {
    id: 'arg-joyce-accuracy-dominance',
    title: 'Joyce’s Nonpragmatic Accuracy-Dominance Argument for Probabilism',
    subfield: 'Formal & Bayesian Epistemology',
    proponent: 'James M. Joyce',
    sourceWork: 'James M. Joyce, "A Nonpragmatic Vindication of Probabilism" (Philosophy of Science, 1998)',
    premises: [
      'P1 (Epistemic Goal): The sole intrinsic epistemic aim of graded credences is accuracy—closeness to the actual indicator truth-values v(A) ∈ {0, 1} across propositions.',
      'P2 (Proper Scoring Constraints): Any legitimate measure of global inaccuracy I(c, v)—such as the squared-error Brier Score Σ (v(A) − c(A))^2—must satisfy Strict Propriety, Convexity, and Dominance norms.',
      'P3 (Geometric Projection Theorem): In Euclidean truth-value space, the set of coherent probability functions forms a closed convex polytope whose vertices are the logically possible binary truth-assignments.',
    ],
    bridgeRule:
      'Strict Dominance Principle: if credence function `c*` has strictly lower inaccuracy than c in *every* logically possible world, then holding c is epistemically irrational.',
    conclusion:
      'For any non-probabilistic credence function c violating Kolmogorov axioms, its orthogonal projection `c*` onto the probability polytope is strictly closer to truth in *every* possible world; thus rationality epistemically requires Probabilism.',
    steelmanVersion:
      'Even an agent who refuses all bets on moral grounds remains epistemically irrational if incoherent, because her credences needlessly sabotage pure truth-tracking geometry.',
    classicObjection:
      'Aaron Bronfman and Hájek object that dominance depends on choosing specific scoring rules (e.g., Brier score vs. absolute linear error |v − c|, which fails strict propriety) and does not single out which coherent credence function to pick.',
    counterReply:
      'Richard Pettigrew (*Accuracy and the Laws of Credence*, 2016) shows Strict Propriety + Continuity + Symmetry uniquely isolate Bregman divergences (including Brier score) as non-distorting truth measures.',
    seminarDebateMove:
      'Plot a 2D square with corners (1,0) and (0,1) for P vs. ¬P: show any point off the diagonal segment `x + y = 1` (say `(0.6, 0.6)`) projects straight onto `(0.5, 0.5)`, strictly reducing squared distance to BOTH `(1,0)` and `(0,1)`!',
    teachingAnalogy:
      'If two targets sit at the exact ends of a straight bridge, standing *off* the bridge makes you strictly farther from *both* targets simultaneously than stepping straight onto the bridge.',
  },
  {
    id: 'arg-goodman-new-riddle',
    title: 'Goodman’s New Riddle of Induction (Grue Paradox)',
    subfield: 'Formal & Bayesian Epistemology',
    proponent: 'Nelson Goodman',
    sourceWork: 'Nelson Goodman, Fact, Fiction, and Forecast (1955, Ch. 3)',
    premises: [
      'P1 (Definitional Stipulation): Define "grue" as applying to all things examined before future time t just in case they are green, OR not so examined just in case they are blue.',
      'P2 (Identical Observational Evidence): Every green emerald examined before time t satisfies BOTH "examined emerald is green" and "examined emerald is grue" with zero empirical difference.',
      'P3 (Equal Syntactic Form): "All emeralds are green" and "All emeralds are grue" share identical universal logical syntax (∀x (Ex → Gx)).',
    ],
    bridgeRule:
      'Purely formal/syntactic confirmation criteria (like Hempel’s Nicod criterion) must treat syntactically isomorphic generalizations confirmed by identical positive instances equally.',
    conclusion:
      'Purely formal inductive logic licenses incompatible predictions for emeralds examined after t (green vs. blue), proving inductive confirmability depends on *projectibility / predicate entrenchment* rather than formal syntax alone.',
    steelmanVersion:
      'Even if Hume’s Uniformity of Nature is granted unconditionally, "the future resembles the past" stays empty until we specify *in which predicates* (green vs. grue) nature remains uniform.',
    classicObjection:
      'Critics object that "grue" secretly contains a temporal index ("before t"), whereas "green" is pure and non-positional.',
    counterReply:
      'Goodman proves translational symmetry: starting from primitive predicates *grue* and *bleen*, *green* requires a temporal clause ("examined before t and grue, or not examined and bleen")—making "positional" purely relative to our entrenched vocabulary!',
    seminarDebateMove:
      'Immediately trap anyone who says "grue means the emerald turns blue at midnight t": clarify an unexamined emerald in a vault after t that was always blue is *grue* without changing color at all!',
    teachingAnalogy:
      'Two polynomial curves passing through the exact same 100 past data points yet shooting to +∞ and −∞ at x = 101: past data alone cannot pick the right curve without prior simplicity/entrenchment constraints.',
  },
  {
    id: 'arg-sellars-myth-given',
    title: 'Sellars’s Dilemma Against the Myth of the Given',
    subfield: 'Justification & Epistemic Architecture',
    proponent: 'Wilfrid Sellars',
    sourceWork: 'Wilfrid Sellars, "Empiricism and the Philosophy of Mind" (1956, §§1–38)',
    premises: [
      'P1 (Foundationalist Dual Desideratum): A "Given" basic sensory state S must simultaneously (a) owe nothing epistemically to prior concepts or beliefs (presuppositionless), and (b) epistemically justify perceptual beliefs.',
      'P2 (Dilemma Horn 1 — Non-Conceptual): If S has zero conceptual/propositional articulation (like a bare non-cognitive sensation or causal impulse), S belongs purely to the causal order ("space of causes") and lacks the logical structure needed to stand as a reason justifying p.',
      'P3 (Dilemma Horn 2 — Conceptual): If S does have propositional/conceptual content ("this looks red"), then S presupposes mastery of color concepts, standard observation conditions, and inferential norms—losing presuppositionless independence.',
    ],
    bridgeRule:
      'Epistemic justification is irreducibly normative and inferential ("placing a claim in the logical space of reasons").',
    conclusion:
      'No mental episode can satisfy both (a) and (b); therefore, classical sense-datum foundationalism resting on a non-conceptual "Given" is a myth.',
    steelmanVersion:
      'Sellars does not deny raw sensory impressions exist causally; he denies bare impressions can wear epistemic justification on their sleeve without conceptual articulation.',
    classicObjection:
      'Phenomenal Conservatives (Huemer) and Modest Foundationalists (Alston, Pryor) contend that non-doxastic perceptual *seemings* possess representational content without requiring full inferential mastery of "standard lighting" conditions.',
    counterReply:
      'Sellarsians (Brandom, McDowell) respond either that even "minimal" conceptual capacities already pervade adult perceptual receptivity (McDowell) or that pure reliability differs fundamentally from normative justification (Brandom).',
    seminarDebateMove:
      'Ask: "Can a parrot trained to squawk ‘red’ whenever a red light flashes thereby *know* the light is red?" When students say no, press what else is needed beyond causal accuracy—revealing Sellars’s "space of reasons"!',
    teachingAnalogy:
      'A barometer needle moving up *causes* a weather forecast on screen, yet only a meteorologist grasping the concept of atmospheric pressure can cite the needle as a *reason*.',
  },
  {
    id: 'arg-klein-infinitism',
    title: 'Klein’s Non-Repeating Infinite Regress Argument for Infinitism',
    subfield: 'Justification & Epistemic Architecture',
    proponent: 'Peter D. Klein',
    sourceWork: 'Peter D. Klein, "Human Knowledge and the Infinite Regress of Reasons" (Philosophical Perspectives, 1999)',
    premises: [
      'P1 (Principle of Avoiding Arbitrariness — PAA): For every belief B, if B is justified for S, there exists some further non-arbitrary reason R_1 available to S that speaks in favor of B.',
      'P2 (Principle of Avoiding Circularity — PAC): For any belief B in a justificatory chain, B cannot appear as a reason for itself (either directly or via a finite loop).',
      'P3 (Finite-Mind Compatibility): Availability requires only the *dispositional capacity* to articulate non-repeating reasons sequentially when prompted, not holding infinitely many occurrent thoughts simultaneously.',
    ],
    bridgeRule:
      'Together, PAA + PAC entail every justified belief stands at the head of an infinite, non-repeating series of dispositionally available reasons.',
    conclusion:
      'Foundationalism violates PAA (stopping arbitrarily) and Coherentism violates PAC (looping circularly), leaving Infinitism as the sole non-arbitrary, non-circular architecture.',
    steelmanVersion:
      'Just as we know infinitely many arithmetic facts (`2+1=3, 3+1=4...`) dispositionally without storing an infinite list explicitly in consciousness, finite minds can instantiate infinite justificatory capacity.',
    classicObjection:
      'The Inheritance / Generation Objection (Sosa, Turri, Bergmann): inferential chains only *transfer* justification from premises to conclusions; if there is no un-inferred foundational generator of positive justification anywhere in the infinite chain, zero unconditional justification ever enters the chain!',
    counterReply:
      'Klein proposes *emergent* justification: propositional justification arises progressively as an agent extends the chain deeply enough into unchallenged reasons, even if no finite stopping point is ultimate.',
    seminarDebateMove:
      'Grant Klein PAA + PAC temporarily, then drop a bucket-brigade analogy: passing water down an infinitely long line of empty buckets never puts water in the first bucket unless there’s a well somewhere!',
    teachingAnalogy:
      'Natural numbers under "+1": you don’t store infinity inside your skull to be justified in saying any number you name has a unique non-repeating successor.',
  },
  {
    id: 'arg-swamping-zagzebski',
    title: 'The Swamping Argument Against Pure Process Reliabilism',
    subfield: 'Virtue & Knowledge-First Epistemology',
    proponent: 'Linda Zagzebski (with Jonathan Kvanvig & Richard Swinburne)',
    sourceWork: 'Linda Zagzebski, "The Search for the Source of Epistemic Good" (Metaphilosophy, 2003); Jonathan Kvanvig (2003)',
    premises: [
      'P1 (Instrumentalism About Reliability): Pure veritistic reliabilism holds that true belief is the fundamental epistemic value, and reliable belief-forming processes have value *solely* as reliable means to producing true beliefs.',
      'P2 (Swamping Principle): If feature X is valuable *solely* as an efficient means to producing outcome Y, then once outcome Y is already present, an instance of Y produced by X has no greater total value than an identical instance of Y produced without X.',
      'P3 (Application): Therefore, a reliably produced true belief (which reliabilism identifies with knowledge) has no more epistemic value than an identical accidentally true belief!',
    ],
    bridgeRule:
      'Plato’s Meno Constraint: any adequate account of knowledge must explain why knowledge is more valuable than mere true belief.',
    conclusion:
      'Pure Process Reliabilism fails the Meno Value Problem because actual truth swamps instrumental reliability.',
    steelmanVersion:
      'Even in non-Gettier cases where reliable vision works normally, pure reliabilism cannot explain why we prize *knowing* over merely stumbling upon the identical truth.',
    classicObjection:
      'Goldman and Olsson argue reliability confers *conditional/modal* value: a reliable method makes it far more likely you will retain truth across future inquiries and counterevidence ("tethering" as in Meno!).',
    counterReply:
      'Zagzebski and Pritchard reply that forward-looking future utility still leaves a *currently held* true belief about an unrepeatable event no better than lucky guesswork—unless truth achieved *through* cognitive virtue carries intrinsic achievement value.',
    seminarDebateMove:
      'Ask the class: "Suppose two identical delicious cups of espresso sit side-by-side—one brewed by a $5,000 reliable machine, one accidentally brewed right by a broken machine. Would you pay extra for the first cup?"',
    teachingAnalogy:
      'The Reliable Espresso Machine: reliability raises the *probability* of great coffee beforehand, yet once the great cup sits in your hand, its origin adds zero flavor unless the barista’s *skill* itself counts as an achievement.',
  },
  {
    id: 'arg-stanley-williamson-know-how',
    title: 'Stanley & Williamson’s Intellectualist Reduction of Know-How',
    subfield: 'Virtue & Knowledge-First Epistemology',
    proponent: 'Jason Stanley & Timothy Williamson',
    sourceWork: 'Jason Stanley & Timothy Williamson, "Knowing How" (Journal of Philosophy, 2001)',
    premises: [
      'P1 (Uniform Syntax & Semantics): Across English and natural languages, "S knows how to φ" behaves identically to other embedded wh-knowledge constructions ("S knows who won", "S knows where to go"), denoting existential quantification over ways w: "for some way w, S knows that w is a way for S to φ".',
      'P2 (Ability Dissociation Counterexample): A master pianist who loses her fingers in an accident still *knows how* to play Chopin’s Nocturne despite lacking the physical ability to perform it; conversely, a lucky beginner might perform a trick without knowing how.',
      'P3 (Practical Mode of Presentation): Ryle’s infinite regress arises only if knowing-that requires explicit conscious proposition-recitation; grasping "w is a way to φ" under a tacit *practical mode of presentation* guides skilled action directly without prior contemplation.',
    ],
    bridgeRule:
      'If know-how has standard propositional truth-conditions plus a practical mode of presentation, anti-intellectualist dualism is redundant.',
    conclusion:
      'Knowing-how is a specialized species of propositional knowledge-that rather than a non-propositional behavioral disposition.',
    steelmanVersion:
      'By introducing "practical modes of presentation" (parallel to first-person indexicals "I am hungry" vs. third-person "JS is hungry"), Intellectualism preserves the rich phenomenology of embodied skill inside propositional semantics.',
    classicObjection:
      'Anti-intellectualists (Alva Noë, Hubert Dreyfus, Yuri Cath) argue "practical mode of presentation" either smuggles unreduced practical know-how back under a new label or fails cross-linguistic syntax tests (e.g., French *savoir faire* vs. *connaître*).',
    counterReply:
      'Carlotta Pavese and Stanley reply that practical representations function like motor-control programs or executable concepts—not conscious rules—preserving unified epistemology under Knowledge-First.',
    seminarDebateMove:
      'Use the *Injured Master Chef* or *Amputated Violinist* test immediately: nobody says the injured virtuoso forgot *how* to play—destroying simple "know-how = physical ability" definitions.',
    teachingAnalogy:
      'Knowing "today is Friday" isn’t a strange non-propositional state just because it moves you to act differently than knowing "December 4th is Friday"—it is propositional knowledge under a *temporal indexical mode* just as know-how uses a *practical mode*.',
  },
  {
    id: 'arg-elga-conciliationism',
    title: 'The Independence & Equal-Weight Argument for Conciliationism',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    proponent: 'Adam Elga & David Christensen',
    sourceWork: 'Adam Elga, "Reflection and Disagreement" (Noûs, 2007); David Christensen (2007)',
    premises: [
      'P1 (Antecedent Peer Calibration): Prior to learning each other’s conclusions on p, you rationally assess your colleague as an epistemic peer—equally well-informed, intelligent, and reliable on questions of type P.',
      'P2 (Symmetrical Disagreement): Upon comparing notes (e.g., restaurant bill math), you see she got $45 while you got $43.',
      'P3 (Independence Principle): In deciding how to weigh your peer’s contrary view, you must evaluate her reliability using reasons *independent* of the very disputed reasoning that led you to $43.',
    ],
    bridgeRule:
      'Treating "I got $43" as evidence that she must have erred violates Independence via circular self-bootstrapping.',
    conclusion:
      'Since you have no non-circular independent reason to think yourself more likely right than your peer right now, rationality requires giving equal weight to both estimates and splitting/lowering credence.',
    steelmanVersion:
      'Even when you happen to be the one who added correctly, dismissing an equally skilled peer *from the inside* without independent tie-breaking evidence is indistinguishable from arrogant question-begging.',
    classicObjection:
      'Self-Defeat & Total Evidence Objections (Thomas Kelly 2010; Alvin Plantinga): (1) Epistemologists themselves fiercely disagree over Conciliationism, so by its own rule Conciliationism demands suspending belief in Conciliationism! (2) First-order evidence E genuinely supports $43, not $45.',
    counterReply:
      'Christensen argues Conciliationism applies uniformly as a *normative ideal* even if agents don’t possess certain self-referential certainty about it, and Elga exempts self-undermining meta-principles only with narrow constraints ("partially self-trusting rules")—though Self-Defeat remains a deep live problem.',
    seminarDebateMove:
      'Put the Independence Principle to work on *one’s own track record*: ask "If you flipped roles and saw *she* got $43 and *you* got $45, would you suddenly call her brilliant and yourself sloppy?"',
    teachingAnalogy:
      'Two identical atomic watches calibrated identically yesterday show 2:00 PM vs. 2:05 PM today—assuming "my watch is right because I’m looking at it" is circular bootstrapping until a third clock checks both.',
  },
  {
    id: 'arg-coady-testimonial-antireduction',
    title: 'Coady’s Critique of Global Testimonial Reductionism',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    proponent: 'C. A. J. Coady (expanding Thomas Reid)',
    sourceWork: 'C. A. J. Coady, Testimony: A Philosophical Study (1992, Ch. 4); Thomas Reid (1764)',
    premises: [
      'P1 (Humean Reductionist Requirement): Global Reductionism claims a listener is justified in accepting testimonial report p only if she has *personally* observed a sufficiently broad inductive correlation between speakers’ utterances and independent non-testimonial facts.',
      'P2 (Empirical Scarcity): Nearly every core belief humans hold—birthdates, geography, medical science, history, even what words mean—rests on unverified testimony; each individual’s personally cross-checked sample is tiny and hopelessly unrepresentative.',
      'P3 (Linguistic Circularity): Worse, even checking whether a speaker’s report "Tokyo has 14 million residents" matches reality presupposes knowing the meanings of "Tokyo" and "million"—which can only be learned via trusting prior communal testimony!',
    ],
    bridgeRule:
      'An epistemic requirement that renders almost all ordinary scientific, historical, and everyday knowledge impossible (and presupposes what it seeks to prove) cannot govern testimonial justification.',
    conclusion:
      'Global Testimonial Reductionism fails; testimony must operate as an irreducible default epistemic source (Reidian Credulity) subject to defeaters.',
    steelmanVersion:
      'Reductionists cannot retreat to "just checking my childhood teachers" because our grasp of public language, calibration instruments, and social reliability norms was built atop testimonial trust from infancy.',
    classicObjection:
      'Local Reductionists (Elizabeth Fricker) reply that while infants rely on non-reductive trust, *mature adults* should trust testimony only when armed with positive background evidence of speaker sincerity and competence in that local domain.',
    counterReply:
      'Anti-reductionists and dualists (Lackey, Goldberg) note even mature adults routinely lack domain-specific track records for strangers giving street directions—requiring default presumption tempered by defeater sensitivity.',
    seminarDebateMove:
      'Ask everyone in the room to list three historical or scientific facts they genuinely *know* without ever having relied on anyone else’s testimony—watch the list hit near zero!',
    teachingAnalogy:
      'Trying to audit every human speaker solely from first-person sensory observation is like insisting on verifying every brick in a city’s bridges personally before walking out your front door.',
  },
  {
    id: 'arg-white-bayesian-dogmatism',
    title: 'Roger White’s Bayesian Refutation of Perceptual Dogmatism',
    subfield: 'Perception, A Priori & Epistemic Norms',
    proponent: 'Roger White',
    sourceWork: 'Roger White, "Problems for Dogmatism" (Philosophical Studies, 2006)',
    premises: [
      'P1 (Dogmatist Claim): James Pryor’s Perceptual Dogmatism holds that having visual hand-experience E immediately justifies believing H ("I have hands") and thereby lets you gain justification for ¬BIV ("I am not a handless Brain in a Vat") without prior anti-skeptical warrant.',
      'P2 (Skeptical Likelihood Symmetry): Visual experience E ("looks like hands") is guaranteed under BOTH normal reality and BIV deception: P(E | H) = 1 and P(E | BIV) = 1.',
      'P3 (Bayesian Probabilistic Ceiling): By Bayes’ Theorem, whenever P(E | ¬BIV) ≤ P(E | BIV) = 1, observing E *cannot raise* your probability for ¬BIV: P(¬BIV | E) ≤ P(¬BIV). Since H entails ¬BIV, P(H | E) ≤ P(¬BIV | E) ≤ P(¬BIV)!',
    ],
    bridgeRule:
      'Rational credence updating obeys Bayes’ Rule; an experience cannot push credence in H higher than your *prior* confidence in ¬BIV.',
    conclusion:
      'Either Perceptual Dogmatism violates Bayesian coherence, or perceptual experience E can justify H *only* when you already possess antecedent conservative warrant/confidence in ¬BIV.',
    steelmanVersion:
      'White grants that ordinary humans *do* gain knowledge via perception—precisely because we start with high conservative/entitled priors against BIV scenarios rather than dogmatically lifting ourselves from agnosticism!',
    classicObjection:
      'Pryor (and Silins / Kung) reply that Bayesian *credence* rules don’t capture qualitative non-Bayesian *justification*, or reject P2 via Disjunctivism (good-case evidence E_good = *seeing hands* does NOT occur in BIV worlds, breaking P(E|BIV)=1!).',
    counterReply:
      'White concedes Disjunctivism escapes P2 *only* by making evidence factive/externalist—forcing traditional internalist Dogmatists off Common-Factor ground.',
    seminarDebateMove:
      'Plug `P(¬BIV) = 0.5` and `P(E|H) = P(E|BIV) = 1` into Bayes’ formula live: watch students verify algebraically that `P(¬BIV | E)` cannot budge past `0.5`!',
    teachingAnalogy:
      'Hearing a knock that sounds identical whether delivered by a friend or an exact impersonator cannot by itself raise the probability it’s your friend rather than the impersonator.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-pramana-diagnostic',
    title: 'Nyāya–Buddhist Pramāṇa & Validity Audit Protocol',
    subfield: 'Classical & Pramana Epistemology',
    purpose:
      'A 5-phase comparative protocol for classifying Indian epistemic instruments (pramāṇa), locating conceptual mediation, testing intrinsic vs. extrinsic validity, and diagnosing perceptual error (khyātivāda).',
    steps: [
      {
        phase: '1. Pramāṇa Classification',
        operation:
          'Identify whether the cognition claims direct perception (pratyakṣa), inferential concomitance (anumāna via vyāpti), analogical identification (upamāna), or trustworthy speech (śabda/āptavākya), checking school acceptance (4 in Nyāya vs. 2 in Dignāga–Dharmakīrti).',
        edgeCaseFailure:
          'Treating testimony or upamāna as an independent pramāṇa inside a Dharmakīrti analysis where both reduce strictly to inference over general concepts.',
      },
      {
        phase: '2. Conceptuality & Structural Decomposition',
        operation:
          'Check whether the cognition is non-conceptual contact with a momentary particular (Dharmakīrti kalpanāpoḍha / svalakṣaṇa) or determinate qualificative judgment (Navya-Nyāya savikalpaka: viśeṣya-prakāra-saṃsarga).',
        edgeCaseFailure:
          'Applying truth/falsity labels (*pramā/apramā*) to Navya-Nyāya *nirvikalpaka* (non-qualificative) bare contact, which precedes predicative judgment.',
      },
      {
        phase: '3. Svataḥ vs. Parataḥ Validity Audit',
        operation:
          'Determine whether validity is presumed intrinsically unless defeated by causal defect/sublation (Mīmāṃsā svataḥ prāmāṇya) or tested extrinsically via inference from practical success (Nyāya parataḥ prāmāṇya in unfamiliar cases).',
        edgeCaseFailure:
          'Equating Nyāya’s practical test (*pravṛtti-samarthya*) with Jamesian pragmatism—success *evidences* realist correspondence rather than constituting truth.',
      },
      {
        phase: '4. Khyātivāda Error Diagnosis',
        operation:
          'If illusion occurs (shell mistaken for silver), classify the error mechanism: misattribution of a real qualifier to the wrong locus (Nyāya anyathākhyāti), non-discrimination between seeing and remembering (Prābhākara akhyāti), or indescribable superimposition (Advaita anirvacanīyakhyāti).',
        edgeCaseFailure:
          'Claiming Nyāya thinks illusory silver is wholly imaginary (*asat*); Nyāya insists the qualifier *silverness* is completely real elsewhere in the world!',
      },
      {
        phase: '5. Sublation & Defeater Resolution',
        operation:
          'Check for subsequent sublating cognition (*bādhaka*, e.g., touching the shimmering shell) or causal defects (*doṣa*, jaundice/dim light) to finalize *pramā* vs. *apramā* status.',
        edgeCaseFailure:
          'Failing to distinguish mere subjective doubt (*saṃśaya*) from positive error (*viparyaya/bhrama*) in Navya-Nyāya taxonomy.',
      },
    ],
    workedCase: {
      scenario:
        'A thirsty desert traveler spots shimmering waves ahead, judges "There is water ahead," walks toward it, and finds dry hot sand.',
      diagnosis:
        'Phase 1 identifies apparent visual *pratyakṣa*. Phase 2 decomposes the determinate judgment into qualificand *this shimmering patch* + qualifier *waterness* (failing Gaṅgeśa’s *tadvati tatprakārakatva*). Phase 3 highlights Nyāya’s killer argument against Mīmāṃsā *svataḥ*: the traveler initially doubted water vs. mirage, and failed action (*pravṛtti-visamvāda*) extrinsically exposes *aprāmāṇya*. Phase 4 diagnoses *anyathākhyāti* (real waterness misattributed to heated sand) vs. Prābhākara *akhyāti* (non-discrimination between perceived shimmer and remembered water).',
    },
    applyInDebateOrTeaching:
      'Use this 5-step audit whenever comparing Sanskrit epistemologies with Western theories—never reduce Indian traditions to mysticism when they operate with formal relational logic.',
  },
  {
    id: 'proto-architecture-audit',
    title: 'Epistemic Architecture, Givenness & Bootstrapping Audit Protocol',
    subfield: 'Justification & Epistemic Architecture',
    purpose:
      'A 5-phase operational method for auditing any theory of justification across structure (Agrippa), internal/external access, conceptual mediation, defeasibility, and circular self-certification.',
    steps: [
      {
        phase: '1. Orthogonal Structure–Access Mapping',
        operation:
          'Plot the view independently on Architecture (Foundationalism, Coherentism, Foundherentism, Infinitism) and Access (Accessibilist/Mentalist Internalism vs. Process Reliabilism Externalism).',
        edgeCaseFailure:
          'Assuming Process Reliabilism cannot be Foundationalist—Goldman’s reliable belief-independent perceptual processes ARE externalist basic beliefs!',
      },
      {
        phase: '2. Propositional vs. Doxastic Basing Check',
        operation:
          'Separate whether the subject merely possesses supporting evidence (propositional justification) from whether her actual belief causally/rationally relies on that evidence (doxastic justification).',
        edgeCaseFailure:
          'Crediting a biased detective with doxastic justification merely because solid forensic proof sits unread or unused in his case file.',
      },
      {
        phase: '3. Myth of the Given & Isolation Scan',
        operation:
          'For foundational views, test whether basic inputs illegally invoke non-conceptual "raw feels" in the space of reasons (Sellars); for coherentist views, test whether the web floats detached from sensory reality (Haack).',
        edgeCaseFailure:
          'Mistaking Huemer’s propositional *seemings* for bare non-conceptual sensations, or missing how BonJour’s 1985 Observation Requirement quietly reintroduces foundational pressure.',
      },
      {
        phase: '4. Generality, New Evil Demon & Defeater Audit',
        operation:
          'Run Cohen’s Evil Demon twin test, Conee–Feldman’s type-individuation accordion, and Pollock’s rebutting/undercutting/normative defeater checks.',
        edgeCaseFailure:
          'Concluding an undercutting defeater gives positive support for ¬p instead of merely neutralizing your ground E and mandating suspension.',
      },
      {
        phase: '5. Bootstrapping & Easy Knowledge Trap Test',
        operation:
          'Check whether basic first-order knowledge ("gauge reads F ∧ tank is F") permits illicit inductive self-certification ("gauge is reliable!") without independent calibration.',
        edgeCaseFailure:
          'Confusing Alston’s unavoidable global epistemic circularity for basic perception with Vogel’s illegitimate bootstrapping for unverified local instruments.',
      },
    ],
    workedCase: {
      scenario:
        'A pilot notices her cockpit fuel gauge reading "Full" (the gauge happens to be working reliably today, though she never verified it), concludes "Tank is Full", records 10 readings in her flight log, and induces "My fuel gauge is reliable."',
      diagnosis:
        'Phase 1 maps naive Process Reliabilism (Externalist Foundationalism). Phase 4 passes actual-world truth-tracking if typed as "reading this accurate gauge". Phase 5 triggers a red alarm: Vogel’s Bootstrapping! Even if first-order reliability grants basic knowledge at step 1, chaining conjunctions + induction lets an unchecked instrument certify itself—exposing why reliabilism needs anti-bootstrapping or higher-order tracking constraints.',
    },
    applyInDebateOrTeaching:
      'Run every proposed epistemology in seminar through all 5 filters sequentially—most views pass 3 and crack vividly on Phase 4 (New Evil Demon) or Phase 5 (Bootstrapping).',
  },
  {
    id: 'proto-bayesian-credence',
    title: 'Bayesian Credence, Scoring & Updating Diagnostic Protocol',
    subfield: 'Formal & Bayesian Epistemology',
    purpose:
      'A 5-phase quantitative and structural protocol for auditing formal probabilistic beliefs across coherence, proper accuracy scoring, chance/future deference, historical confirmation, and self-location.',
    steps: [
      {
        phase: '1. Kolmogorov Coherence & Dutch Book Audit',
        operation:
          'Check Non-Negativity (P ≥ 0), Normalization (P(⊤) = 1), and Finite Additivity across mutually exclusive alternatives; compute whether fair betting prices allow a synchronic sure-loss portfolio.',
        edgeCaseFailure:
          'Assuming probabilistic coherence guarantees factual truth or casino profit—a coherent agent with bad priors can still lose massively.',
      },
      {
        phase: '2. Alethic Dominance & Proper Scoring Check',
        operation:
          'Compute expected/actual inaccuracy under a strictly proper scoring rule (e.g., Brier Score (v − c)^2) to verify no coherent projection strictly accuracy-dominates the agent’s credences.',
        edgeCaseFailure:
          'Using improper linear absolute error |v − c|, which mathematically rewards dishonestly reporting extreme 0 or 1 credences rather than true uncertainties.',
      },
      {
        phase: '3. Chance & Reflection Deference Audit',
        operation:
          'Verify alignment with objective chances via Lewis’s Principal Principle (checking for inadmissible future crystal-ball info) and anticipated future credences via van Fraassen’s Reflection Principle (checking for future bias/amnesia).',
        edgeCaseFailure:
          'Applying Reflection blindly when an agent expects cognitive impairment (Ulysses getting drunk) or non-conditionalized amnesia (Sleeping Beauty).',
      },
      {
        phase: '4. Likelihood Ratio, Old Evidence & Grue Check',
        operation:
          'Compute Bayes’ update P(H|E) = P(E|H)P(H)/P(E); check whether P(E)=1 traps old evidence at zero confirmation (Glymour) and verify projected predicates are projectible/entrenched rather than "grue"-like.',
        edgeCaseFailure:
          'Thinking P(E|H) = 1 guarantees H confirms E even when P(E|¬H) = 1 too (remember White’s critique of Dogmatism!).',
      },
      {
        phase: '5. Centered-World & Binary Threshold Audit',
        operation:
          'Check whether indexical uncertainty ("what day is it?") splits Thirder vs. Halfer kinematics, and verify flat-out beliefs don’t trigger Kyburg’s Lottery or Makinson’s Preface contradictions.',
        edgeCaseFailure:
          'Forgetting that applying any Lockean threshold t < 1 + Conjunction Closure to N independent high-probability claims guarantees contradiction.',
      },
    ],
    workedCase: {
      scenario:
        'In 1915, Einstein already assigns credence 1.0 to the observed 43 arcseconds/century anomalous precession of Mercury’s perihelion (E), then derives from General Relativity (H) that E follows logically—while simultaneously evaluating a fair coin experiment with amnesia on Tuesday.',
      diagnosis:
        'Phase 4 immediately flags Glymour’s Problem of Old Evidence: because P(E) = 1 beforehand, naive Bayes gives P(H|E) = P(H) with zero confirmation! Resolving via Garber’s logical-learning update (updating on discovering H ⊢ E) restores massive confirmation. Meanwhile, Phase 5 on the amnesia coin toss flags Sleeping Beauty centered-world splitting (1/3 Thirder vs. 1/2 Halfer) where Reflection breaks cleanly due to memory wipe.',
    },
    applyInDebateOrTeaching:
      'Keep a pocket calculator or small truth-table handy: showing concrete numbers (`0.6 + 0.6 = 1.2` Dutch Book, Brier projections, and `P(E|H)=P(E|BIV)=1`) turns abstract formalism crystal clear.',
  },
  {
    id: 'proto-disagreement-hoe',
    title: 'Peer Disagreement & Higher-Order Evidence Resolution Protocol',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    purpose:
      'A 5-phase operational checklist for navigating peer disagreement, separating first-order logic from higher-order reliability evidence, and auditing akrasia vs. permissivism.',
    steps: [
      {
        phase: '1. Symmetry & Epistemic Peerhood Calibration',
        operation:
          'Verify whether both parties share roughly equal relevant evidence, time, sobriety, and track-record competence prior to the current dispute—or whether asymmetry makes one an expert/novice.',
        edgeCaseFailure:
          'Demoting an acknowledged peer retroactively *solely because* she arrived at a different answer on the disputed question (violating Elga’s Independence Principle).',
      },
      {
        phase: '2. First-Order vs. Higher-Order Evidence Partition',
        operation:
          'Separate first-order reasons bearing directly on p (e.g., lab data or proof steps) from higher-order evidence about your own cognitive performance (peer disagreement, fatigue, hypoxia drug).',
        edgeCaseFailure:
          'Treating misleading higher-order evidence as proving mathematical entailment failed rather than casting doubt on your *cognitive grasp* of the proof.',
      },
      {
        phase: '3. Conciliation vs. Total Evidence Weighing',
        operation:
          'Apply Equal Weight / Conciliationism (splitting confidence symmetrically) versus Kelly’s Total Evidence View (weighing both peer opinion and genuine objective force of first-order evidence) and check Permissivism.',
        edgeCaseFailure:
          'Misreading Conciliationism as total capitulation (adopting 100% of the peer’s view) rather than averaging/suspending symmetrically.',
      },
      {
        phase: '4. Enkrasia & Epistemic Akrasia Audit',
        operation:
          'Check whether maintaining first-order confidence while doubting your own epistemic competence triggers Epistemic Akrasia ("p, though my evidence doesn’t justify p"), testing Horowitz’s betting asymmetry vs. Lasonen-Aarnio’s level-splitting.',
        edgeCaseFailure:
          'Failing to distinguish *synchronic incoherence* (akrasia) from *diachronic rationality* when misleading higher-order reports threaten real knowledge.',
      },
      {
        phase: '5. Hinge & Deep Disagreement Check',
        operation:
          'Verify whether disagreement rests on shared evidential norms (standard peer disagreement) or clashes across incompatible foundational *hinges* / trust frameworks ("deep disagreement" in Fogelin/Pritchard/Nguyen).',
        edgeCaseFailure:
          'Prescribing simple Bayesian tip-splitting inside deep worldview clashes where parties reject each other’s basic background standards of evidence.',
      },
    ],
    workedCase: {
      scenario:
        'Two equally accomplished senior radiologists independently inspect the same chest CT scan. Dr. A reads it as benign; Dr. B reads it as malignant—just as Dr. A’s pager reveals she has been awake for 34 consecutive hours.',
      diagnosis:
        'Phase 1 establishes prior peerhood plus an added negative asymmetry against Dr. A. Phase 2 separates the scan pixels (first-order) from Dr. B’s disagreement + 34-hour sleep deprivation (strong higher-order evidence). Phase 3 shows both Conciliationism AND Total Evidence demand Dr. A markedly lower confidence (splitting further toward Dr. B given fatigue). Phase 4 warns Dr. A against holding steadfast "It’s definitely benign even though my exhausted brain probably misread the scan" (irrational epistemic akrasia).',
    },
    applyInDebateOrTeaching:
      'Notice how adding a sleep-deprivation cue breaks deadlocks cleanly: it clarifies why higher-order evidence exerts independent normative pressure beyond first-order perceptual appearances.',
  },
  {
    id: 'proto-social-epistemic-hygiene',
    title: 'Testimonial Justice, Silencing & Information-Environment Protocol',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    purpose:
      'A 5-phase social-epistemological protocol for diagnosing testimonial injustice, silencing practices, standpoint blind spots, bubble vs. echo-chamber pathology, and permissible epistemic paternalism.',
    steps: [
      {
        phase: '1. Credibility Economy & Reductionism Check',
        operation:
          'Assess testimonial trust along Reidian default Credulity vs. local defeaters, scanning whether identity prejudice is inflating or deflating the speaker’s credibility (Fricker’s testimonial injustice).',
        edgeCaseFailure:
          'Treating innocent factual disagreement or poor diction with genuine unreliability as identical to prejudicial identity-based credibility deficit.',
      },
      {
        phase: '2. Hermeneutical & Contributory Resource Audit',
        operation:
          'Check whether participants possess shared conceptual vocabulary to articulate lived harm (Fricker’s hermeneutical injustice) or whether dominant listeners refuse to learn *existing* marginalized concepts (Dotson’s contributory injustice).',
        edgeCaseFailure:
          'Assuming marginalized speakers lack concepts themselves when the real failure is dominant audiences refusing conceptual uptake.',
      },
      {
        phase: '3. Dotson Quieting vs. Smothering Scan',
        operation:
          'Check for audience refusal to recognize the speaker as a knower (testimonial quieting) and for strategic self-truncation induced by unsafe, incompetent audiences (testimonial smothering).',
        edgeCaseFailure:
          'Interpreting a speaker’s silence or brief answers as empty agreement when it actually reflects coerced *testimonial smothering*.',
      },
      {
        phase: '4. Bubble vs. Echo Chamber Topology Test',
        operation:
          'Diagnose whether insular beliefs result from passive omission of dissenting information (epistemic bubble) or active preemptive discrediting of outsiders turning rebuttal into confirmation (echo chamber).',
        edgeCaseFailure:
          'Flooding an echo chamber with hostile outsider fact-checks alone, triggering Nguyen’s disagreement-reinforcement backfire.',
      },
      {
        phase: '5. Standpoint Integration & Epistemic Paternalism Review',
        operation:
          'Incorporate critically achieved marginalized standpoints for *strong objectivity* (Harding), and evaluate any unconsented informational curation under Ahlstrom-Vij’s three paternalism criteria (accuracy gain, bias-mitigation, alignment with agent’s epistemic goals).',
        edgeCaseFailure:
          'Treating biological/social identity as conferring *automatic* infallibility instead of a critically achieved standpoint, or conflating self-serving censorship with epistemic paternalism.',
      },
    ],
    workedCase: {
      scenario:
        'Factory workers report persistent neurological symptoms from a new solvent at a corporate town hall. Management relies on an internal consultant echo chamber that dismisses academic toxicologists as "anti-industry activists," while temporary visa workers stay silent fearing retaliation and misinterpretation.',
      diagnosis:
        'Phase 1/3 detects testimonial quieting of hourly workers plus coerced *testimonial smothering* among vulnerable visa workers. Phase 2 checks whether an emerging occupational hazard lacks regulatory terminology (hermeneutical gap) or faces willful dismissal of worker-coined accounts (contributory injustice). Phase 4 diagnoses an *echo chamber* (active preemptive discrediting of outside toxicologists), demanding insider trust-building and anonymous independent reporting (benign epistemic paternalism under Phase 5) alongside standpoint-informed investigation.',
    },
    applyInDebateOrTeaching:
      'This protocol turns abstract social epistemology concepts into an actionable diagnostic checklist for institutions, journalism, peer review, and platform governance.',
  },
];

export const addedWisdom: string[] = [
  'Theaetetus Lesson: Courtroom persuasion proves true belief without logos falls short of knowledge—even when the jury guesses right.',
  'Mīmāṃsā vs. Nyāya: Svataḥ prāmāṇya grants default validity until defeated ("innocent until falsified"); Nyāya parataḥ prāmāṇya validates unfamiliar cognitions extrinsically via successful action.',
  'Dharmakīrti’s Razor: Pure perception (kalpanāpoḍha, abhrānta) touches unrepeatable particulars (svalakṣaṇa); the instant you name a "cow," conceptual apoha takes over.',
  'Gaṅgeśa’s Structural Truth: Tadvati tatprakāraka anubhava defines veridical experience without circularly invoking pramāṇa—and catches misattributed illusions cleanly.',
  'Khyātivāda Fork: Nyāya anyathākhyāti calls shell-silver a false relational synthesis; Prābhākara akhyāti calls it mere non-discrimination between seeing and remembering.',
  'Pyrrhonian Therapy: Unlike Academic skeptics who dogmatically deny knowledge, Pyrrhonians balance opposing arguments to isostheneia, triggering epochē and tranquil ataraxia.',
  'Descartes’s Escalation: Dreaming only casts doubt on sensory bodies—Descartes needs the Evil Demon specifically to doubt 2 + 3 = 5.',
  'Hume’s Modal Test: If its denial implies contradiction, it’s a Relation of Ideas; if its denial stays conceivable, it’s a Matter of Fact resting on Custom.',
  'Structure ≠ Access: Foundationalism vs. Coherentism concerns justificatory architecture; Internalism vs. Externalism concerns cognitive access—Goldman’s Reliabilism is Externalist Foundationalism.',
  'Sellars’s Space of Reasons: Bare non-conceptual sensations enter the causal order, never normative justification—you cannot build knowledge on an unconceptualized Given.',
  'Haack’s Crossword Foundherentism: Experience supplies vertical clues while intersecting beliefs supply horizontal coherence—neither pure foundational linearity nor floating coherentism.',
  'Klein’s Infinitism: Non-repeating dispositional reasons avoid arbitrary stops and circular loops—yet face the Inheritance challenge of generating unconditional warrant.',
  'Propositional vs. Doxastic: Having airtight evidence in your folder (propositional) doesn’t justify a belief formed purely out of prejudice (doxastic requires proper basing).',
  'Vogel’s Bootstrapping Warning: Unchecked basic reliability cannot certify itself inductively ("Gauge says F, Tank is F × 10 → Reliable gauge!") without smuggling easy knowledge.',
  'Dretske vs. Lewis on Painted Mules: Dretske drops Epistemic Closure; Lewis keeps Closure inside contexts while making knowledge elusive via the Rule of Attention.',
  'Wright vs. Pryor: Pryor keeps both Closure and Warrant Transmission on Moore’s Proof; Wright keeps Closure while blocking Transmission because visual evidence presupposes ¬BIV.',
  'Wittgenstein’s Hinges: Skeptical testing presupposes ungrounded hinges—trying to justify or doubt "I have hands" misreads the frame of inquiry as an empirical claim.',
  'Swamping Escapes: Truth swamps instrumental reliability (Espresso Machine); only achievement-credit (Sosa/Greco) or holistic Understanding (Kvanvig) retains unswamped value.',
  'Williamson’s Primacy Triad: Knowledge is prime (unanalyzable), sets the Evidence floor (E = K), and governs Assertion (KNA)—while Anti-Luminosity refutes Cartesian transparency.',
  'Ryle vs. Stanley–Williamson: Know-how isn’t bare physical ability (an injured pianist still knows how); intellectualists capture skill via propositional knowledge under a practical mode.',
  'Dutch Book vs. Brier Score: Dutch Books punish incoherence in the casino; Joyce’s strictly proper Brier Score proves incoherent credences sit strictly farther from truth in *every* world.',
  'Old Evidence & Grue: P(E) = 1 stalls standard Bayes until entailment-learning (Garber), while Goodman’s Grue shows identical past data confirms rival projections equally without entrenched kinds.',
  'Sleeping Beauty & Reflection: Self-locating amnesia splits Thirders (1/3) from Halfers (1/2) and exposes exactly where van Fraassen’s Reflection Principle breaks.',
  'Nguyen & Dotson Social Diagnostic: Bubbles omit voices (facts pop them); Echo Chambers preemptively discredit outsiders (facts backfire); Quieting denies knower status while Smothering coerces self-silence.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-classical-pramana',
    topic: 'Svataḥ vs. Parataḥ Prāmāṇya & Navya-Nyāya Truth',
    subfield: 'Classical & Pramana Epistemology',
    noviceExplanation:
      'Suppose you look across a sunlit beach and see a shiny flash. Mīmāṃsā philosophers say your perception starts out "innocent until proven guilty"—you are entitled to trust it automatically unless a flaw or contradiction appears. Nyāya philosophers say when in doubt, you test it by reaching out to check whether it behaves like real silver or a seashell!',
    expertDefense:
      'Kumārila defends *svataḥ prāmāṇya* in Ślokavārttika by blocking an epistemic regress: if C1 needed external validating cognition C2, C2 would need C3 ad infinitum. Gaṅgeśa counters in *Tattvacintāmaṇi* that intrinsic validity cannot explain phenomenal doubt (*saṃśaya*) in unfamiliar cases (*anabhyāsadaśā*), defending *parataḥ prāmāṇya* via practical correspondence (*pravṛtti-samarthya*) paired with his non-circular relational criterion *tadvati tatprakārakatva*.',
    socraticSequence: [
      'When you glance at your phone screen right now, do you first run a scientific experiment proving your eyes work before believing the time?',
      'Wait—what happens when you squint down a hot highway and see shimmering water: can you tell *from inside that cognition alone* whether it’s real water or a mirage?',
      'So how can we prevent infinite verification regresses *without* letting mirages declare themselves intrinsically valid?',
    ],
    memorableAnalogy:
      'Innocent Until Proven Guilty (Mīmāṃsā *svataḥ*) vs. Accredited Passport Check at the Gate (Nyāya *parataḥ*).',
    commonAudienceTrap:
      'Confusing Nyāya’s practical test (*pravṛtti-samarthya*) with Jamesian pragmatism ("true because useful"), when Nyāya uses action strictly to *detect* pre-existing objective correspondence.',
  },
  {
    id: 'script-justification-architecture',
    topic: 'Sellars’s Myth of the Given vs. Haack’s Foundherentism',
    subfield: 'Justification & Epistemic Architecture',
    noviceExplanation:
      'Classic foundationalists tried to anchor all knowledge on pure raw sensory flashes—like "I feel redness right now"—supposing sensations automatically prove claims. Sellars spotted the catch: a raw flash can *cause* you to blink, yet only something carrying concepts can act as a *reason*. Haack solves the puzzle by comparing knowledge to a crossword puzzle: clues (experience) and intersecting letters (coherence) work together.',
    expertDefense:
      'Sellars’s dilemma in "Empiricism and the Philosophy of Mind" forces any putative Given into either non-conceptual causal efficacy (incapable of logical justification in the space of reasons) or conceptual articulation (presupposing mastery of observation norms, failing presuppositionless givenness). Haack’s Foundherentism avoids both frictionless coherentism and linear foundationalism by separating causal experiential input from reciprocal evidential support.',
    socraticSequence: [
      'If a camera sensor detects 650nm red wavelengths, does the camera *know* or *justify* the proposition "The stoplight is red"?',
      'What has to be added to raw sensory impact so it can serve as a *reason* someone can cite, defend, or challenge?',
      'Once we reject infallible raw sense-data, must every belief float in an arbitrary coherent circle—or can sensory clues still constrain a crossword grid?',
    ],
    memorableAnalogy:
      'Crossword Puzzle (Haack): vertical clues represent empirical experience, while crossing letters enforce belief coherence.',
    commonAudienceTrap:
      'Assuming Sellars denies sensory experiences exist at all, or confusing *Foundationalism* (structure) with *Internalism* (access).',
  },
  {
    id: 'script-gettier-modal',
    topic: 'Intervening vs. Environmental Luck (Gettier vs. Fake Barns) & Safety vs. Sensitivity',
    subfield: 'Gettier, Luck & Modal Epistemology',
    noviceExplanation:
      'In classic Gettier cases, bad luck trips you up and unrelated good luck rescues the truth—like reading a broken clock at the exact minute it matches real time. In Fake Barn County, your vision works cleanly and you see the one genuine barn—yet 99 fake facades around you mean you could *easily* have been wrong one second later, failing Safety.',
    expertDefense:
      'Original Gettier cases fail No-False-Lemmas or causal accuracy (intervening double luck), whereas Carl Ginet’s Fake Barn County preserves an intact causal perceptual link and zero false lemmas while failing modal Safety ("in nearby worlds where S believes p via that basis, p holds"). Moreover, Safety preserves Epistemic Closure on ¬BIV (since BIV worlds are modally remote), whereas Nozick’s Sensitivity fails both BIV Closure and Kripke’s Red Barn conjunction elimination.',
    socraticSequence: [
      'If Henry stares directly at the sole genuine oak barn in daylight with zero hidden mirrors or false premises, what exactly went wrong with his belief?',
      'Notice the difference: if Henry *hadn’t* seen a barn, he would have seen a facade and *still* thought "barn" (unsafe)—now contrast that with Nozick’s question about whether you’d believe ¬BIV if you *were* a BIV!',
      'Why do counterfactual conditionals ("if it were false...") fail to match contrapositives ("if I believe it in nearby worlds...")?',
    ],
    memorableAnalogy:
      'Intervening luck breaks the bridge during your drive; environmental luck hides landmines one meter left and right of the intact bridge.',
    commonAudienceTrap:
      'Treating Safety and Sensitivity as logically equivalent contrapositives—subjunctive conditionals do NOT contrapose!',
  },
  {
    id: 'script-skepticism-hinges',
    topic: 'Hinges, Dogmatism, Warrant Transmission Failure & Contextualism',
    subfield: 'Skepticism, Closure & Contextualism',
    noviceExplanation:
      'G. E. Moore held up his hands and said "Here is a hand, so the external world exists!" Skeptics cried foul: using visual hand-experiences to rule out dreaming or Brain-in-a-Vat deception begs the question. Wittgenstein responded that "I have hands" isn’t a hypothesis you prove with evidence at all—it’s a fixed door hinge making ordinary measurements possible.',
    expertDefense:
      'Separating Closure from Warrant Transmission resolves the puzzle: Crispin Wright grants Epistemic Closure holds statically while arguing Moore’s proof exhibits *transmission failure*—confirmed formally by Roger White’s Bayesian proof showing P(E|H) = P(E|BIV) = 1 caps P(H|E) ≤ P(¬BIV). Meanwhile, Wittgenstein and Pritchard treat *über-hinge* commitments as arational non-belief frames outside evidential justification, avoiding closure violations cleanly.',
    socraticSequence: [
      'Can a courtroom witness use a blurry photo to prove "I am not hallucinating right now", even if "photo depicts real car" entails "I’m not hallucinating"?',
      'Does failing to *transmit* warrant across that specific deduction mean you don’t *know* you’re not hallucinating, or only that *this proof* couldn’t earn it?',
      'Could you even teach a child what "mistake" or "evidence" means if you started by doubting whether the physical world existed five minutes ago?',
    ],
    memorableAnalogy:
      'Testing whether a standard platinum meter stick really measures one meter using the stick itself—hinges set the game board rather than sitting inside it.',
    commonAudienceTrap:
      'Equating *Warrant Transmission Failure* (Wright) with *Epistemic Closure Failure* (Nozick/Dretske), or treating Wittgensteinian hinges as self-evident foundationalist premises.',
  },
  {
    id: 'script-virtue-knowledge-first',
    topic: 'Swamping Problem, Sosa’s AAA Aptness & Williamson’s E = K',
    subfield: 'Virtue & Knowledge-First Epistemology',
    noviceExplanation:
      'Plato asked why knowledge beats a lucky true guess. If reliability is just a tool for getting true beliefs—like an espresso machine—once you have a delicious true cup, the machine doesn’t make it taste better! Virtue epistemology answers: hitting a bullseye *because* of skill is an achievement with trophy value. Knowledge-First flips everything: don’t build knowledge out of belief + glue; start with Knowledge!',
    expertDefense:
      'Zagzebski’s Swamping Problem defeats pure veritistic reliabilism on Meno’s Secondary Value constraint. Sosa’s AAA framework (Accuracy because Adroit = Aptness) and Greco’s credit theory restore non-instrumental value via agency-explained success, while Kvanvig redirects tertiary value to holistic Understanding. Contrarily, Williamson (*Knowledge and Its Limits*) rejects JTB+X reductions altogether, proving knowledge is prime, non-luminous (via Margin-for-Error sorites), identical to total evidence (E = K), and constitutive of assertion (KNA).',
    socraticSequence: [
      'Suppose an amateur archer fires wildly and two opposing wind gusts blow her arrow straight into the bullseye—did she achieve the same epistemic success as a champion archer?',
      'Now look at the other direction: why do we automatically snap "You don’t *know* that!" when your friend flatly asserts "Your 1-in-a-million lottery ticket lost" before the drawing?',
      'If no non-trivial mental state—even being cold or having evidence—is always transparently knowable (Williamson’s anti-luminosity), what happens to internalist Cartesianism?',
    ],
    memorableAnalogy:
      'Espresso Machine (Swamping) + Skilled Archer (Sosa’s AAA Aptness) + Upside-Down Pyramid (Williamson’s Knowledge-First).',
    commonAudienceTrap:
      'Thinking Sosa denies *human* adult knowledge when he speaks of "animal knowledge", or forgetting Williamson denies the KK principle via anti-luminosity.',
  },
  {
    id: 'script-formal-bayesian',
    topic: 'Dutch Books, Joyce’s Brier Score, Old Evidence & Sleeping Beauty',
    subfield: 'Formal & Bayesian Epistemology',
    noviceExplanation:
      'Instead of only "believe / disbelieve", Bayesian epistemology tracks confidence from 0% to 100%. Why must those percentages obey probability math? Either because a clever bookie could otherwise drain your wallet guaranteed (Dutch Book), or—better yet—because James Joyce proved incoherent percentages sit strictly farther from truth in *every* possible world!',
    expertDefense:
      'Ramsey/de Finetti Dutch Books vindicate Kolmogorov axioms pragmatically, while Joyce (1998) provides a purely alethic Accuracy-Dominance theorem via strictly proper scoring rules (Brier Score). Yet Bayesian kinematics hits profound puzzles: Glymour’s Old Evidence stalls when P(E) = 1 (requiring Garber’s logical-entailment learning), Lewis’s Principal Principle bridges subjective credence to physical chance, and Elga’s Sleeping Beauty forces choosing between Thirder centered-worlds updating (1/3) and Lewis’s Halfer invariance (1/2).',
    socraticSequence: [
      'If you set 60% odds that it rains today AND 60% odds that it won’t rain today, what happens if I buy/sell both fair $1 tickets with you?',
      'Suppose you hate gambling and refuse all bets—can you still be irrational *purely as a truth-seeker* if your credences break probability math?',
      'Finally, if Einstein already knew Mercury’s strange orbit at 100% certainty before discovering General Relativity, how can `P(H | E) = P(H)P(E|H)/1` ever boost Relativity?',
    ],
    memorableAnalogy:
      'Pricing left and right shoes at $40 each while pricing the pair at $60 (Dutch Book) vs. standing off the straight bridge between two truth targets (Joyce’s Brier geometry).',
    commonAudienceTrap:
      'Believing Dutch Book coherence prevents losing money on contingent bets, or thinking Goodman’s "grue" means emeralds physically change color at time t.',
  },
  {
    id: 'script-social-testimony-disagreement',
    topic: 'Peer Disagreement, Dotson’s Silencing & Echo Chambers vs. Bubbles',
    subfield: 'Social Epistemology, Testimony & Disagreement',
    noviceExplanation:
      'Most of what we know comes from other people—so epistemology must ask both how we handle equally smart peers who disagree and how social structures break trust. An *epistemic bubble* simply leaves outside voices out, so adding missing facts pops it easily. An *echo chamber* trains insiders to distrust outsiders in advance, so outside facts actually make followers double down!',
    expertDefense:
      'Elga and Christensen’s Independence Principle drives Conciliationism in symmetric peer disagreement, opposed by Kelly’s Total Evidence View and the Self-Defeat puzzle. Beyond dyadic peers, Fricker’s testimonial/hermeneutical injustice and Dotson’s *testimonial quieting* (denying knower status) and *smothering* (coerced self-truncation) show how power distorts uptake, while C. Thi Nguyen distinguishes omissive bubbles from active disagreement-reinforcing echo chambers.',
    socraticSequence: [
      'If two equally skilled doctors read the same scan differently, can Doctor A dismiss Doctor B solely by saying "Well, I used my own brain and got Benign"?',
      'Why does introducing a verified counter-fact easily change minds inside a casual hobby forum (bubble), yet push members of a conspiracy group deeper into belief (echo chamber)?',
      'What’s the difference between not having the right cultural word for a workplace harm (Fricker) versus having the words ready yet staying quiet because the room will distort your speech (Dotson)?',
    ],
    memorableAnalogy:
      'Bubble = wearing noise-canceling headphones (tap on shoulder works); Echo Chamber = cult trained to believe anyone tapping your shoulder is a paid spy.',
    commonAudienceTrap:
      'Using "echo chamber" and "epistemic bubble" interchangeably, or treating Standpoint Epistemology as claiming marginalized identity guarantees automatic infallibility.',
  },
  {
    id: 'script-perception-apriori-norms',
    topic: 'Epistemic Akrasia, Higher-Order Evidence, Memory Generativism & Disjunctivism',
    subfield: 'Perception, A Priori & Epistemic Norms',
    noviceExplanation:
      'Imagine doing flawless fuel math on a flight, then seeing your oxygen-deprivation warning flash red! Your math on paper still supports "plenty of fuel", yet evidence *about* your foggy brain shouts "don’t trust your math!" Meanwhile, Disjunctivism says real seeing isn’t just an identical movie inside the mind—it connects you directly to real facts.',
    expertDefense:
      'Higher-Order Evidence cases (Christensen, Horowitz, Lasonen-Aarnio) pit Enkrasia (level-bridging alignment of belief with higher-order self-assessment) against first-order evidential logic. Parallel normative questions reshape Memory (Lackey’s defeater-removal Generativism defeating strict Preservationism), A Priori justification (Kripke separating necessity from apriority; BonJour defeating pure empiricism), and Perception (McDowell/Pritchard rejecting Highest Common Factor via factive accessible reasons, checked by Siegel’s cognitive penetration worries).',
    socraticSequence: [
      'If you calculated `17 × 24 = 408` accurately, yet a trustworthy doctor warns she slipped you a subtle math-impairing sedative, should you still bet your life on 408?',
      'If you saw a car accident reliably yesterday while wrongly suspecting you were drugged, and today you recall the scene cleanly after realizing you weren’t drugged, did memory *create* brand-new justification?',
      'Why did Jaegwon Kim accuse Quine’s "Epistemology Naturalized" of changing the subject rather than answering traditional epistemology?',
    ],
    memorableAnalogy:
      'Hypoxic Pilot reading spotless paper math through a flashing impairment alarm (HOE / Akrasia) vs. Real Currency vs. Indistinguishable Counterfeit (Disjunctivism).',
    commonAudienceTrap:
      'Thinking Epistemic Akrasia means forgetting facts, or assuming Memory Preservationism survives defeater-removal counterexamples.',
  },
];
