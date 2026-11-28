import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-intrinsic-final-unpacking',
    title: 'Unpacking Moore’s Monolith: From Intrinsic Isolation to Conditional Final Value',
    subfield: SF.TAXONOMY,
    arcSummary:
      'Traces how 20th-century analytic axiology disassembled Moore’s single notion of "intrinsic value" into orthogonal grounding, relationality, and conditionality axes.',
    synthesisTakeaway:
      'Value borne for its own sake (final) need not supervene solely on internal non-relational properties (intrinsic) or hold unconditionally in every empty universe.',
    linkedConceptIds: [
      'korsgaard-two-distinctions',
      'moore-intrinsic-nature-supervenience',
      'lewis-inherent-contributory-value',
      'kagan-conditional-final-value',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Non-Natural Supervenience & Isolation',
        thinkerOrText: 'G. E. Moore, Principia Ethica (1903) & "Conception of Intrinsic Value" (1922)',
        claim:
          'Intrinsic value supervenes with unconditional necessity solely on a thing’s internal, non-relational nature, tested in an empty universe.',
        transitionWhy:
          'Left no explicit category for valuable physical objects or relational historical significance.',
      },
      {
        stepNumber: 2,
        label: 'Inherent & Contributory Partition',
        thinkerOrText: 'C. I. Lewis, Analysis of Knowledge and Valuation (1946)',
        claim:
          'Restricts strict intrinsic value to direct experiences while assigning artworks "inherent value" and organic parts "contributory value."',
        transitionWhy:
          'Separates the physical object’s objective capacity from the viewer’s mental realization.',
      },
      {
        stepNumber: 3,
        label: 'Orthogonalizing Source & Role',
        thinkerOrText: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983)',
        claim:
          'Separates intrinsic/extrinsic (where value comes from) from final/instrumental (how we value an item), opening space for extrinsic final goods.',
        transitionWhy:
          'Showed Kantian unconditional ends differ from Moorean non-relational isolation.',
      },
      {
        stepNumber: 4,
        label: 'Conditional Final Value',
        thinkerOrText: 'Shelly Kagan, "Rethinking Intrinsic Value" (1998)',
        claim:
          'Shows culinary skill or rare craft can be valued for its own sake conditionally upon background context—even while serving instrumental activities.',
        transitionWhy:
          'Further decoupled finality from context-free unconditionality.',
      },
      {
        stepNumber: 5,
        label: 'Relational Historical Finality',
        thinkerOrText: 'W. Rabinowicz & T. Rønnow-Rasmussen, "A Distinction in Value" (2000)',
        claim:
          'Concrete objects like Napoleon’s hat possess final worth strictly via external historical relations, resisting supervenience on internal properties alone.',
        transitionWhy:
          'Completed the liberation of final value from Moore’s isolation test.',
      },
    ],
  },
  {
    id: 'chain-attributive-vs-simpliciter',
    title: 'Is Anything "Good Simpliciter"? The Attributivist Challenge',
    subfield: SF.TAXONOMY,
    arcSummary:
      'Follows the grammar-and-metaphysics clash over whether "good" names an absolute property of states of affairs or always qualifies kinds and beneficiaries.',
    synthesisTakeaway:
      'Semantic attributivism defeats naive Moorean metaphysics for artifacts and skills, yet fitting-attitude defenders recover univocal "ethical goodness" for states of affairs.',
    linkedConceptIds: [
      'geach-thomson-attributive-good',
      'moore-open-question-nonnaturalism',
      'zimmerman-basic-intrinsic-value',
      'kraut-developmentalism-flourishing',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Absolute Property of Worlds',
        thinkerOrText: 'G. E. Moore, Principia Ethica (1903)',
        claim:
          'Treats "good" as an absolute, unanalyzable predicate ("that pleasure exists is good") true of states of affairs full stop.',
        transitionWhy:
          'Presupposed "good" functions logically like a simple predicative property.',
      },
      {
        stepNumber: 2,
        label: 'Logically Attributive Grammar',
        thinkerOrText: 'Peter Geach, "Good and Evil" (1956)',
        claim:
          '"Good" is attributive ("good thief" != "good & thief"), so standards of goodness always attach to the kind-noun F.',
        transitionWhy:
          'Cast doubt on whether any coherent subjectless "goodness" exists outside kind standards.',
      },
      {
        stepNumber: 3,
        label: 'Natural Goodness in Life-Forms',
        thinkerOrText: 'Philippa Foot, Natural Goodness (2001)',
        claim:
          'Grounds human moral goodness in Aristotelian species-characteristic evaluations ("good oak roots," "good human practical reason").',
        transitionWhy:
          'Anchored Geachian attributivism inside biological/teleological normativity.',
      },
      {
        stepNumber: 4,
        label: 'Goodness-in-a-Way Eliminativism',
        thinkerOrText: 'Judith Jarvis Thomson, Normativity (2008)',
        claim:
          'Declares "good simpliciter" meaningless: all true goodness reduces to ways of being good (good at, useful for, good for X, just).',
        transitionWhy:
          'Threatened the very coherence of classical consequentialism ("maximize the good").',
      },
      {
        stepNumber: 5,
        label: 'Univocal Favorability Defense',
        thinkerOrText: 'Michael J. Zimmerman (2001) & Roger Crisp (2006)',
        claim:
          'Defends "ethically/intrinsically good" via Brentanian fittingness: "worthy of impartial favoring for its own sake" applies cleanly to states of affairs.',
        transitionWhy:
          'Restored non-attributive evaluation on normativist rather than linguistic-predicative grounds.',
      },
    ],
  },
  {
    id: 'chain-organic-unity-formalism',
    title: 'From Moorean Organic Unities to Formal Recursive & Basic-State Axiology',
    subfield: SF.FORMAL,
    arcSummary:
      'Tracks how philosophers tamed holistic non-additivity into formal systems of preference, defeat, recursive attitudes, and basic value bearers.',
    synthesisTakeaway:
      'Axiological wholes violate naive arithmetic, forcing formalists either to isolate basic structural bearers (Zimmerman), track defeat (Chisholm), or push holism into recursive attitudes (Hurka).',
    linkedConceptIds: [
      'moore-organic-unities',
      'ross-pluralistic-intrinsic-goods',
      'chisholm-defeat-and-intensification',
      'hurka-recursive-virtue-vice',
      'zimmerman-basic-intrinsic-value',
      'carlson-additive-separability-limits',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Organic Unity Principle',
        thinkerOrText: 'G. E. Moore, Principia Ethica §18 (1903)',
        claim:
          'The value of consciousness-of-beauty vastly exceeds bare consciousness + unperceived beauty; whole value != sum of parts.',
        transitionWhy:
          'Established non-additivity without offering a formal calculus for composition.',
      },
      {
        stepNumber: 2,
        label: 'Desert Proportionment as Relational Good',
        thinkerOrText: 'W. D. Ross, The Right and the Good (1930)',
        claim:
          'Recognizes pleasure apportioned to virtue as an irreducible relational intrinsic good alongside virtue, knowledge, and pleasure.',
        transitionWhy:
          'Showed holistic relations across distinct facts carry genuine intrinsic worth.',
      },
      {
        stepNumber: 3,
        label: 'Formal Defeat & Intensification',
        thinkerOrText: 'Roderick Chisholm, Brentano and Intrinsic Value (1986)',
        claim:
          'Formalizes Brentanian organic unities by distinguishing balancing off, enhancement, and defeat (good pleasure worsening cruel states).',
        transitionWhy:
          'Gave precise state-of-affairs criteria for holistic value inversion.',
      },
      {
        stepNumber: 4,
        label: 'Recursive Virtue Calculus',
        thinkerOrText: 'Thomas Hurka, Virtue, Vice, and Value (2001)',
        claim:
          'Models higher-order moral values recursively (loving good = virtuous good; enjoying evil = vicious evil), avoiding sign-flipping base goods.',
        transitionWhy:
          'Showed additive summation survives if higher-order attitudes become distinct bearers.',
      },
      {
        stepNumber: 5,
        label: 'Basic Bearers & Separability Boundaries',
        thinkerOrText: 'Michael Zimmerman (2001) & Erik Carlson (2010)',
        claim:
          'Eliminates infinite double-counting via minimal basic intrinsic value states and proves when outcome re-individuation preserves separability.',
        transitionWhy:
          'Turned Moore’s intuitive holism into rigorous formal value logic.',
      },
    ],
  },
  {
    id: 'chain-wkr-and-beyond',
    title: 'The Normative Turn & Its Paradoxes: From Brentano through WKR to No Good Fit',
    subfield: SF.FA,
    arcSummary:
      'Maps the rise of fitting-attitude and buck-passing theories alongside their toughest technical obstacles: the Evil Demon, circularity, self-defeating worlds, and perceptual realism.',
    synthesisTakeaway:
      'Analyzing value via fitting reasons avoids Moorean metaphysics only if theorists isolate non-circular object-given reasons and externalize the evaluation standpoint.',
    linkedConceptIds: [
      'brentano-richtige-liebe-vorziehen',
      'fitting-attitude-buck-passing',
      'wrong-kind-of-reasons',
      'object-given-vs-state-given-reasons',
      'bykvist-no-good-fit-puzzle',
      'oddie-desire-value-realism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Correct Intentional Love',
        thinkerOrText: 'Franz Brentano, Origin of Our Knowledge (1889)',
        claim:
          'Goodness equals being worthy of love characterized as internally right/evident (*richtige Liebe*).',
        transitionWhy:
          'Initiated the reduction of value properties to warranted attitudes.',
      },
      {
        stepNumber: 2,
        label: 'Reasons-First Buck-Passing',
        thinkerOrText: 'T. M. Scanlon, What We Owe to Each Other (1998)',
        claim:
          'Goodness adds no fourth reason; it is the formal second-order property of possessing first-order features giving reasons to favor.',
        transitionWhy:
          'Broadened FA beyond emotion to universal practical reasons.',
      },
      {
        stepNumber: 3,
        label: 'The Strike of the Evil Demon',
        thinkerOrText: 'W. Rabinowicz & T. Rønnow-Rasmussen (2004)',
        claim:
          'A demon’s threat supplies decisive reason to admire a saucer of mud without making mud valuable.',
        transitionWhy:
          'Exposed a fatal equivocation over which reasons count as value-constituting.',
      },
      {
        stepNumber: 4,
        label: 'Object-Given vs. State-Given Solutions',
        thinkerOrText: 'Pamela Hieronymi (2005) & Mark Schroeder',
        claim:
          'Separates attitude-constitutive/object-given reasons from extrinsic incentive reasons without appealing circularly to value.',
        transitionWhy:
          'Rescued FA from the demon while still presuming valuers exist inside evaluated worlds.',
      },
      {
        stepNumber: 5,
        label: 'Self-Defeating Worlds ("No Good Fit")',
        thinkerOrText: 'Krister Bykvist, "No Good Fit" (2009)',
        claim:
          'States like "no conscious valuers exist" forbid attitudes inside the state itself, forcing FA to anchor fittingness from an external standpoint.',
        transitionWhy:
          'Prompted counter-reactions defending robust value realism.',
      },
      {
        stepNumber: 6,
        label: 'Realist Counter-Reversal',
        thinkerOrText: 'Graham Oddie (2005) & Roger Crisp (2006)',
        claim:
          'Reverses the arrow: first-order goodness explains why desires appear as fallible value-perceptions and why features merit favoring.',
        transitionWhy:
          'Keeps the debate between FA normativism and robust realism genuinely alive.',
      },
    ],
  },
  {
    id: 'chain-prudential-welfare-evolution',
    title: 'What Makes a Life Go Well? From Ancient Flourishing to Narrative Authenticity',
    subfield: SF.WELLBEING,
    arcSummary:
      'Traces theories of prudential well-being from classical perfectionism and static pleasure through modern experience-machine challenges to authentic, caring, and narrative models.',
    synthesisTakeaway:
      'Purely internal mental states miss agency and truth, unfiltered desires fall to adaptive indoctrination, and purely objective checklists risk alienating the subject—driving modern hybrid theories.',
    linkedConceptIds: [
      'aristotle-eudaimonia-teleion-autarkes',
      'epicurus-katastematic-hedonism',
      'mill-crisp-qualitative-hedonic-tone',
      'nozick-parfit-welfare-triad',
      'feldman-desert-adjusted-hedonism',
      'sumner-authentic-happiness',
      'velleman-narrative-shape-well-being',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Virtuous Activity & Katastematic Peace',
        thinkerOrText: 'Aristotle (EN I) vs. Epicurus (Letter to Menoeceus)',
        claim:
          'Aristotle grounds flourishing in active rational excellence (*eudaimonia*); Epicurus grounds it in static tranquility (*aponia + ataraxia*).',
        transitionWhy:
          'Set the lasting divide between perfectionist functioning and hedonic experience.',
      },
      {
        stepNumber: 2,
        label: 'Qualitative Hierarchy & Hedonic Tone',
        thinkerOrText: 'J. S. Mill (1861) & Roger Crisp (2006)',
        claim:
          'Replaces uniform Benthamite pleasure-scoops with competent-judge quality rankings and a shared determinable "hedonic tone."',
        transitionWhy:
          'Defended hedonism internally yet remained vulnerable to reality-detachment objections.',
      },
      {
        stepNumber: 3,
        label: 'The Experience Machine Break',
        thinkerOrText: 'Robert Nozick (1974) & Derek Parfit (1984, App. I)',
        claim:
          'Refusal to plug into lifelong virtual bliss demonstrates humans prize agency, authenticity, and reality contact beyond inner sensations.',
        transitionWhy:
          'Motivated desire-satisfaction, objective list, and modified attitudinal models.',
      },
      {
        stepNumber: 4,
        label: 'Truth- & Desert-Adjusted Attitudinal Pleasure',
        thinkerOrText: 'Fred Feldman, Pleasure and the Good Life (2004)',
        claim:
          'Replaces raw thrills with propositional "being pleased that p," adjusted downward for false virtual states or undeserved cruelty.',
        transitionWhy:
          'Kept pleasure as sole bearer while absorbing reality and moral filters.',
      },
      {
        stepNumber: 5,
        label: 'Authentic Endorsement & Rational Care',
        thinkerOrText: 'L. W. Sumner (1996) & Stephen Darwall (2002)',
        claim:
          'Sumner requires informed, autonomous life-satisfaction; Darwall ties welfare to what rational sympathetic care wants for a person.',
        transitionWhy:
          'Reconciled subjective resonance with anti-delusion safeguards.',
      },
      {
        stepNumber: 6,
        label: 'Diachronic Narrative Shape',
        thinkerOrText: 'J. David Velleman, "Well-Being and Time" (1991)',
        claim:
          'Lifetime well-being tracks ascending narrative arcs where later triumphs redeem early struggle—breaking additive momentary integration.',
        transitionWhy:
          'Extended prudential axiology from instantaneous states to whole life stories.',
      },
    ],
  },
  {
    id: 'chain-population-paradox-arc',
    title: 'The Population Impossibility Cascade: From Totalism to Arrhenius',
    subfield: SF.POPULATION,
    arcSummary:
      'Walks step by step through every major proposal in variable-population axiology and why each collides with a crisp counterexample or mathematical impossibility theorem.',
    synthesisTakeaway:
      'No complete, transitive population ordering satisfies Dominance, Quality, Non-Repugnance, and Non-Sadism simultaneously—leaving only principled compromise.',
    linkedConceptIds: [
      'total-vs-average-utilitarianism',
      'parfit-population-axiology',
      'parfit-non-identity-problem',
      'blackorby-critical-level-utilitarianism',
      'broome-greediness-of-neutrality',
      'arrhenius-population-impossibility',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Total Summation',
        thinkerOrText: 'Henry Sidgwick, Methods of Ethics IV.1 (1907)',
        claim:
          'Distinguishes maximizing total vs. average happiness once population size becomes variable.',
        transitionWhy:
          'Forced the choice between scale-indifferent totals and mean quality.',
      },
      {
        stepNumber: 2,
        label: 'Repugnant Conclusion & Mere Addition',
        thinkerOrText: 'Derek Parfit, Reasons and Persons Chs. 16–19 (1984)',
        claim:
          'Shows Totalism entails barely-worth-living Population Z beating elite Population A, while person-affecting ethics stalls on Non-Identity.',
        transitionWhy:
          'Sent axiologists hunting for thresholds and neutrality ranges.',
      },
      {
        stepNumber: 3,
        label: 'Average Utilitarianism Collapse',
        thinkerOrText: 'Post-Parfit Population Debates',
        claim:
          'Maximizing mean utility avoids Population Z but condemns adding ecstatic +90 lives to a +95 cosmos and endorses adding misery to hell.',
        transitionWhy:
          'Eliminated simple Averagism as a live escape route.',
      },
      {
        stepNumber: 4,
        label: 'Critical-Level Thresholds & Sadistic Conclusion',
        thinkerOrText: 'Blackorby, Bossert, & Donaldson (2005)',
        claim:
          'Subtracts a positive critical level c > 0 from every life—defeating Z yet ranking one miserable life (-1) above thousands of positive sub-c lives (+5).',
        transitionWhy:
          'Revealed a structural trade-off between Repugnance and Sadism.',
      },
      {
        stepNumber: 5,
        label: 'Greediness of Neutrality',
        thinkerOrText: 'John Broome, Weighing Lives (2004)',
        claim:
          'Proves treating a broad neutral range of lives as "equally good" violates dominance via transitivity of equality.',
        transitionWhy:
          'Blocked the commonsense "making happy people is purely neutral" exit.',
      },
      {
        stepNumber: 6,
        label: 'Formal Impossibility Proofs',
        thinkerOrText: 'Gustaf Arrhenius (2000)',
        claim:
          'Demonstrates mathematically that Dominance, Quality, Non-Anti-Egalitarianism, Non-Repugnance, and Non-Sadism cannot jointly hold.',
        transitionWhy:
          'Reframed population ethics as explicit axiom-sacrifice triage (intransitivity, incompleteness, or biting Population Z).',
      },
    ],
  },
  {
    id: 'chain-phenomenological-thick-pluralism',
    title: 'Material Hierarchies, Thick Concepts & Expressive Anti-Moralism',
    subfield: SF.THICK,
    arcSummary:
      'Connects Continental value phenomenology (Scheler, Hartmann) with analytic thick-concept holism (Williams), expressive pluralism (Anderson), and anti-moralistic emotion fittingness.',
    synthesisTakeaway:
      'Rich evaluative thought relies on irreducible qualitative strata and thick social concepts that resist both utilitarian monetization and moralistic policing.',
    linkedConceptIds: [
      'scheler-material-values',
      'hartmann-height-vs-strength-values',
      'scheler-ressentiment-value-blindness',
      'williams-thick-vs-thin-concepts',
      'anderson-expressive-value-pluralism',
      'darms-jacobson-moralistic-fallacy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'A Priori Material Modalities',
        thinkerOrText: 'Max Scheler, Formalism in Ethics (1913/1916)',
        claim:
          'Establishes four ascending material value strata (sensible, vital, spiritual, holy) apprehended directly via *Wertfühlen* and distorted by *ressentiment*.',
        transitionWhy:
          'Needed safeguards preventing "higher values" from licensing neglect of basic duties.',
      },
      {
        stepNumber: 2,
        label: 'Polarity of Height vs. Strength',
        thinkerOrText: 'Nicolai Hartmann, Ethics Vol. II (1926)',
        claim:
          'Pairs *height* (merit of higher ideals) with *strength* (moral urgency of lower foundational protections like life and trust).',
        transitionWhy:
          'Explained why violating basic needs is worse than missing aesthetic peaks.',
      },
      {
        stepNumber: 3,
        label: 'Thick Non-Disentanglability',
        thinkerOrText: 'Bernard Williams, Ethics and the Limits of Philosophy (1985)',
        claim:
          'Demonstrates that thick terms (cruel, courageous, tactful) weld empirical world-guidance and evaluative action-guidance inseparably.',
        transitionWhy:
          'Showed why abstract thin utilitarianism flattens ethical sensibility.',
      },
      {
        stepNumber: 4,
        label: 'Expressive Modes of Valuation',
        thinkerOrText: 'Elizabeth Anderson, Value in Ethics and Economics (1993)',
        claim:
          'Insists respect, affection, awe, and market use obey distinct expressive norms that monetary maximization corrupts.',
        transitionWhy:
          'Moved pluralism from semantic description into institutional/rational critique.',
      },
      {
        stepNumber: 5,
        label: 'Separating Fittingness from Moralism',
        thinkerOrText: 'Justin D’Arms & Daniel Jacobson (2000)',
        claim:
          'Protects thick emotional evaluations (amusement, envy, fear) from the Moralistic Fallacy—guarding fittingness shape/size from moral censorship.',
        transitionWhy:
          'Preserved exact epistemic clarity across plural evaluative domains.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-attributive-good',
    title: 'The Attributivist Argument Against Moorean "Good Simpliciter"',
    subfield: SF.TAXONOMY,
    proponent: 'Peter Geach / Judith Jarvis Thomson',
    sourceWork: 'Geach, "Good and Evil" (1956); Thomson, Normativity (2008)',
    premises: [
      'P1: Logical adjectives divide into predicative adjectives ("X is a red car" entails "X is red" and "X is a car") and attributive adjectives ("X is a big mouse" does not entail "X is big simpliciter").',
      'P2: "Good" fails predicative detachment systematically: "X is a good burglar" or "X is a good poison" does not entail "X is good full stop."',
      'P3: Whenever speakers evaluate things coherently ("good knife," "good for lungs," "good friend"), the truth-conditions are fixed entirely by a functional kind F or a way-of-being-good ("good-in-a-way").',
    ],
    bridgeRule:
      'Inferential Detachment Failure + Exhaustive Kind/Way Semantic Coverage -> Absence of Absolute Property.',
    conclusion:
      'Therefore, there is no univocal property of being "good simpliciter" (Moorean absolute goodness of states of affairs); all coherent goodness is attributive or relational.',
    steelmanVersion:
      'Even when we say "It is good that there is less suffering," Thomson argues we mean something strictly relational/moral—e.g., "benevolent or just for sufferers"—not that an impersonal cosmic scorecard gained abstract "simpliciter" points.',
    classicObjection:
      'Michael J. Zimmerman and Roger Crisp counter that "fitting to favor impartially for its own sake" defines a genuinely univocal, non-kind-relative ethical goodness applying cleanly to worlds ("a joyful world is better than an agonizing world").',
    counterReply:
      'Thomson rejoins that "worthy of favoring" already hides "worthy *for someone’s benefit* or *morally required*," pulling right back into specific ways of being good rather than bare Moorean glow.',
    seminarDebateMove:
      'When a utilitarian writes "Assume World A has total value 100," stop them cleanly: "Good *for whom*, or good *as what kind of thing*? Don’t smuggle unanalyzed Moorean simpliciter points past Geach!"',
    teachingAnalogy:
      'Asking "Is it good *simpliciter*?" is like asking "Is it *large*?" without specifying whether you mean an atom, a terrier, or a galaxy.',
  },
  {
    id: 'arg-extrinsic-final-value',
    title: 'The Relational Finality Argument (Napoleon’s Hat & Wilderness Groves)',
    subfield: SF.TAXONOMY,
    proponent: 'Christine Korsgaard / W. Rabinowicz & T. Rønnow-Rasmussen',
    sourceWork: 'Korsgaard (1983); Rabinowicz & Rønnow-Rasmussen, "A Distinction in Value" (2000)',
    premises: [
      'P1: An item has *intrinsic* value iff its value supervenes solely on its non-relational internal properties (and survives Moore’s isolation test).',
      'P2: An item has *final* value iff it is properly valued for its own sake (as an end) rather than solely as a causal means to something else.',
      'P3: Authentic historical or relational items (such as Napoleon’s hat, Princess Diana’s dress, or an untouched ancient forest) are fittingly valued for their own sake—not merely as instruments—precisely because of their external causal-historical lineage.',
      'P4: An exact molecule-for-molecule duplicate forged yesterday would lack that historical lineage and would not merit the same non-instrumental reverence.',
    ],
    bridgeRule:
      'Co-variation of Final Worth with External Relational Differences (Molecular Twins Diverge in Value).',
    conclusion:
      'Therefore, final value does not entail intrinsic value: items can possess *extrinsic final value*.',
    steelmanVersion:
      'Even if we reject museum nostalgia, consider personal keepsakes (a deceased parent’s wedding ring) or symbolic democratic constitutions: their worth is non-instrumental (nobody wants to melt the ring or replace the charter merely to buy groceries), yet their value vanishes if their relational history is erased.',
    classicObjection:
      'Mooreans (including Zimmerman and Bradley) respond via *state-individuation*: the true bearer of intrinsic value isn’t the physical hat alone, but the relational *state of affairs* "someone admiring or preserving the hat-worn-by-Napoleon," whose total internal structure includes that historical fact.',
    counterReply:
      'Rabinowicz & Rønnow-Rasmussen reply that re-writing objects into giant states of affairs distorts ordinary value phenomenology: we value *the ring or forest itself* as an end, not an abstract propositional fact about it.',
    seminarDebateMove:
      'Ask: "If we built a molecularly identical fake of the ancient redwood grove overnight, would you care equally?" Any "No!" concedes relational properties ground non-instrumental worth.',
    teachingAnalogy:
      'A genuine Olympic gold medal won by struggle and an identical replica bought online share 100% identical intrinsic atoms—yet only one is fittingly treasured as an authentic end.',
  },
  {
    id: 'arg-wrong-kind-reasons',
    title: 'The Evil Demon (Wrong Kind of Reasons) Objection to Fitting-Attitude Theory',
    subfield: SF.FA,
    proponent: 'Wlodek Rabinowicz & Toni Rønnow-Rasmussen',
    sourceWork: '"The Strike of the Demon: On Fitting Pro-Attitudes and Value" (2004)',
    premises: [
      'P1 (Standard FA Analysis): An object X is valuable (e.g., admirable) iff there is sufficient normative reason to adopt a pro-attitude (e.g., admiration) toward X.',
      'P2 (Demon Case): Suppose an omnipotent Evil Demon credibly threatens severe torture unless you genuinely admire a plain saucer of mud.',
      'P3: Because admiring the mud avoids horrific torture, you have overwhelming normative reason to bring yourself to admire the saucer of mud.',
      'P4: Yet the saucer of mud itself obviously remains totally worthless and non-admirable.',
    ],
    bridgeRule:
      'Counterexample by Shared Consequent: Reason-for-Attitude Holds While Object Value Fails.',
    conclusion:
      'Therefore, the unqualified Fitting-Attitude analysis ("good = there is reason to favor") is false—unless FA theorists non-circularly restrict the analysis to *right-kind* (object-given) reasons.',
    steelmanVersion:
      'No supernatural demon is needed: take medical placebos, polite diplomacy, or high-stakes bets where believing someone witty or admiring a terrible boss’s speech secures huge life benefits—real-world incentives constantly give reasons to feel attitudes whose objects lack the corresponding merit.',
    classicObjection:
      'Hieronymi (2005) and Parfit (2011) reply that demon threats give reasons to *want/cause oneself* to admire mud (state-given incentive), NOT reasons *for* admiration itself (which must bear on the attitude’s constitutive question: "Is X admirable?").',
    counterReply:
      'Critics (Crisp, Schroeder, Reisner) warn of subtle residual circularity or counterexamples: if "reasons bearing on whether X is admirable" defines admirability, FA risks presupposing the evaluative concept it set out to reduce!',
    seminarDebateMove:
      'Don’t stop at stating the demon story—immediately press the follow-up: "Define \'right kind of reason\' for admiring without sneaking \'merit\' or \'valuable features\' into your definition!"',
    teachingAnalogy:
      'A kidnapper offering $1 million to believe 2+2=5 gives you massive reason to *try to believe* it—without giving a scrap of *epistemic evidence* that 2+2=5.',
  },
  {
    id: 'arg-greediness-of-neutrality',
    title: 'Broome’s "Greediness of Neutrality" Collapse',
    subfield: SF.POPULATION,
    proponent: 'John Broome',
    sourceWork: 'Weighing Lives (2004), Chs. 10–12',
    premises: [
      'P1 (Neutrality Intuition): There exists a non-trivial range of positive well-being levels (say, between +10 and +100) such that adding a new person at any level inside this range makes the resulting world *equally good* as the baseline world A without that person.',
      'P2: Let World B equal A plus a person living a modest +20 life, and World C equal A plus that same slot filled by an ecstatic +95 life (with baseline people unchanged).',
      'P3: By P1, B is equally good as A (B ~ A), and C is equally good as A (C ~ A).',
      'P4 (Transitivity of Equality): If B ~ A and C ~ A, then B ~ C (World B and World C are equally good).',
      'P5 (Dominance / Pareto Principle): Since every baseline citizen fares identically in B and C while the added person is vastly better off in C (+95 > +20), C is strictly better than B (C > B).',
    ],
    bridgeRule:
      'Logical Inconsistency Between Transitive Equality (~) Across a Broad Band and Strict Dominance (>).',
    conclusion:
      'Therefore, the Neutrality Intuition formulated as "equally good" across any non-degenerate range is logically incoherent and must be rejected.',
    steelmanVersion:
      'Even if you try narrowing the neutral band from [+10, +100] down to just [+49, +51], Broome’s proof fires identically on +49 vs. +51—so the only consistent point-equality value is a razor-thin single threshold *c*, leaving virtually no neutral band at all!',
    classicObjection:
      'Rabinowicz and early Broome explore replacing *equally good* (~) with *incommensurability / parity* ("World B is neither better nor worse than A, yet not equally good"), because incommensurability is *not transitive*—blocking P4!',
    counterReply:
      'Broome shows that even *neutrality-as-incommensurability* faces treacherous "greedy" extensions when chained with small improvements to existing baseline people—ultimately weakening confidence in broad neutrality altogether.',
    seminarDebateMove:
      'Use Broome whenever someone casually says "Creating happy children is morally neutral—neither better nor worse!" Ask: "Then is creating a flourishing Mozart *equally good* as creating a mildly bored clerk?"',
    teachingAnalogy:
      'If a scale claims both a 20-gram stone and a 95-gram stone balance equally against zero, the scale itself forces 20g = 95g—shattering arithmetic.',
  },
  {
    id: 'arg-arrhenius-impossibility',
    title: 'Arrhenius’s Welfarist Population Impossibility Argument',
    subfield: SF.POPULATION,
    proponent: 'Gustaf Arrhenius',
    sourceWork: '"An Impossibility Theorem for Welfarist Axiologies" (2000)',
    premises: [
      'P1 (Egalitarian Dominance): If Population Y has the same size as X, equalized welfare, and strictly higher total/individual welfare than X, then Y is better than X.',
      'P2 (Quality Condition): There exists at least one perfectly equal high-welfare population (say level 100) that is *not* beaten by some hugely populous low-positive population.',
      'P3 (Avoidance of Repugnant Conclusion): No population of lives barely worth living (level +1) is better than a sizable population of extraordinary flourishing (level 100).',
      'P4 (Avoidance of Sadistic Conclusion): Adding a small group of suffering lives (negative welfare) is never better than adding a large group of genuinely positive lives.',
      'P5 (Transitivity & Completeness of "At Least as Good"): Betterness forms a complete transitive ordering across finite populations.',
    ],
    bridgeRule:
      'Constructive Sequence of Finite Populations Bridging High-Quality A to Low-Quality Z and Negative-Addition Alternatives.',
    conclusion:
      'No population axiology can jointly satisfy P1–P5: every complete, transitive welfarist theory violates at least one core intuitive adequacy condition.',
    steelmanVersion:
      'Notice the theorem does NOT secretly assume utilitarian summation! It assumes only structural axioms (like Egalitarian Dominance and Quality) that almost *every* non-utilitarian egalitarian, prioritarian, or sufficientarian claims to endorse.',
    classicObjection:
      'Temkin questions P5 (transitivity of "better than"), while Broome and Rabinowicz question completeness (allowing parity/incommensurability across huge size gaps); alternatively, totalists like Tännsjö bite the bullet and reject P3 (accepting the Repugnant Conclusion).',
    counterReply:
      'Arrhenius welcomes these moves: his impossibility proof is precisely a map showing *every* survivor must explicitly forfeit transitivity, completeness, Non-Repugnance, Non-Sadism, or Dominance.',
    seminarDebateMove:
      'Never let a classmate say "Simple—I reject Total Utilitarianism and pick Critical-Level / Averagism!" Point straight to Arrhenius: "Great—which of Non-Sadism, Quality, or Transitivity are you surrendering instead?"',
    teachingAnalogy:
      'Like Arrow’s voting theorem or the physical impossibility of squaring the circle: complaining about one paradox without checking the rest just pushes the bulge into another corner of the carpet.',
  },
  {
    id: 'arg-spectrum-intransitivity',
    title: 'Temkin’s Spectrum Argument Against Transitivity of "Better Than"',
    subfield: SF.PARITY,
    proponent: 'Larry Temkin',
    sourceWork: 'Rethinking the Good (2012), Chs. 2–5',
    premises: [
      'P1 (Stepwise Trade-Off Intuition): For any intensity of suffering L_k and large duration/population, replacing L_k with a dramatically greater number of slightly milder sufferings L_(k+1) produces a better (or not-worse) world (e.g., 2 years torture -> 20 years moderate pain -> 200 years mild ache -> ... -> trillions of brief hangnails).',
      'P2 (Endpoint Lexical Intuition): Two years of excruciating torture is strictly worse than any finite number of harmless mild hangnails or mosquito bites.',
      'P3 (Transitivity Axiom): If outcome O1 is worse than O2, and O2 is worse than O3, ..., and O_(n-1) is worse than O_n, then O1 is worse than O_n.',
    ],
    bridgeRule:
      'Finite Chained Trade-Offs Yielding Torture > Mosquito Bites Under P3, Directly Contradicting P2.',
    conclusion:
      'Either P1 fails (there is a sharp discontinuous drop along tiny steps), P2 fails (enough mosquito bites really are worse than torture), or P3 fails ("better than" is non-transitive). Temkin concludes P3 fails.',
    steelmanVersion:
      'Temkin’s *Essentially Comparative View* explains *why* P3 fails naturally rather than mysteriously: when comparing close steps (torture vs. severe pain), total duration/severity trades off cleanly; when comparing huge extremes (torture vs. mild hangnails), anti-catastrophe ideals become relevant that were dormant in adjacent pairs.',
    classicObjection:
      'Alastair Norcross bites the bullet on P2 ("Yes, vastly many headaches genuinely outweigh a death/torture; intuition fails at astronomical numbers"), while John Broome argues intransitivity exposes rational agents to cyclical *money-pumps*.',
    counterReply:
      'Temkin counters that axiological *betterness* governs evaluative comparison rather than sequential betting games—and insists treating 10^100 trivial hangnails as worse than brutal torture perverts serious moral concern.',
    seminarDebateMove:
      'Challenge transitivity fans directly: "If you keep transitivity and every local small step, you MUST say enough tiny itch-seconds outweigh a year of horrific torture—are you genuinely ready to endorse that?"',
    teachingAnalogy:
      'In tournament sports, Team A beats Team B (power vs. speed), B beats C (speed vs. defense), and C beats A (defense vs. power)—without any broken rule, simply because distinct decisive dimensions trigger in each matchup.',
  },
  {
    id: 'arg-moralistic-fallacy',
    title: 'D’Arms & Jacobson’s Argument Against the Moralistic Fallacy',
    subfield: SF.THICK,
    proponent: 'Justin D’Arms & Daniel Jacobson',
    sourceWork: '"The Moralistic Fallacy: On the ‘Appropriateness’ of Emotions" (2000)',
    premises: [
      'P1: Evaluative emotions (amusement, envy, pride, disgust, fear) represent their objects as having specific evaluative features (funny, enviable superior status, dangerous), governed by standards of *shape* and *size*.',
      'P2: A fittingness judgment ("X is funny," "Y is enviable") assesses whether the object actually displays the emotion’s constitutive shape and proportionate size.',
      'P3: Moral and prudential norms assess whether *feeling or expressing* that emotion in context is kind, virtuous, or advantageous (state-given practical reasons).',
      'P4: An offensive joke can genuinely instantiate comic incongruity (fitting amusement’s shape) even when laughing at it is cruel and morally wrong.',
    ],
    bridgeRule:
      'Independent Variation Between Object-Fittingness (Shape/Size) and Moral Permissibility of Experiencing the Attitude.',
    conclusion:
      'Therefore, inferring "Emotion E is unfitting (the object lacks value V)" from "It is morally bad to feel E" commits the Moralistic Fallacy.',
    steelmanVersion:
      'Notice the deep structural insight: even if *all-things-considered* you morally ought not laugh or feel envy, that moral "ought not" rests on the harms/vices of the *attitude*, leaving untouched whether the rival’s promotion truly is enviable or the satire sharply funny.',
    classicObjection:
      'Moralists and some thick-concept holists reply that extreme cruelty or moral horror *actively destroys* comic quality (like Moorean/Chisholmian defeat: an obscene slur isn’t genuinely funny *because* cruelty spoils wit).',
    counterReply:
      'D’Arms & Jacobson grant that moral flaws *can* sometimes ruin comic pacing or tension empirically—what they reject is the *a priori inference* that moral impropriety *automatically* entails lack of humor, envy, or fearfulness.',
    seminarDebateMove:
      'Draw the mirror table on the board: "Hume’s Naturalistic Fallacy: Is -> Ought; D’Arms & Jacobson’s Moralistic Fallacy: Morally Bad -> Unfitting/Not Funny."',
    teachingAnalogy:
      'Declaring an opponent’s brilliant chess sacrifice "not genuinely clever" because they cheated earlier in the tournament confuses moral character judgment with aesthetic-tactical fittingness.',
  },
  {
    id: 'arg-disentangling-thick-concepts',
    title: 'The Non-Disentanglability Argument for Thick Evaluative Concepts',
    subfield: SF.THICK,
    proponent: 'Bernard Williams / John McDowell',
    sourceWork: 'Williams, Ethics and the Limits of Philosophy (1985), Ch. 8; McDowell, "Non-Cognitivism and Rule-Following" (1981)',
    premises: [
      'P1 (Prescriptivist Disentangling Thesis): According to R. M. Hare, every thick term like "courageous," "cruel," or "tactful" decomposes cleanly into (a) a purely neutral factual description D and (b) a thin pro/con attitude ("Hurrah!"/"Boo!").',
      'P2 (Shapelessness / World-Guidedness): An outsider who shares none of the community’s evaluative sensibilities cannot construct a purely descriptive rule D that correctly groups all and only the diverse acts counting as "tactful" or "courageous" (from silent restraint to sharp speech).',
      'P3: Competence with thick concepts requires grasping the *evaluative point* unifying those disparate empirical behaviors.',
    ],
    bridgeRule:
      'Failure of Neutral Descriptive Equivalence Blocks Clean Fact/Evaluation Factorization.',
    conclusion:
      'Therefore, thick evaluative concepts cannot be disentangled into value-free empirical criteria plus a bare thin attitude; description and evaluation are genuinely fused.',
    steelmanVersion:
      'Suppose someone defends Hare by enumerating thousands of physical behaviors for "tactful." Because novel contexts constantly arise requiring sensitivity to dignity and embarrassment, only someone who already sees *why* embarrassment matters can project "tactful" onto new cases accurately.',
    classicObjection:
      'Pekka Väyrynen (The Lewd, the Rude and the Nasty, 2013) defends a pragmatic alternative: thick terms convey factual descriptive meanings directly while merely *presupposing or pragmatically implicating* evaluation rather than entailing it semantically.',
    counterReply:
      'McDowellians reply that even pragmatic accounts still cannot define the extension of "lewd" or "cruel" neutrally without tracking human evaluative concerns—leaving evaluative shape indispensable.',
    seminarDebateMove:
      'Run the "Martian Anthropologist Test": "Give a value-neutral alien a list of muscle movements and decibels and ask them to predict which remarks count as *tactless* vs. *honest*!"',
    teachingAnalogy:
      'Trying to separate the neutral facts from the evaluation inside "graceful" or "cruel" is like trying to peel the geometry off a symphony—without the evaluative shape, the scattered physical notes no longer form one recognizable category.',
  },
  {
    id: 'arg-narrative-non-additivity',
    title: 'Velleman’s Narrative Trajectory Argument Against Momentary Summation',
    subfield: SF.WELLBEING,
    proponent: 'J. David Velleman',
    sourceWork: '"Well-Being and Time" (1991, Philosophical Review)',
    premises: [
      'P1 (Additive Time-Slice Thesis): According to standard additive welfarism, the lifetime well-being of a life equals the simple arithmetic sum (or integral) of the momentary well-being experienced at each instant.',
      'P2 (Contrast Case): Consider two lives containing the exact same total amounts of momentary pleasure, struggle, and achievement—Life A starts in frustrating apprentice failure and matures into triumphant mastery, whereas Life B starts in effortless prodigy triumph and declines into bitter failure.',
      'P3: Almost every reflective evaluator judges Life A prudentially better as a *whole life* than Life B.',
      'P4: This asymmetry exists because later mastery *retrospectively confers meaning* upon earlier struggles (turning early setbacks into redemptive training), whereas decline renders early promise tragic waste.',
    ],
    bridgeRule:
      'Equal Momentary Sums Yield Unequal Whole-Life Value via Retrospective Narrative Relations.',
    conclusion:
      'Therefore, lifetime well-being is *not* an additive sum of momentary well-being slices; narrative trajectory contributes irreducibly to prudential value.',
    steelmanVersion:
      'Notice Velleman need not deny that momentary pleasures still matter enormously! He claims only that *global* lifetime welfare contains two interacting layers: (a) how well each moment goes locally, and (b) how moments hang together dramatically over time.',
    classicObjection:
      'Additive hedonists (like Feldman or Bradley) reply that any real preference for Life A reflects either (1) anticipating greater *attitudinal pleasure* in late-life reflection, or (2) a purely *aesthetic* admiration for neat story arcs rather than prudential welfare for the subject.',
    counterReply:
      'Velleman counters that even if Life A ends swiftly after mastery without long nostalgic savoring, the subject’s earlier years actually gained *meaning* for their own life story—meaning is genuinely prudential, not mere external literary beauty.',
    seminarDebateMove:
      'Immediately block the Kahneman confusion: "Velleman isn’t talking about forgetting earlier pain (peak-end memory bias)—keep total memory crystal clear and ask which life *story* you’d rather live!"',
    teachingAnalogy:
      'Two movies with identical counts of funny and sad scenes aren’t equally good if one resolves chaos into hard-won triumph while the other wastes a promising opening on slow decay.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-korsgaard-taxonomy-audit',
    title: 'Five-Axis Value Grounding & Attribution Audit',
    subfield: SF.TAXONOMY,
    purpose:
      'Dissects ambiguous claims like "X is intrinsically valuable" or "nothing is good in itself" across grounding, role, conditionality, attributive grammar, and C. I. Lewis’s inherence.',
    steps: [
      {
        phase: '1. Grounding vs. Role Split (Korsgaard Matrix)',
        operation:
          'Determine separately whether the item’s value arises from internal non-relational properties (intrinsic) or relations (extrinsic), and whether it is valued as an end (final) or means (instrumental).',
        edgeCaseFailure:
          'Concluding Napoleon’s hat or an ecological landmark has only instrumental cash value merely because its worth depends on external history.',
      },
      {
        phase: '2. Lewis Inherence & Contribution Check',
        operation:
          'Check whether a physical object holds *inherent* value (dispositional power to ground good experiences) or *contributory* value (ingredient enhancing an organic whole) rather than raw causal instrumentality.',
        edgeCaseFailure:
          'Collapsing Beethoven’s manuscript or a symphonic violin chord into a simple causal tool like a screwdriver.',
      },
      {
        phase: '3. Conditionality Filter (Kagan)',
        operation:
          'Test whether the item’s final value holds unconditionally across all empty worlds or *conditionally* given enabling background circumstances (e.g., culinary excellence given tasty meals).',
        edgeCaseFailure:
          'Running Moore’s Isolation Test blindly on context-dependent crafts and mistaking contextual disappearance for instrumental worthlessness.',
      },
      {
        phase: '4. Attributive & Relational Grammar Scan (Geach/Thomson)',
        operation:
          'Inspect whether "good" functions attributively ("good F"), beneficially ("good for S"), or ethically as "worthy of impartial favoring for its own sake" (Zimmerman).',
        edgeCaseFailure:
          'Treating "a good burglar" as possessing partial absolute moral goodness or dismissing "good for Maya" as incoherent.',
      },
      {
        phase: '5. Lexical Threshold Check (Stoic / Puruṣārtha)',
        operation:
          'Check whether the value system places lexical boundaries separating instrumental/preferred advantages (*proēgmena*, *artha*) from unconditional supreme ends (*kalon*, *mokṣa*).',
        edgeCaseFailure:
          'Treating Stoic *proēgmena* (preferred indifferents like health) as either wholly worthless or additive components of moral virtue.',
      },
    ],
    workedCase: {
      scenario:
        'A philosophy board debates whether a centuries-old community bell still carries final value after its city installs digital chimes, rendering the bell silent and unused.',
      diagnosis:
        'Step 1 flags *extrinsic final value* (valued as an end due to unbroken civic memory). Step 2 notes *inherent value* persists in its craft capacity to inspire awe. Step 3 shows historical finality doesn’t require empty-universe Moorean isolation, while Step 4 confirms its preservation is fittingly favored for the community’s sake rather than merely "good as a noisemaker."',
    },
    applyInDebateOrTeaching:
      'Whenever an opponent says "Nothing has intrinsic value because value depends on human culture," run Steps 1 and 3 to expose that they attacked *non-relational intrinsicality* while leaving *extrinsic final value* untouched.',
  },
  {
    id: 'proto-organic-unity-composition',
    title: 'Non-Additive Composition & Recursive Value Protocol',
    subfield: SF.FORMAL,
    purpose:
      'Diagnoses whether multi-part wholes should be scored additively, modified via Chisholmian defeat/enhancement, split via Hurka’s recursion, or pruned to Zimmerman’s basic bearers.',
    steps: [
      {
        phase: '1. Basic-Bearer De-Padding (Zimmerman)',
        operation:
          'Strip redundant conjuncts and irrelevant background facts so the same happy experience or achievement is never counted multiple times across overlapping propositions.',
        edgeCaseFailure:
          'Counting "S feels joy," "S feels joy on Tuesday," and "S feels joy while grass is green" as three separate intrinsic goods.',
      },
      {
        phase: '2. Isolated Part Baseline (Moore Test)',
        operation:
          'Evaluate each atomic component independently in isolation to establish its uncombined baseline value polarity (+, 0, or −).',
        edgeCaseFailure:
          'Projecting the moral badness of a cruel context backward and falsely denying that a sadist actually experiences pleasant sensation.',
      },
      {
        phase: '3. Defeat vs. Balancing Diagnostic (Chisholm)',
        operation:
          'Test whether adding a positive part (+p) makes the encompassing whole strictly *worse* than without +p (*defeat*), strictly greater than the sum (*enhancement*), or purely arithmetic (*balancing*).',
        edgeCaseFailure:
          'Confusing additive balancing (+10 pleasure + −12 pain = −2) with genuine defeat (where +2 malicious glee worsens −10 suffering to −15).',
      },
      {
        phase: '4. Recursive Higher-Order Split (Hurka)',
        operation:
          'Separate base goods/evils from higher-order attitudes (loving/hating them) to test whether a recursive virtue/vice score cleanly accounts for the whole without flipping base signs.',
        edgeCaseFailure:
          'Overlooking disproportionate enthusiasm (Hurka’s proportionality violation: worshipping minor pleasure above truth).',
      },
      {
        phase: '5. Separability & Re-Individuation Audit (Carlson)',
        operation:
          'Check whether outcome descriptions already encode relational desert/equality (Ross) or whether genuine holistic interaction breaks separability across dimensions.',
        edgeCaseFailure:
          'Applying linear weighted sums directly to strongly non-separable wholes like deserved punishment or egalitarian distribution.',
      },
    ],
    workedCase: {
      scenario:
        'A defense argues that because a scammer genuinely enjoyed spending stolen elderly pensions, that net pleasure partially offsets the victim’s pain in total cosmic utility.',
      diagnosis:
        'Step 2 isolates the scammer’s pleasure (+). Step 3 (Chisholm) shows ill-gotten/malicious pleasure undergoes *defeat* within the unjust whole, making the outcome worse rather than better—while Step 4 (Hurka) independently assigns a steep negative recursive vice penalty to taking delight in another’s loss.',
    },
    applyInDebateOrTeaching:
      'Use Steps 3 and 4 side-by-side in normative ethics seminars to stop crude act-utilitarian objections cold—showing two formal, non-arbitrary mechanisms by which unjust enjoyment worsens outcomes.',
  },
  {
    id: 'proto-wkr-fittingness-filter',
    title: 'Fitting-Attitude & WKR Discrimination Protocol',
    subfield: SF.FA,
    purpose:
      'Tests any reason-based or emotion-based value claim against Wrong Kind of Reasons (WKR), circularity, the Moralistic Fallacy, and Bykvist’s self-defeating world paradoxes.',
    steps: [
      {
        phase: '1. Attitude-Target Pairing',
        operation:
          'Identify the exact evaluative attitude (admiration, fear, desire, amusement, love, or impartial favoring) and the purported value predicate (admirable, fearsome, funny, good).',
        edgeCaseFailure:
          'Equating any positive response (like mere pity or pragmatic relief) with genuine admiration or intrinsic goodness.',
      },
      {
        phase: '2. Object-Given Shape & Size Audit',
        operation:
          'Inspect whether features *of the object itself* satisfy the attitude’s constitutive standards (shape: genuine threat for fear, wit/incongruity for amusement; size: proportionate intensity).',
        edgeCaseFailure:
          'Concluding a harmless puppy is fearsome simply because someone feels intense panic.',
      },
      {
        phase: '3. State-Given Incentive Quarantine (Evil Demon Check)',
        operation:
          'Separate reasons generated by the *merits of X* from pragmatic bribes, threats, or therapeutic side-effects of *holding the mental state* toward X.',
        edgeCaseFailure:
          'Counting a demon’s torture threat or a placebo’s calming effect as proof that mud or false beliefs are objectively admirable.',
      },
      {
        phase: '4. Anti-Moralistic Fallacy Guard (D’Arms & Jacobson)',
        operation:
          'Check whether moral/prudential objections target *expressing or indulging* the emotion rather than the object’s constitutive evaluative merit.',
        edgeCaseFailure:
          'Inferring an unkind roast isn’t funny—or a rival’s triumph isn’t enviable—solely because laughing or envying is morally bad.',
      },
      {
        phase: '5. Standpoint & Circularity Check (Bykvist / Hieronymi)',
        operation:
          'Verify whether evaluation holds from an external deliberative standpoint (for valuer-free worlds like "no consciousness") and verify object-given criteria aren’t secretly defined using "valuable."',
        edgeCaseFailure:
          'Declaring an empty peaceful universe valueless solely because nobody lives inside it to admire it.',
      },
    ],
    workedCase: {
      scenario:
        'A comedy festival bans a bitter, uncharitable satire mocking a local politician, and panel commentators declare: "Because punching down here is unethical, the satire literally isn’t funny at all."',
      diagnosis:
        'Steps 1–2 separate comedic fittingness (wit, timing, sharp incongruity) from ethical kindness. Step 4 catches the Moralistic Fallacy: the panel may rightly have decisive *moral reasons* against endorsing or laughing at the sketch (Step 3 state-given/ethical norm), without proving it failed the constitutive *shape* of humor.',
    },
    applyInDebateOrTeaching:
      'Use Steps 3 and 4 as a twin razor in public discourse: "Are we arguing the joke/idea fails on its own internal criteria, or giving a moral reason why indulging the reaction is wrong?"',
  },
  {
    id: 'proto-parity-incommensurability-decision',
    title: 'Parity, Incommensurability & Hybrid Commitment Protocol',
    subfield: SF.PARITY,
    purpose:
      'Guides rational analysis when competing values resist cardinal pricing—distinguishing exact ties, dominance, parity, constitutive incommensurability, and spectrum intransitivity.',
    steps: [
      {
        phase: '1. Dimension & Mode Decomposition',
        operation:
          'List all distinct qualitative dimensions (creative autonomy, financial security, civic honor, relational care) and check for Anderson/Raz expressive or constitutive taboos against pricing.',
        edgeCaseFailure:
          'Forcing sacred, intimate, or ecological bonds onto a single willingness-to-pay dollar index.',
      },
      {
        phase: '2. Dominance Screen',
        operation:
          'Check whether Option A matches or exceeds Option B on *every* admissible evaluative dimension with strict superiority on at least one.',
        edgeCaseFailure:
          'Invoking "incommensurability" to excuse lazy hesitation when one option is clearly worse on every relevant front.',
      },
      {
        phase: '3. Small Improvement Test (Chang)',
        operation:
          'Add a small, indisputable margin (+ε) to Option A to form A+: if neither A nor B beat the other, yet A+ still fails to beat B cleanly, reject strict equality (~) and diagnose *parity* (or incomparability).',
        edgeCaseFailure:
          'Assuming "neither better nor worse" automatically implies a knife-edge numerical tie where any +$1 settles the choice.',
      },
      {
        phase: '4. Admissible Rankings & Spectrum Check (Rabinowicz / Temkin)',
        operation:
          'Test whether permissible evaluative weightings K flip between A > B and B > A (confirming parity), and verify large-scale comparisons don’t rely on fragile spectrum chaining across extremes.',
        edgeCaseFailure:
          'Treating multi-dimensional disagreement across permissible rankings as a contradiction or applying chained local trade-offs across torture-to-hangnail extremes.',
      },
      {
        phase: '5. Hybrid Will-Based Resolution (Chang)',
        operation:
          'When objective given reasons confirm genuine parity without dominance, stop hunting for hidden decimals and resolve choice through self-constituting agential commitment.',
        edgeCaseFailure:
          'Tossing a coin passively (treating monumental commitments like Buridan’s haystacks) or inventing fake objective superiority post hoc.',
      },
    ],
    workedCase: {
      scenario:
        'A graduate must choose between a human-rights public defender post and a conservatoire cello fellowship. When the law firm adds a $1,500 relocation bonus, the graduate still feels neither career clearly outranks the other.',
      diagnosis:
        'Step 2 rules out dominance; Step 3 (Small Improvement Test) eliminates exact equality (~). Step 4 confirms admissible weightings K rank civic justice > musical art and vice versa (parity). Step 5 calls for Changian *will-based commitment*—staking personal agency behind one path rather than flipping a coin or fabricating fake utility points.',
    },
    applyInDebateOrTeaching:
      'Deploy Step 3 live in any career or policy debate: "If adding $500 to Option A still leaves Option B wholly competitive, stop pretending you’re measuring a hidden decimal tie!"',
  },
  {
    id: 'proto-population-impossibility-triage',
    title: 'Variable-Population Axiology Stress-Test',
    subfield: SF.POPULATION,
    purpose:
      'Evaluates intergenerational, climate, and demographic proposals against Parfit’s Non-Identity, Repugnant Conclusion, Critical-Level Sadism, Broome’s Neutrality Collapse, and Arrhenius’s constraints.',
    steps: [
      {
        phase: '1. Fixed vs. Variable Population Classifier',
        operation:
          'Check whether competing policies keep future headcount and personal identities fixed, keep headcount fixed while shifting *which* individuals exist, or alter total population size.',
        edgeCaseFailure:
          'Applying fixed-person Pareto improvements uncritically to identity-fixing or size-altering policies.',
      },
      {
        phase: '2. Non-Identity Filter (Parfit Ch. 16)',
        operation:
          'If policies alter timing or conception pairings so future individuals owe existence to the risky choice and have worthwhile lives, test whether purely person-affecting harm claims survive.',
        edgeCaseFailure:
          'Claiming a depletion policy leaves future citizens "worse off than they themselves would otherwise have been" when conservation would have conceived totally different people.',
      },
      {
        phase: '3. Repugnant & Averagist Dual Check',
        operation:
          'Test the proposed rule against large expansions of barely-positive lives (Totalism -> Repugnant Z) and against adding high-quality lives slightly below an elite mean (Averagism -> Hermit Paradox).',
        edgeCaseFailure:
          'Switching casually from Total to Average Utilitarianism without realizing Averagism condemns adding +90 ecstatic lives in a +95 galaxy.',
      },
      {
        phase: '4. Critical-Level & Sadistic Audit (Blackorby / Arrhenius)',
        operation:
          'If a positive critical level c > 0 is introduced to block Population Z, check whether adding small numbers of miserable lives scores higher than massive additions of sub-c happy lives (Sadistic Conclusion).',
        edgeCaseFailure:
          'Setting c > 0 as an easy patch while ignoring that every sub-c happy life gets penalized like negative welfare.',
      },
      {
        phase: '5. Neutrality & Explicit Axiom-Sacrifice Choice (Broome / Arrhenius)',
        operation:
          'Check any "neutral addition band" against Broome’s Greediness proof (A+L1 ~ A and A+L2 ~ A -> L1 ~ L2), then state explicitly which Arrhenius axiom is relaxed (Transitivity, Completeness, Quality, Non-Repugnance, or Non-Sadism).',
        edgeCaseFailure:
          'Claiming to preserve every intuitive condition simultaneously by vague appeal to "balance" without specifying the formal trade-off.',
      },
    ],
    workedCase: {
      scenario:
        'An intergenerational climate panel adopts a "Neutral Procreation + Critical Threshold" rule: only populations maintaining per-capita welfare above threshold c = 50 improve world value, while lives between 10 and 50 count as purely neutral.',
      diagnosis:
        'Step 5 immediately exposes two fatal breaks: (a) treating the [10, 50] range as "equally good" collapses under Broome’s *Greediness of Neutrality* against dominance (forcing +15 lives equal to +45 lives); and (b) penalizing lives below c = 50 invites Arrhenius’s *Sadistic Conclusion* against positive sub-threshold lives.',
    },
    applyInDebateOrTeaching:
      'Use this 5-step sequence on any policy paper about existential risk or global fertility: it turns fuzzy intuitions about future generations into crisp formal diagnostics within two minutes.',
  },
];

export const addedWisdom: string[] = [
  'Moore’s 1922 refinement matters: intrinsic value is not a descriptive intrinsic property, yet supervenes with unconditional necessity on intrinsic nature.',
  'C. I. Lewis cleans up physical beauty: an unviewed canvas holds *inherent* value (power to move); the encounter holds *intrinsic* value.',
  'Shelly Kagan breaks Moore’s empty-world monopoly: skills and artifacts can possess *conditional* final value embedded in relational contexts.',
  'Peter Geach & Judith Jarvis Thomson flip the table: "a good assassin" is not "good + assassin"—no "good simpliciter" passes logical detachment.',
  'Aristotle’s *autarkes* (self-sufficient) explicitly *includes* friends, family, and fellow citizens—never confuse classical flourishing with hermit isolation.',
  'Epicurus caps pleasure at *aponia + ataraxia*: once bodily pain and mental dread vanish, gourmet luxury only varies pleasure rather than raising its ceiling.',
  'Fred Feldman keeps pleasure on the ballot as sole value-bearer while turning truth and moral desert into multiplicative modifiers.',
  'L. W. Sumner’s resonance constraint demands subjective endorsement, while authenticity filters out indoctrinated "happy slaves" and Experience Machines.',
  'Stephen Darwall defines personal welfare through *rational care*—separating what you want for a loved one’s sake from impersonal perfectionist admiration.',
  'J. David Velleman proves lifetime well-being breaks momentary addition: an ascending arc redeems past struggle into meaningful narrative progress.',
  'Roderick Chisholm splits balancing off from *defeat*: malicious pleasure doesn’t add +2 to −10 for −8; it defeats its own goodness and worsens the whole.',
  'Thomas Hurka preserves additive arithmetic by pushing holism upward: loving evil is a separate recursive negative *vice* alongside base sensations.',
  'Michael Zimmerman prevents infinite value-counting by summing only non-overlapping *basic* intrinsic value states free of logical padding.',
  'Krister Bykvist’s "No Good Fit" hits FA theories with valuer-free worlds: favoring an empty peaceful world must occur from an external standpoint.',
  'D’Arms & Jacobson’s Moralistic Fallacy is the mirror twin of the Evil Demon: demon bribes push *for* unfitting attitudes, moralism pushes *against* fitting ones.',
  'Joseph Raz’s constitutive incommensurability shows refusing to price friendship isn’t math laziness—accepting a price destroys the bond.',
  'Wlodek Rabinowicz models Changian parity cleanly via sets of permissible orderings K: unanimous agreement = better; disagreement across K = parity.',
  'Ruth Chang’s hybrid voluntarism marries realism and agency: given reasons mark parity zones; commitment creates will-based tiebreakers inside them.',
  'Larry Temkin’s Spectrum Arguments break transitivity via the Essentially Comparative View: relevant ideals shift across vast scale gaps.',
  'John Broome’s Greediness of Neutrality proves broad neutral ranges cannot be "equally good" without forcing unequal lives to be equal.',
  'Gustaf Arrhenius proves an Arrow-like impossibility theorem: Dominance, Quality, Non-Repugnance, and Non-Sadism cannot all jointly survive.',
  'Nicolai Hartmann balances Scheler’s value pyramid: higher spiritual values earn greater *height/merit*, while lower survival values wield stronger *urgency/strength*.',
  'Bernard Williams’s thick concepts (cruel, tactful, courageous) resist Hare’s neutral disentangling: without evaluative point, factual groupings fall apart.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-taxonomy-grounding',
    topic: 'Extrinsic Final Value & Conditional Goodness (Korsgaard, Kagan, Geach)',
    subfield: SF.TAXONOMY,
    noviceExplanation:
      'Think of two totally separate questions whenever you value something: First, *where* does its worth come from—strictly from inside itself (intrinsic), or from its history and relationships (extrinsic)? Second, *how* do you treat it—as a mere stepping-stone tool (instrumental), or something prized for its own sake (final)? Because those two questions are independent, an object like a grandmother’s wedding ring or an ancient forest can get its worth from external history (*extrinsic*) while still being cherished for its own sake (*final*), never as cash.',
    expertDefense:
      'Against Moore’s 1903/1922 collapse of finality into non-relational isolation-supervenience, Korsgaard (1983), Kagan (1998), and Rabinowicz & Rønnow-Rasmussen (2000) demonstrate orthogonal axes. Even if a Moorean like Zimmerman attempts to absorb historical objects into larger relational *states of affairs* ("honoring Napoleon’s hat"), doing so still concedes that ordinary object-bearers possess *final* value conditionally upon relational contexts. Meanwhile, against Geach and Thomson’s radical attributivist reduction ("all goodness is goodness-in-a-way"), Brentanian/Zimmermanian normativism preserves a univocal ethical sense—"worthy of impartial favoring for its own sake"—applicable directly to states of affairs.',
    socraticSequence: [
      'Suppose I give you a duplicate leather hat chemically identical down to every atom with Abraham Lincoln’s theater hat—would you treat both identically at a museum?',
      'Since their *internal* physical properties are 100% identical, where does the extra worth of the authentic hat reside—inside its molecules or in its external history?',
      'And when someone preserves Lincoln’s hat out of reverence rather than to sell tickets, are they valuing it as an *instrument* or as a *final end*—proving extrinsic and final combine?',
    ],
    memorableAnalogy:
      'An original handwritten love letter and a photocopied replica contain the same ink-shapes internally, yet only one carries historical *extrinsic* ground while being kept *finally* for its own sake.',
    commonAudienceTrap:
      'Listeners think "extrinsic" automatically means "superficial or instrumental," or confuse Moore’s 1922 supervenience claim with calling value an ordinary physical property.',
  },
  {
    id: 'script-formal-organic',
    topic: 'Organic Unities, Defeat & Recursive Value (Moore, Chisholm, Hurka)',
    subfield: SF.FORMAL,
    noviceExplanation:
      'Value isn’t simple grocery-store addition where two apples plus three pears always equals the sum of separate prices. Sometimes parts combine to create far more worth—like hearing a breathtaking melody while actually awake and paying attention, instead of unconscious beauty sitting in an empty cosmos. Worse, parts can *poison* one another: enjoying someone else’s innocent suffering doesn’t add a nice little bonus point of pleasure to cancel out pain; it makes the whole situation morally and axiologically *worse* than if the bystander felt no joy at all.',
    expertDefense:
      'Formal axiology rigorously divides non-additive phenomena across three frameworks: (1) Chisholm (1986) preserves Moorean holism by separating simple balancing off from *enhancement* and *defeat*, where a positive isolated bearer lowers the intrinsic value of the containing state; (2) Hurka (2001) rescues quasi-additive calculation by introducing *recursive higher-order attitudes*—leaving base pleasure slightly positive while penalizing malicious pleasure via a steep negative moral vice bearer ("loving evil"); and (3) Zimmerman (2001) blocks infinite state-enumeration double-counting by summing strictly over non-overlapping *basic* intrinsic value states, while Carlson proves precisely when outcome re-individuation maintains strong separability.',
    socraticSequence: [
      'Take an ordinary world with one innocent victim in −10 pain; now add one spectator feeling +2 malicious delight watching it—did the universe just improve from −10 to −8?',
      'If adding +2 pleasure actually pushed the world down to −15, did the pleasure cancel pain additively, or did the cruel context *defeat* and invert its contribution?',
      'Now compare two explanations: did the pleasure’s *own* value flip negative (Chisholm), or did the sensation stay +2 while a separate higher-order attitude of *loving evil* added −17 (Hurka)?',
    ],
    memorableAnalogy:
      'Baking isn’t a dry bowl of flour, raw eggs, and baking soda summed side by side—and adding sugar to spoiled fish doesn’t sweeten dinner by +2; it creates a worse whole.',
    commonAudienceTrap:
      'Students confuse Chisholmian intrinsic *defeat* with *instrumental* downside ("enjoying candy now causes cavities later"), or confuse Hurka’s recursive attitude scoring with Moorean sign-flipping.',
  },
  {
    id: 'script-fitting-attitude-wkr',
    topic: 'Buck-Passing, the Evil Demon (WKR) & No Good Fit (Brentano, Scanlon, Bykvist)',
    subfield: SF.FA,
    noviceExplanation:
      'Instead of imagining "goodness" as a mysterious invisible fairy dust painted onto sunsets and friendships, fitting-attitude thinkers say calling something "good" simply means there are great features about it that give you real reasons to love, choose, or admire it. The famous catch? Imagine an evil demon threatens to torture you unless you sincerely admire a puddle of mud! Suddenly you have a huge practical reason to admire mud—yet the mud itself didn’t magically become admirable. Value tracks reasons about the *object’s merits*, not bribes or threats for holding a mental state.',
    expertDefense:
      'Scanlon’s Buck-Passing Account avoids Moorean non-naturalism by treating goodness as the second-order formal property of having first-order reason-giving properties. However, Rabinowicz & Rønnow-Rasmussen’s Strike of the Demon (2004) forces FA theorists to isolate *object-given* (or constitutive) reasons from *state-given* incentives—and Hieronymi (2005) shows how constitutive settling-conditions avoid circular appeals to antecedent value. Even once WKR is quarantined, Krister Bykvist’s "No Good Fit" puzzle (2009) reveals that self-defeating states like "no valuers exist" require indexing fittingness to an external deliberative standpoint, prompting Graham Oddie (2005) to reassert robust realism via value-perceptual desires.',
    socraticSequence: [
      'If a brilliant thriller makes your heart race, and a billionaire also offers $10 million if you sincerely fear an empty pillowcase, do you have reasons to fear both?',
      'Which reason actually shows *fearfulness* belongs to the object—the danger of the threat, or the billionaire’s cash prize for holding the emotion?',
      'And how do you specify what makes a reason "about the object’s merits" without circularly defining merits as "the features that make the object *valuable*"?',
    ],
    memorableAnalogy:
      'Offering a student $500 to believe Jupiter is made of cheese gives a strong pragmatic incentive to induce belief—but zero *evidence* that Jupiter is cheese; WKR separates attitude incentives from object merits.',
    commonAudienceTrap:
      'Believing Buck-Passing is moral nihilism ("saying goodness gives no extra reason means nothing is good"), or answering the Evil Demon circularly ("ignore wrong reasons because mud lacks value").',
  },
  {
    id: 'script-prudential-wellbeing',
    topic: 'Beyond the Well-Being Triad: Authenticity, Rational Care & Narrative Shape',
    subfield: SF.WELLBEING,
    noviceExplanation:
      'What makes your life actually go well for *you*? Simply feeling high fails Nozick’s Experience Machine test—almost nobody plugs into a lifelong simulation because we want real accomplishments and relationships, not fake pixels. Yet merely getting whatever you currently desire fails too if brainwashing taught you to expect nothing. Modern philosophers repair this from three angles: Fred Feldman checks whether your gladness is grounded in truth and desert, L. W. Sumner insists your happiness be *informed and autonomous*, and David Velleman proves life’s arc matters—climbing from hardship to mastery beats peaking early and decaying.',
    expertDefense:
      'While Parfit’s Appendix I taxonomy maps Hedonism, Desire-Fulfillment, and Objective List theories, each simple pole collapses under targeted pressure: sensory hedonism fails the Heterogeneity Problem (motivating Crisp’s *hedonic tone* and Feldman’s propositional *attitudinal* hedonism with truth/desert modifiers); raw desire theories fail Parfit’s remote-stranger counterexamples and Elster/Sen’s *adaptive preferences*; and austere objective lists violate Sumner’s *resonance constraint*. Darwall (2002) and Rønnow-Rasmussen (2011) reconcile internal normativity with reality via *rational sympathetic care* ("good for S" = what caring for S for S’s sake favors), while Velleman (1991) refutes additive time-slice welfarism via diachronic narrative redemption.',
    socraticSequence: [
      'Compare two 80-year lives with the exact same total hours of joy and struggle: Life A battles hardship early and ends in wisdom and love; Life B peaks at 22 and collapses into bitterness—are they equally good?',
      'If Life A looks decisively better, what did standard "sum up every happy minute" calculators leave out?',
      'Now flip it: if an objective list declares opera essential to flourishing, yet opera genuinely bores Maya even after informed listening, can forced opera tickets increase *her* prudential welfare?',
    ],
    memorableAnalogy:
      'Checking total well-being by counting happy minutes alone is like grading a novel by counting smiling adjectives without reading whether the plot rises into triumph or falls into ruin.',
    commonAudienceTrap:
      'Equating Velleman’s objective narrative trajectory with Kahneman’s psychological "peak-end memory bias," or forgetting that Epicurean pleasure peaks at painlessness (*aponia*) and peace (*ataraxia*) rather than luxury.',
  },
  {
    id: 'script-parity-comparability',
    topic: 'Breaking Trichotomy: Parity, Incommensurability & Spectrum Intransitivity',
    subfield: SF.PARITY,
    noviceExplanation:
      'We are taught that any two choices must obey three outcomes: A is better than B, B is better than A, or they are an exact tie. Yet compare choosing between becoming an accomplished jazz pianist or a civil-rights lawyer. Neither clearly beats the other—and if they were an exact tie, offering the lawyer an extra $500 signing bonus would immediately make law clearly superior! Because small bonuses fail to tip momentous qualitative choices, Ruth Chang argues they stand in a fourth relation: *on a par*. They are genuinely comparable without flattening onto one mathematical ruler.',
    expertDefense:
      'Chang’s Small Improvement Argument (2002) refutes classical trichotomy even where Raz (1986) diagnosed sheer incomparability—distinguishing absence of a cardinal scale (*incommensurability*) from absence of comparison (*incomparability*). Rabinowicz (2008) formalizes parity inside a fitting-attitude framework using non-singleton sets K of admissible evaluative orderings, preserving internal transitivity per ordering while yielding cross-ranking parity. Chang (2013) adds *hybrid voluntarism*—objective given reasons define parity boundaries within which *will-based reasons* generated by agential commitment resolve choice. Meanwhile, Temkin (2012) challenges transitivity across massive quality-quantity scales via the *Essentially Comparative View*, directly opposing Norcross’s aggregative orthodoxy.',
    socraticSequence: [
      'Suppose neither a lifelong career as a surgeon nor as a concert pianist is better than the other—if they are strictly *equal* in value, what happens if I improve the pianist’s salary by $100 per year?',
      'If that $100 bonus does NOT suddenly make piano strictly better than surgery, can the original careers have been strictly equal?',
      'Once parity leaves objective reasons tied/open, how does committing yourself differ from flipping a coin (Chang’s hybrid voluntarism)?',
    ],
    memorableAnalogy:
      'Trying to decide whether Mozart or Michelangelo is "higher" isn’t like weighing two bags of apples on a broken scale—it’s comparing excellence across two distinct arts where a $5 frame discount never crowns a winner.',
    commonAudienceTrap:
      'Confusing Chang’s *parity* (positive fourth relation of comparability) with *incomparability*, with an *exact Buridan tie*, or with mere *epistemic vagueness* about hidden decimal weights.',
  },
  {
    id: 'script-population-impossibility',
    topic: 'Population Paradoxes & Arrhenius’s Impossibility Theorem',
    subfield: SF.POPULATION,
    noviceExplanation:
      'Suppose every human alive has an extraordinary life, and we ask whether creating ten trillion people whose lives are barely worth living could ever be better. Pure Total Utilitarianism says yes—creating Parfit’s *Repugnant Conclusion*! Switching to Average Utilitarianism looks clever until it absurdly condemns adding wildly happy children whose happiness falls one notch below a cosmic elite average. Setting a higher minimum welfare bar triggers the *Sadistic Conclusion*—preferring adding miserable lives over huge groups below the bar. Gustaf Arrhenius proved mathematically that *every* tidy formula breaks at least one basic intuition.',
    expertDefense:
      'Variable-population axiology encounters four interlocked formal results: (1) Parfit’s Non-Identity Problem (Ch. 16) breaks narrow person-affecting harm principles under the Time-Dependence Claim; (2) Mere Addition (Chs. 17–19) drives Totalism into Population Z; (3) Broome’s Greediness of Neutrality (2004) proves any broad neutral welfare range expressed as "equally good" violates Pareto Dominance by transitivity of equality; and (4) Arrhenius (2000) proves mathematically that Egalitarian Dominance, Quality, Non-Anti-Egalitarianism, Avoidance of Repugnance, and Avoidance of Sadism are jointly inconsistent under complete transitive orderings—forcing theorists to relax transitivity, completeness (via parity), or one substantive axiom.',
    socraticSequence: [
      'If Total Utilitarianism drags us into vast barely-worth-living Population Z, let’s switch to *Average* well-being—now what happens if our galaxy averages +99 bliss and you want to add ten billion very happy +95 people?',
      'If Average blocks happy +95 lives, what if we set a Critical Level c = 20 so sub-20 lives don’t generate Z—does adding one tortured life at −1 (score −21) now beat adding 1,000 decent +10 lives (score 1,000 × −10 = −10,000)?',
      'Seeing Total, Average, and Critical-Level all break, which exact axiom from Arrhenius’s theorem—Non-Repugnance, Non-Sadism, Dominance, or Transitivity—are you willing to give up?',
    ],
    memorableAnalogy:
      'Population axiology is like trying to draw a flat map of a spherical globe without distorting area, distance, or shape: every projection saves one virtue only by stretching another.',
    commonAudienceTrap:
      'Confusing the Non-Identity Problem (same headcount, *different* individuals) with the Repugnant Conclusion (growing headcount), or thinking Average/Critical-Level rules escape formal impossibility theorems.',
  },
  {
    id: 'script-thick-moralism-pluralism',
    topic: 'Thick Concepts, Height vs. Strength & The Moralistic Fallacy',
    subfield: SF.THICK,
    noviceExplanation:
      'Real human evaluation rarely speaks solely in sterile words like "good" or "bad"—we rely on *thick* words like "tactful," "courageous," "petty," or "treacherous" that weave factual reality and value judgment tightly together. When economists try flattening sacred forests or friendships into one dollar scale, they violate plural modes of respect (Elizabeth Anderson). Just as dangerously, when critics call an edgy joke "not funny" simply because laughing is unkind, they commit D’Arms & Jacobson’s *Moralistic Fallacy*—confusing moral disapproval of an attitude with proof that the object lacks its distinct value.',
    expertDefense:
      'Continental and analytic pluralism converge cleanly against monistic reduction: Scheler’s *a priori* material hierarchy (*sensible < vital < spiritual < holy*) and *ressentiment* critique (*Werttäuschung*) are corrected internally by Nicolai Hartmann’s inverse polarity of *Height* (higher values carry loftier merit) and *Strength* (lower foundational values carry sharper moral urgency). In the analytic tradition, Bernard Williams (1985) and McDowell establish the non-disentanglability of thick concepts against Harean prescriptivism, Anderson (1993) anchors rational action in plural expressive norms rather than outcome maximization, and D’Arms & Jacobson (2000) quarantine moral propriety from constitutive emotion-fittingness (*shape* and *size*).',
    socraticSequence: [
      'Try defining "tactless" using strictly neutral physics—decibels, posture, vocabulary—without referencing social sensitivity or embarrassment: can an AI unfamiliar with human dignity pick out the right cases?',
      'Suppose a brilliant comedian delivers an uncharitably cruel roast that has sharp timing and biting truth—if it’s morally wrong to laugh, does that automatically prove it failed to be funny?',
      'And in Scheler/Hartmann’s value hierarchy, if beauty and philosophy sit *higher* than food and shelter, why does neglecting a starving child rank *worse* than neglecting symphony practice?',
    ],
    memorableAnalogy:
      'Values are an orchestra, not a single volume knob: you don’t turn "justice," "wit," "reverence," and "survival" into one identical sound without ruining every instrument—and Hartmann reminds us the foundation bass holds up the melody.',
    commonAudienceTrap:
      'Assuming "moralistic fallacy" means "morality doesn’t matter," or assuming Scheler’s hierarchy licenses sacrificing basic life-support (*Strength*) whenever higher aesthetic/spiritual ideals (*Height*) conflict.',
  },
];
