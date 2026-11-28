import type { ExamQuestion } from '../../../types/philosophy.ts';
import { SF } from './concepts.ts';

export const questionsPart2: ExamQuestion[] = [
  // ================= ADVANCED (Q151 - Q197: 47 Questions) =================
  {
    id: 'ax-q151',
    number: 151,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Velleman’s Anti-Additivity & Narrative Meaning',
    sourceAnchor: 'J. David Velleman, "Well-Being and Time" (1991)',
    stem: 'In J. David Velleman’s critique of additive momentary well-being, why can a bitter failure in youth actually *increase* lifetime well-being when followed by hard-won later success?',
    options: [
      'Because narrative coherence lets later triumphs retroactively *redeem* early setbacks as meaningful struggles rather than wasted pain, altering the diachronic *second-order value* of the life-story without changing past momentary hedonic scores.',
      'Because backward time-travel erases the youthful pain physically.',
      'Because youth experiences always have zero prudential weight.',
      'Because only external biographers, never the agent, can experience narratives.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Velleman argues that well-being has both a *synchronic/momentary* dimension and a *diachronic/narrative* dimension: later success transforms the *meaning* of earlier struggle inside the arc of a life, making the whole life better than an effortless-then-declining life with identical momentary sums.',
    teachingTakeaway:
      'Velleman’s narrative thesis: later events alter the *evaluative significance* of earlier hardships without needing backward physical causation.',
    distractorAnalysis: {
      1: {
        trapName: 'Causal Metaphysics Confusion',
        whyTempting: 'Retroactive change sounds like backward causation.',
        refutation: 'The change is *relational/evaluative* (Cambridge-like story shift), not physical causation.',
      },
      2: {
        trapName: 'Future-Bias Caricature',
        whyTempting: 'Later stages weigh heavily in Velleman.',
        refutation: 'Early stages still carry momentary value; their *narrative role* integrates into the whole.',
      },
      3: {
        trapName: 'Third-Person Reduction',
        whyTempting: '"Story" sounds literary.',
        refutation: 'Velleman grounds narrative value in *lived self-understanding* and practical agency.',
      },
    },
  },
  {
    id: 'ax-q152',
    number: 152,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Dorsey’s Welfare Subjectivism & Prudential Authority',
    sourceAnchor: 'Dale Dorsey, "Subjectivism without Desire" (2012, Philosophical Review)',
    stem: 'How does Dale Dorsey argue for *subjectivism without raw desire* in prudential axiology?',
    options: [
      'By claiming human welfare consists purely in sensory thrills.',
      'By grounding personal good in an agent’s *normative judgments or valuing attitudes* (what she takes to be good for her or values as worthwhile), avoiding counterexamples from alienated addictive urges.',
      'By adopting G. E. Moore’s non-naturalist intuitionism.',
      'By equating welfare with objective biological reproduction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dorsey separates *desiring* (which includes fleeting compulsions an agent disavows) from *valuing/normative endorsement*, building a subjectivist theory anchored in the agent’s own evaluative perspective rather than raw appetites.',
    teachingTakeaway:
      'Sophisticated subjectivism (Dorsey, Tiberius): anchor prudential good in *considered valuing*, not unreflective impulse.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory Hedonism Collapse',
        whyTempting: 'Pleasure is subjective.',
        refutation: 'Dorsey explicitly rejects hedonism in favor of value-judgment subjectivism.',
      },
      2: {
        trapName: 'Objectivist Swap',
        whyTempting: 'Uses "normative judgments."',
        refutation: 'On Dorsey’s constructivist subjectivism, the agent’s own valuing stance confers prudential authority.',
      },
      3: {
        trapName: 'Evolutionary Functionalism',
        whyTempting: 'Reproduction reflects biological flourishing.',
        refutation: 'Evolutionary fitness is wholly external to subjective prudential valuing.',
      },
    },
  },
  {
    id: 'ax-q153',
    number: 153,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Tiberius’s Value Fulfillment Theory of Well-Being',
    sourceAnchor: 'Valerie Tiberius, Well-Being as Value Fulfillment (2018)',
    stem: 'In Valerie Tiberius’s *Value Fulfillment Theory*, what converts a person’s subjective commitments into genuine well-being without slipping into paternalistic objectivism?',
    options: [
      'Requiring every citizen to adopt identical Platonic virtues.',
      'Ignoring whether values ever conflict with reality.',
      'Defining well-being as fulfilling *appropriate* values over a lifetime—where appropriateness requires emotional suitability, stability under reflection, and mutual realizability given human psychology and facts.',
      'Eliminating emotional endorsement in favor of cold calculation.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tiberius’s Value Fulfillment Theory evaluates values *internally* by their fitness for the agent’s own psychology and life-circumstances: values that chronically self-sabotage or rest on illusion fail internal appropriateness without imposing external perfectionist ideals.',
    teachingTakeaway:
      'Tiberius’s middle path: well-being is fulfilling *psychologically fitting, reflectively sustainable values*—internal realism without paternalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Objective List',
        whyTempting: 'Talk of "appropriate" values sounds objectivist.',
        refutation: 'Appropriateness is indexed to the individual’s actual emotional nature and capabilities.',
      },
      1: {
        trapName: 'Naive Desire-Fulfillment',
        whyTempting: 'Subjectivism often skips factual checks.',
        refutation: 'Tiberius builds factual suitability and coherence directly into value-fulfillment.',
      },
      3: {
        trapName: 'Hyper-Rationalism',
        whyTempting: 'Focuses on reflective stability.',
        refutation: 'Tiberius emphasizes that *emotional* resonance is essential to genuinely held values.',
      },
    },
  },
  {
    id: 'ax-q154',
    number: 154,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Crisp’s Hedonism & the Haydn vs. Oyster Problem',
    sourceAnchor: 'Roger Crisp, Reasons and the Good (2006), Ch. 4',
    stem: 'How does Roger Crisp’s *non-quantitative qualitative hedonism* answer the classic "Haydn vs. Oyster" puzzle (where an oyster lives eternally at mild comfort exceeding Haydn’s finite artistic lifetime)?',
    options: [
      'By conceding the oyster undeniably has the better life.',
      'By abandoning hedonism for Aristotle’s intellectual virtues.',
      'By claiming oysters do not exist biologically.',
      'By defending a *discontinuous/lexical* Millian qualitative standard within enjoyment itself: certain elevated aesthetic and intellectual enjoyments possess a *higher quality* of enjoyable experience that cannot be outweighed by any duration of brute oyster-comfort.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Crisp rehabilitates Mill’s qualitative hedonism: *enjoyability* varies not just in intensity and duration, but in *kind/quality*. A rich human artistic life (Haydn) can lexically surpass indefinite low-grade oyster-buzz.',
    teachingTakeaway:
      'Crisp answers Haydn vs. Oyster inside hedonism by reviving *qualitative discontinuity* in what makes experiences *enjoyable*.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure Benthamite Bullet-Biting',
        whyTempting: 'Quantity-only hedonists (like Feldman) sometimes bite this bullet.',
        refutation: 'Crisp explicitly develops qualitative discontinuity to *avoid* biting the oyster bullet.',
      },
      1: {
        trapName: 'Objective-List Capitulation',
        whyTempting: 'Haydn sounds like perfectionism.',
        refutation: 'Crisp insists the extra worth still lies inside *lived enjoyment*, not unexperienced excellence.',
      },
      2: {
        trapName: 'Empirical Dodge',
        whyTempting: 'Oysters lack human cortices.',
        refutation: 'Crisp engages the stipulative thought experiment (an immortal minimally conscious oyster) head-on.',
      },
    },
  },
  {
    id: 'ax-q155',
    number: 155,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Temkin’s Spectrum Argument & Rejection of Transitivity',
    sourceAnchor: 'Larry Temkin, Rethinking the Good (2012), Ch. 2–6',
    stem: 'In Larry Temkin’s Spectrum Argument comparing torture vs. immense numbers of mild mosquito bites, which classical axiom of axiology does Temkin urge us to *abandon*?',
    options: [
      'The *transitivity* of all-things-considered "better than" (alongside the *Essentially Comparative View*), arguing that different moral ideals apply across vast versus small-scale contrasts.',
      'The claim that torture is bad.',
      'The existence of human pain receptors.',
      'The law of identity in propositional logic.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Temkin constructs chains where step-by-step mild improvements yield *A > B > C ... > Z*, yet *Z* (universal mild mosquito bites) seems intuitively *better* than *A* (severe two-year torture). Temkin concludes that "all-things-considered better than" can be **intransitive** because which factors matter shifts with the pair compared.',
    teachingTakeaway:
      'Temkin’s radical conclusion: *A > B* and *B > C* need NOT imply *A > C* when competing evaluative principles shift salience across a spectrum.',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Skepticism Misreading',
        whyTempting: 'Rejecting transitivity looks destabilizing.',
        refutation: 'Temkin preserves firm judgments on individual pairs—torture is clearly awful.',
      },
      2: {
        trapName: 'Neurobiological Strawman',
        whyTempting: 'Mentions mosquito bites and pain.',
        refutation: 'The paradox is structural/axiological, not physiological.',
      },
      3: {
        trapName: 'Formal Logic Confusion',
        whyTempting: 'Intransitivity sounds logically inconsistent.',
        refutation: 'Preference/betterness intransitivity violates an *axiological order axiom*, not classical *A = A*.',
      },
    },
  },
  {
    id: 'ax-q156',
    number: 156,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Rachels & Temkin on Lexicality vs. Anti-Continuity',
    sourceAnchor: 'Stuart Rachels, "Counterexamples to the Transitivity of Better Than" (1998); Temkin (2012)',
    stem: 'Why does Stuart Rachels’s headache-versus-torture spectrum reveal a fatal conflict between *continuity* (aggregating small pains indefinitely) and *transitivity*?',
    options: [
      'Because headaches always cure torture.',
      'Because *any* continuous trade-off lets enough trivial headaches outweigh one agony, whereas rejecting that trade-off at the extremes while keeping local step-trade-offs (e.g., 10 years of mild headache vs. 9 years of slightly worse pain) produces a strict cycle breaking transitivity.',
      'Because nobody can tell the difference between agony and a mild itch.',
      'Because continuity requires infinite lifetimes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If you accept: (1) local trade-offs (10× pain *p* slightly reduced beats 1× slightly sharper pain), AND (2) no number of mild hangnails/headaches ever equals 10 years of agony, then stepping down intensity while scaling up duration/numbers creates a cycle: *H1 < H2 < ... < Agony < H1*!',
    teachingTakeaway:
      'Local trade-off sensitivity + global refusal of trivial-outweighing-agony = inescapable *transitivity break* (Rachels/Temkin).',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Headaches and torture are distinct harms.',
      },
      2: {
        trapName: 'Epistemic Indiscriminability',
        whyTempting: 'Sorites arguments rely on indiscernibility.',
        refutation: 'Rachels/Temkin use *clearly discernible* steps, proving this is NOT a mere epistemic Sorites.',
      },
      3: {
        trapName: 'Infinity Assumption',
        whyTempting: 'Continuity is associated with calculus.',
        refutation: 'Large *finite* populations suffice for the spectrum violation.',
      },
    },
  },
  {
    id: 'ax-q157',
    number: 157,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Kamm on Sovereign vs. Aggregative Trade-Offs',
    sourceAnchor: 'F. M. Kamm, Intricate Ethics (2007), Ch. 2',
    stem: 'In Frances Kamm’s non-consequentialist axiology of aggregation, how does she distinguish permissible aggregation (saving 5 lives over 1) from impermissible cross-category trade-offs (saving 1 life vs. curing 10 billion mild headaches)?',
    options: [
      'By claiming headaches have negative infinite disutility.',
      'By asserting that numbers never matter even when choosing between 5 deaths and 1 death.',
      'By treating harms along different *evaluative proximity/severity planes*: small non-fatal inconveniences cannot aggregate across categorical thresholds to defeat life-saving claims, though within-category comparisons (5 lives vs. 1 life) obey pairwise aggregation.',
      'By requiring utilitarian calculation in all emergency rooms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kamm defends a *pairwise/tiered* non-utilitarianism (akin to Scanlon’s contractualism): when everyone is already at stake on the survival plane, 5 beats 1; yet trivial headaches occupy an irrelevant tier that cannot aggregate to outbid someone’s *life*.',
    teachingTakeaway:
      'Kamm’s rule: aggregate *within* comparable severity bands (5 lives > 1 life), never *across* an unbridgeable gulf (billions of headaches vs. 1 life).',
    distractorAnalysis: {
      0: {
        trapName: 'Polar Reversal',
        whyTempting: 'Mentions infinity.',
        refutation: 'Even finite small harms fail to aggregate against life on Kamm’s view.',
      },
      1: {
        trapName: 'Taurekian Radicalism',
        whyTempting: 'John Taurek famously argued numbers don’t count.',
        refutation: 'Kamm explicitly *rejects* Taurek and insists 5 lives beat 1 via pairwise balancing.',
      },
      3: {
        trapName: 'Simple Consequentialist Collapse',
        whyTempting: 'Hospital triage uses utilitarian language.',
        refutation: 'Kamm’s whole project constrains utilitarian aggregation via moral claims.',
      },
    },
  },
  {
    id: 'ax-q158',
    number: 158,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Chang’s Refutation of Vagueness Accounts of Parity',
    sourceAnchor: 'Ruth Chang, "The Possibility of Parity" (2002), §4',
    stem: 'Why does Ruth Chang reject John Broome’s claim that apparent "parity" cases (like Mozart vs. Michelangelo) are merely instances of *semantic vagueness* over standard Trichotomy?',
    options: [
      'Because Chang believes Mozart and Michelangelo are strictly equal in numerical score.',
      'Because nobody knows what "better than" means in English.',
      'Because vagueness applies exclusively to baldness and heaps.',
      'Because semantic vagueness implies **arbitrary linguistic resolution** (a borderline call we could settle either way by tightening usage), whereas hard value cases exhibit *substantive evaluative collision* where neither precisification feels arbitrary—and improving one side still fails to settle the case.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chang distinguishes *resolving vagueness* (picking an arbitrary millimeter cutoff for "tall") from *substantive parity* (comparing a great chef and a great philosopher): even after maximally sharpening our terms, genuine multi-dimensional trade-offs yield a *determinate* non-trichotomous relation, not linguistic fuzziness.',
    teachingTakeaway:
      'Vagueness = linguistic boundary fuzziness; Parity = *sharp, determinate substantive clash* between qualitatively distinct excellences.',
    distractorAnalysis: {
      0: {
        trapName: 'Equality Collapse',
        whyTempting: 'Both reject better/worse.',
        refutation: 'Chang’s Small-Improvement Argument explicitly refutes strict equality.',
      },
      1: {
        trapName: 'Semantic Nihilism',
        whyTempting: 'Broome raises semantic indeterminacy.',
        refutation: 'Both Chang and Broome agree "better than" has clear paradigm applications.',
      },
      2: {
        trapName: 'Domain Restriction',
        whyTempting: 'Sorites examples use heaps and baldness.',
        refutation: 'Chang grants moral terms *can* have vagueness too—her point is that *parity* differs structurally from vagueness.',
      },
    },
  },
  {
    id: 'ax-q159',
    number: 159,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Chang’s Hybrid Voluntarism: Normative Choice Under Parity',
    sourceAnchor: 'Ruth Chang, "Grounding Practical Normativity: Going Hybrid" (2013, Philosophical Studies)',
    stem: 'When two options A and B are *on a par*, how does Ruth Chang’s *Hybrid Voluntarism* explain how an agent can have a decisive reason to choose A over B without choosing arbitrarily like Buridan’s ass?',
    options: [
      'External *given reasons* leave A and B on a par, after which the agent exercises normative *will-power*—committing to A and thereby *creating* new *will-based reasons* that make A the right choice for her.',
      'The agent flips a coin and forgets why she chose A.',
      'External objective facts secretly made A better all along.',
      'Voluntarism allows an agent to create reasons even to commit brutal murder.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chang’s Hybrid Voluntarism combines *value realism* ("given reasons" narrow choices down to parity-sets like law vs. music) with *existential voluntarism* (once given reasons run out in parity, committing our agency *generates* new self-defining will-based reasons).',
    teachingTakeaway:
      'Hybrid Voluntarism: *Given reasons* set the parity arena; *Will-based reasons* authored through commitment resolve parity non-arbitrarily.',
    distractorAnalysis: {
      1: {
        trapName: 'Coin-Flip Equivalence',
        whyTempting: 'Ties normally invite randomization.',
        refutation: 'Randomizing treats deep life-commitments as indifferent; Chang insists parity invites *commitment*, not mere coin-tossing.',
      },
      2: {
        trapName: 'Hidden Realism Retreat',
        whyTempting: 'Tempting to posit undetected differences.',
        refutation: 'By hypothesis, A and B are genuinely on a par in given reasons.',
      },
      3: {
        trapName: 'Unconstrained Decisionism',
        whyTempting: 'Pure voluntarism lets the will justify anything.',
        refutation: 'Chang’s *Hybrid* constraint restricts will-based reasons to options already *on a par* under objective given reasons.',
      },
    },
  },
  {
    id: 'ax-q160',
    number: 160,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Blackorby, Bossert & Donaldson: The Sadistic Conclusion',
    sourceAnchor: 'Charles Blackorby, Walter Bossert, & David Donaldson, Population Issues in Social Choice Theory (2005)',
    stem: 'Why does setting a strictly positive critical level (*c > 0*) in Critical-Level Utilitarianism risk triggering Arrhenius’s "Sadistic Conclusion"?',
    options: [
      'Because *c > 0* requires torturing everyone below the poverty line.',
      'Because adding ten billion sub-critical *happy* lives (*0 < u < c*) yields a huge negative sum *10⁹ × (u − c)*, making a small number of *miserable* lives (*u < 0*) rank *better* than vast numbers of happy sub-critical lives!',
      'Because Average Utilitarianism has no critical level.',
      'Because negative lives automatically become positive when *c > 0*.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In CLU with *c = 50*, each life at quality *u = 40* adds *40 − 50 = −10*. Adding 1,000 happy lives at *40* sums to *−10,000*, whereas adding one tortured life at *u = −10* sums to *−10 − 50 = −60*—making the painful addition preferable to the happy one!',
    teachingTakeaway:
      'CLU’s trade-off: setting *c > 0* cures the Repugnant Conclusion only by catching the *Sadistic Conclusion*.',
    distractorAnalysis: {
      0: {
        trapName: 'Policy Literalism',
        whyTempting: '"Sadistic" sounds like active cruelty.',
        refutation: 'It is a formal *ranking inversion* between adding negative vs. positive-but-low lives.',
      },
      2: {
        trapName: 'Irrelevant Contrast',
        whyTempting: 'Average Utilitarianism also hits Sadistic variants.',
        refutation: 'Does not explain *why* CLU triggers the Sadistic Conclusion.',
      },
      3: {
        trapName: 'Sign-Flip Error',
        whyTempting: 'None.',
        refutation: 'Negative *u* stays negative; the issue is that large sums of *(u − c)* when *u < c* grow unboundedly negative.',
      },
    },
  },
  {
    id: 'ax-q161',
    number: 161,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Parfit’s "No Difference View" on Non-Identity',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Ch. 16, §123',
    stem: 'In Parfit’s *Two Medical Programs* (Screening prevents disability in the *same* future child; Preconception Delay prevents disability by conceiving a *different* healthy child later), what does Parfit’s "No Difference View" conclude?',
    options: [
      'Only Screening is morally required because Delay harms nobody.',
      'Neither program has any moral value.',
      'If both programs cost the same and produce the same number of healthy children instead of disabled children, it makes *no moral difference* that one helps a single identical child while the other alters *which* child is born.',
      'Preconception Delay is strictly worse than causing disability intentionally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Parfit argues that morally sensitive observers see *no moral difference* between preventing a condition in the same child (Screening) and bringing into existence a different healthy child instead (Delay)—forcing us to abandon strict *person-affecting* restriction in favor of an impersonal/wide principle.',
    teachingTakeaway:
      'Parfit’s *No Difference View*: identical outcomes of disability vs. health carry identical moral reasons, whether or not numerical identity shifts.',
    distractorAnalysis: {
      0: {
        trapName: 'Narrow Person-Affecting Dogma',
        whyTempting: 'Screening visibly benefits a specific child.',
        refutation: 'Parfit uses this contrast precisely to show narrow person-affecting intuition leads to absurdly withholding funds from Preconception Delay.',
      },
      1: {
        trapName: 'Moral Skepticism',
        whyTempting: 'None.',
        refutation: 'Both programs produce substantial impersonal good.',
      },
      3: {
        trapName: 'Anti-Identity Inversion',
        whyTempting: 'Identity change feels eerie.',
        refutation: 'Conception timing changes constantly; delaying a month to avoid severe illness is standard medical advice.',
      },
    },
  },
  {
    id: 'ax-q162',
    number: 162,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Hurka’s Variable-Value Population Principle',
    sourceAnchor: 'Thomas Hurka, "Value and Population Size" (1983, Ethics)',
    stem: 'How does Thomas Hurka’s *Variable-Value Principle* attempt to steer between Total Utilitarianism (Repugnant Conclusion) and Average Utilitarianism (Absurd Empty-World / Hermit Paradox)?',
    options: [
      'By fixing population size at exactly one billion by natural law.',
      'By assigning zero value to anyone born after the year 2000.',
      'By switching randomly between Totalism and Averagism every decade.',
      'By making the marginal value of additional lives *decline asymptotically* with population size (approaching a finite ceiling *C*, acting Total-like when population is small and Average-like when population is huge).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hurka’s Variable-Value function weights total welfare by a concave factor *f(N)* that approaches a finite asymptote as *N → ∞*: small worlds benefit from adding happy people (avoiding averagism), while huge populations cannot swamp high-quality lives with sheer quantity (avoiding Z).',
    teachingTakeaway:
      'Hurka’s Variable-Value trick: act like *Total* Utilitarianism at low N, and asymptote toward *Average* Utilitarianism as N grows huge.',
    distractorAnalysis: {
      0: {
        trapName: 'Fixed-N Evasion',
        whyTempting: 'Fixed N avoids variable-population paradoxes.',
        refutation: 'Population axiology specifically asks how to compare worlds of *different* sizes.',
      },
      1: {
        trapName: 'Temporal Discounting Distortion',
        whyTempting: 'Discounting limits future weight.',
        refutation: 'Hurka’s principle is strictly *a-temporal* and depends only on population count *N*.',
      },
      2: {
        trapName: 'Ad Hoc Disjunction',
        whyTempting: 'Hybrid theories look piecemeal.',
        refutation: 'Hurka defines a smooth continuous concave weighting curve *f(N)*, though critics (like Ng and Arrhenius) show it violates *Independence of Unaffected People*.',
      },
    },
  },
  {
    id: 'ax-q163',
    number: 163,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'The Very Repugnant Conclusion (Arrhenius / Sikora)',
    sourceAnchor: 'Gustaf Arrhenius, Population Ethics (2000/2026)',
    stem: 'How does Gustaf Arrhenius’s *Very Repugnant Conclusion* sharpen Parfit’s original Repugnant Conclusion against hybrid quality-preserving theories?',
    options: [
      'It shows certain candidate axioms force a world of *many barely-positive lives PLUS millions of agonizing lives worth NOT living* to rank better than a paradise world A of solely flourishing lives.',
      'It merely repeats World Z with slightly lower GDP.',
      'It applies only when every individual is equally happy.',
      'It requires replacing all humans with non-sentient robots.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Parfit’s Repugnant Conclusion, World Z at least contains solely lives *worth living* (just barely). Arrhenius shows that theories violating strict quality safeguards (including some critical-level or total-lexical blends) can even let a world filled with *horribly miserable lives* plus vast barely-positive extras beat Paradise A.',
    teachingTakeaway:
      'Repugnant Conclusion = vast barely-happy Z beats paradise A; *Very* Repugnant Conclusion = vast barely-happy + *horribly tortured lives* beats paradise A.',
    distractorAnalysis: {
      1: {
        trapName: 'Understatement Error',
        whyTempting: 'Both carry "Repugnant" in the name.',
        refutation: 'The *Very* Repugnant Conclusion injects genuine *negative* tortured lives into the winning world.',
      },
      2: {
        trapName: 'Equality Assumption',
        whyTempting: 'World Z is usually depicted as egalitarian.',
        refutation: 'The *Very* Repugnant Conclusion explicitly exploits extreme *inequality* (agony + mediocrity).',
      },
      3: {
        trapName: 'AI Distractor',
        whyTempting: 'None.',
        refutation: 'Population ethics measures sentient welfare.',
      },
    },
  },
  {
    id: 'ax-q164',
    number: 164,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Population Intransitivity & Independence of Unaffected People',
    sourceAnchor: 'Yew-Kwang Ng, "What Should We Do About Future Generations?" (1989); Arrhenius (2000)',
    stem: 'Which structural axiom is violated by *Average Utilitarianism* and *Variable-Value Theories* whenever whether it is good to add a new happy person depends on the welfare level of distant people living on another planet?',
    options: [
      'The Principle of Reflexivity.',
      'Independence of the Welfare of Unaffected People (or Separability of Existence).',
      'Korsgaard’s Distinction Between Final and Instrumental Value.',
      'Geach’s Attributivism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Under Average Utilitarianism or Hurka’s Variable-Value view, whether adding a single happy colony at +10 improves the universe flips depending on whether an uncontacted ancient galaxy averaged +15 or +5—violating *Separability / Independence of Unaffected People*.',
    teachingTakeaway:
      'The fatal flaw of Averagism and Variable-Value views: adding a happy child can become "bad" just because distant ancients had even happier lives!',
    distractorAnalysis: {
      0: {
        trapName: 'Order-Relation Distractor',
        whyTempting: 'Social choice uses reflexivity.',
        refutation: 'Reflexivity (*A ≥ A*) holds trivially in both Average and Variable-Value functions.',
      },
      2: {
        trapName: 'Taxonomy Swap',
        whyTempting: 'Different axiology subfield.',
        refutation: 'Population separability is distinct from Korsgaard’s final/intrinsic split.',
      },
      3: {
        trapName: 'Linguistic Swap',
        whyTempting: 'Unrelated subfield.',
        refutation: 'Attributivism concerns predicates like "good," not population separability.',
      },
    },
  },
  {
    id: 'ax-q165',
    number: 165,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Hartmann’s Antinomy of Height (*Höhe*) vs. Strength (*Stärke*)',
    sourceAnchor: 'Nicolai Hartmann, Ethics, Vol. II: Moral Values (1932), Ch. 24',
    stem: 'In Nicolai Hartmann’s phenomenology of value, what is the fundamental "Law of Height and Strength" (*Höhe und Stärke*) governing lower vital/utility values versus higher moral/spiritual values?',
    options: [
      'Higher values are always causally stronger and harder to destroy.',
      'Lower values have zero genuine axiological reality.',
      'Higher values (like justice or artistic nobility) possess greater *axio-normative height* (*Höhe*), whereas lower values (like bodily health, food, and property safety) possess greater *foundational strength* (*Stärke*)—violating lower ones is graver, while fulfilling higher ones is nobler.',
      'Height and strength are identical numerical quantities.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hartmann formulates an essential polarity: *Strength* goes down (murder/starvation ruins everything above), while *Height* goes up (altruism, wisdom, and beauty ennoble). Thus basic survival-protection outranks high artistic refinement in urgency (*strength*), even though art/virtue stand higher in *dignity*.',
    teachingTakeaway:
      'Hartmann’s Polarity: *Strength* = urgency of base values (don’t murder/starve); *Height* = nobility of higher values (heroic virtue/art).',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Optimism Inversion',
        whyTempting: 'Platonism equates highest with most powerful.',
        refutation: 'Hartmann insists the highest values are the *most fragile* and dependent on the base.',
      },
      1: {
        trapName: 'Ascetic Erasure',
        whyTempting: 'Higher values seem superior.',
        refutation: 'Hartmann stresses lower goods are indispensable *foundations* carrying strong moral prohibitions.',
      },
      3: {
        trapName: 'Monistic Collapse',
        whyTempting: 'Utilitarians collapse urgency and nobility onto one scale.',
        refutation: 'Hartmann’s entire contribution is separating these two inverse dimensions.',
      },
    },
  },
  {
    id: 'ax-q166',
    number: 166,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Scheler’s *Ressentiment* and Subversion of Objective Value Order',
    sourceAnchor: 'Max Scheler, Ressentiment (1912); Formalism in Ethics (1913–16)',
    stem: 'In Max Scheler’s axiological critique of modernity, how does *ressentiment* distort genuine value perception (*Wertfühlen*)?',
    options: [
      'It causes agents to see more intrinsic goods than actually exist.',
      'It proves value realism is false because tastes differ.',
      'It exclusively motivates aristocrats to admire physical strength.',
      'Out of repressed envy and impotence toward unreachable higher values (nobility, beauty, vital excellence), the agent *falsifies the value hierarchy itself*—elevating mere utility, petty comfort, or egalitarian leveling above genuinely higher values.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike Nietzsche—who treated *ressentiment* as creating moral objectivity out of nothing—Scheler argues an *objective a priori hierarchy of values* exists, and *ressentiment* is a pathological *value-blindness/inversion* ("sour grapes" raised to a worldview) elevating utility over nobility.',
    teachingTakeaway:
      'Scheler’s twist on Nietzsche: *ressentiment* doesn’t invent morality—it *corrupts* our perception of an objective value hierarchy by demoting unattainable excellence.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Perception Error',
        whyTempting: 'Illusions can fabricate things.',
        refutation: '*Ressentiment* *blinds* or *inverts* higher ranks rather than discovering extra values.',
      },
      1: {
        trapName: 'Relativist Surrender',
        whyTempting: 'Value distortion suggests subjectivity.',
        refutation: 'Diagnosis of "illusion" presupposes an *objective* value order against which illusion is measured.',
      },
      2: {
        trapName: 'Social Polarity Flip',
        whyTempting: 'Nietzsche associates "master morality" with aristocrats.',
        refutation: 'Both Nietzsche and Scheler diagnose *ressentiment* as rooted in *impotent* reactivity, not aristocratic flourishing.',
      },
    },
  },
  {
    id: 'ax-q167',
    number: 167,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'McDowell’s Shapelessness Hypothesis on Thick Concepts',
    sourceAnchor: 'John McDowell, "Non-Cognitivism and Rule-Following" (1981)',
    stem: 'What is John McDowell’s "shapelessness thesis" directed against R. M. Hare’s attempt to disentangle thick concepts into a purely descriptive criterion plus a thin evaluative endorsement?',
    options: [
      'From the standpoint of purely neutral non-evaluative physics or psychology, the extensions of thick concepts like *cruel* or *kind* form *no unified descriptive shape*—you can only project the concept onto new cases by sharing the evaluative sensibility that explains *why* those acts belong together.',
      'Thick ethical concepts apply only to irregular geometric polygons.',
      'Descriptive language is strictly meaningless unless formalized in first-order logic.',
      'Evaluative judgments have no connection to empirical perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'McDowell argues that a disembodied neutral observer lacking our evaluative sensibility could never predict which novel behaviors count as *tactless*, *courageous*, or *cruel*—the concept’s descriptive extension is "shapeless" with respect to the evaluative point.',
    teachingTakeaway:
      'McDowell’s Shapelessness Thesis: without grasping the *evaluative point*, the descriptive instances of a thick concept fall apart into an unlearnable heap.',
    distractorAnalysis: {
      1: {
        trapName: 'Geometric Pun',
        whyTempting: '"Shapeless" visually suggests geometry.',
        refutation: 'Here "shapelessness" means *lack of unified descriptive pattern* without evaluative salience.',
      },
      2: {
        trapName: 'Positivist Logicism',
        whyTempting: 'Logical positivists criticized ordinary ethics.',
        refutation: 'McDowell is a Wittgensteinian quietist opposing formalist reductionism.',
      },
      3: {
        trapName: 'Anti-Empiricism',
        whyTempting: 'Separates evaluation from neutral physics.',
        refutation: 'McDowell defends *moral perception*—our evaluative sensibility perceives real worldly properties directly.',
      },
    },
  },
  {
    id: 'ax-q168',
    number: 168,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Väyrynen on Thick Concepts as Pragmatic Presuppositions',
    sourceAnchor: 'Pekka Väyrynen, The Lewd, the Rude and the Nasty (2013)',
    stem: 'How does Pekka Väyrynen offer a sophisticated "separabilist" defense against McDowell and Williams’s claim that evaluation is *semantically* fused inside thick concepts?',
    options: [
      'By claiming thick terms have zero evaluative associations in conversation.',
      'By arguing that the evaluative component of words like *lewd* or *rude* is *not* part of their literal semantic truth-conditional content, but instead a *pragmatic presupposition or conversational implication* ("not-at-issue content")—allowing semantic disentangling.',
      'By proving Bernard Williams never wrote about thick concepts.',
      'By eliminating thin concepts like "good" and "right" from English.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Väyrynen observes that in negations or conditional contexts ("If that joke wasn’t *lewd*, it was still harmless"), the evaluative attitude often *projects* like a linguistic presupposition rather than ordinary semantic entailment—reviving a pragmatic version of separability.',
    teachingTakeaway:
      'Väyrynen’s linguistic move: thick terms carry evaluation via *pragmatic presupposition / not-at-issue background*, keeping literal semantics descriptive.',
    distractorAnalysis: {
      0: {
        trapName: 'Radical Elimination',
        whyTempting: 'Separabilism strips semantic evaluation.',
        refutation: 'Väyrynen fully acknowledges thick terms *reliably convey* evaluation pragmatically in normal speech.',
      },
      2: {
        trapName: 'False Historical Claim',
        whyTempting: 'None.',
        refutation: 'Väyrynen engages Williams directly as his primary target.',
      },
      3: {
        trapName: 'Thin-Concept Erasure',
        whyTempting: 'Reverse of thick-first priorities.',
        refutation: 'Separabilists typically rely on *thin* evaluation as the explanatory core.',
      },
    },
  },
  {
    id: 'ax-q169',
    number: 169,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'D’Arms & Jacobson on Rationality vs. Morality of Sentiments',
    sourceAnchor: 'Justin D’Arms & Daniel Jacobson, "The Significance of Recalcitrant Emotion" (2003)',
    stem: 'When analyzing *envy* or *contempt*, why do D’Arms and Jacobson resist moralized definitions claiming "envy is *never* fitting because envy is a deadly sin"?',
    options: [
      'Because they endorse acting spitefully out of envy whenever convenient.',
      'Because deadly sins belong strictly to medieval economics.',
      'Because conflating *whether an emotion fits its evaluative object* (e.g., whether a rival genuinely enjoys an enviable good one lacks) with *whether feeling it is morally admirable* blocks our ability to understand human evaluative sensibilities.',
      'Because envy is identical to compassionate love.',
    ],
    correctIndex: 2,
    correctExplanation:
      'D’Arms & Jacobson show that *fittingness* for emotions tracks distinctive natural-sentimental shapes (the enviable, the shameful, the funny), whereas moral criticism evaluates the *ethics* of harboring or acting on those emotions—separate normative axes.',
    teachingTakeaway:
      'Even a morally undesirable emotion like *envy* can track a *fitting* evaluative shape ("my rival holds a genuine good I lack").',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Endorsement Confusion',
        whyTempting: 'Calling envy "fitting" sounds like praising it.',
        refutation: '"Fitting" (correctness to object) ≠ "all-things-considered good to feel or act upon."',
      },
      1: {
        trapName: 'Historical Dismissal',
        whyTempting: 'Uses religious phrasing.',
        refutation: 'D’Arms & Jacobson tackle secular neo-Aristotelian moralism, not medieval theology.',
      },
      3: {
        trapName: 'Affective Collapse',
        whyTempting: 'Both involve social comparison.',
        refutation: 'Love wills the other’s good; envy pains at lacking a rival’s good.',
      },
    },
  },
  {
    id: 'ax-q170',
    number: 170,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Anderson’s Critique of Contingent Cost-Benefit Commodification',
    sourceAnchor: 'Elizabeth Anderson, Value in Ethics and Economics (1993), Ch. 9',
    stem: 'Why does Elizabeth Anderson argue that turning pristine wilderness, human organs, or political speech into priced commodities in cost-benefit analysis does not merely mismeasure their value, but *changes and degrades* the goods themselves?',
    options: [
      'Because pricing goods uses inaccurate statistical sampling.',
      'Because cost-benefit analysis forbids using calculators.',
      'Because market prices always drop to zero over time.',
      'Because certain goods—such as citizenship, bodily integrity, and sacred ecosystems—are *constituted* by shared non-market norms of respect and stewardship; subjecting them to willingness-to-pay pricing corrupts the social practice that realizes them.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Anderson develops *constitutive commodification critique*: willingness-to-pay ("how much would you pay to save this canyon?") forces citizens to adopt *consumer* valuation where *citizen/trustee* valuation is appropriate, eroding civic and ecological norms.',
    teachingTakeaway:
      'Anderson’s warning: market valuation isn’t a neutral thermometer—applying *price* actively displaces *respect, citizenship, and love*.',
    distractorAnalysis: {
      0: {
        trapName: 'Technical Measurement Objection',
        whyTempting: 'Economists debate survey bias ("contingent valuation").',
        refutation: 'Anderson’s objection holds *even if* economists achieved zero survey noise—the category of pricing itself is wrong.',
      },
      1: {
        trapName: 'Technophobia Caricature',
        whyTempting: 'Critiques economic quantification.',
        refutation: 'Anderson welcomes markets for *commodities* (shoes, wheat) while fencing off non-commodity spheres.',
      },
      2: {
        trapName: 'Price Deflation Fallacy',
        whyTempting: 'None.',
        refutation: 'Even an astronomically *high* price still treats a person’s vote or friendship as something sellable.',
      },
    },
  },
  {
    id: 'ax-q171',
    number: 171,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Thomson’s Typology: Ways of Being Good',
    sourceAnchor: 'Judith Jarvis Thomson, Normativity (2008), Ch. 1–2',
    stem: 'In Judith Jarvis Thomson’s neo-Geachian *Normativity*, what fundamental error does she accuse Moore and Ross of committing when they assert that "pleasure is simply good"?',
    options: [
      'Reifying an abstract adjective into a phantom property ("goodness simpliciter") instead of recognizing that all legitimate value claims belong to specific *goodness-fixing kinds* or *ways of being good* (good for X, good at φ-ing, good *K*).',
      'Failing to distinguish hedonic tone from intensity.',
      'Ignoring ancient Indian *puruṣārtha* classifications.',
      'Rejecting the existence of human pleasure altogether.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thomson argues there is no such property as pure, unindexed "being good" (*good simpliciter*); every coherent evaluative judgment is indexed to a *way of being good* (beneficial *for* someone, *skillful at* something, *excellent specimen of* a goodness-fixing kind *K*).',
    teachingTakeaway:
      'Thomson’s challenge to Moore: ask "Good *in what way*?" (*for* whom, *at* what, or *as what kind*?)—never let "good" float free.',
    distractorAnalysis: {
      1: {
        trapName: 'Hedonic Sub-Debate',
        whyTempting: 'Mentions pleasure.',
        refutation: 'Thomson’s target is *meta-axiological* ("good" as non-natural property), not internal to hedonism.',
      },
      2: {
        trapName: 'Comparative Omission',
        whyTempting: 'Indian taxonomy exists.',
        refutation: 'Thomson’s critique targets Moore and Ross inside analytic normativity.',
      },
      3: {
        trapName: 'Hedonic Nihilism',
        whyTempting: 'Denies "pleasure is good simpliciter."',
        refutation: 'Thomson gladly affirms pleasure is normally *good for* the person feeling it—just not "good simpliciter."',
      },
    },
  },
  {
    id: 'ax-q172',
    number: 172,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Korsgaard’s Kantian Agency Grounding vs. Relational Realism',
    sourceAnchor: 'Christine Korsgaard, "Two Distinctions in Goodness" (1983); Rabinowicz & Rønnow-Rasmussen (2000)',
    stem: 'Where do Wlodek Rabinowicz and Toni Rønnow-Rasmussen agree with Christine Korsgaard—and where do they sharply *part ways*—concerning *extrinsic final value*?',
    options: [
      'They agree that only subjective states have final value, while rejecting final objects.',
      'They agree that *final value* can depend on *extrinsic/relational* properties (like Napoleon’s hat), but reject Korsgaard’s Kantian claim that all final value is *conferred by rational human valuation*, arguing relational facts make the object itself *fitting to favor* objectively.',
      'They reject Korsgaard’s distinction between intrinsic and final completely.',
      'They conclude that Napoleon’s hat has zero historical significance.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both camps dismantle the Moorean equation *final = intrinsic*. Yet Korsgaard is a Kantian *constructivist* (rational choice/valuation *confers* value onto ends), whereas Rabinowicz & Rønnow-Rasmussen use fitting-attitude realism: the relational history itself makes valuing the object *objectively fitting*.',
    teachingTakeaway:
      'Same taxonomy, opposite meta-ethics: Korsgaard grounds relational final value in *human rational valuing*; R&R-R ground it in *objective fittingness*.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjective-State Retreat',
        whyTempting: 'Hedonism limits finality to experiences.',
        refutation: 'Both Korsgaard and R&R-R affirm concrete external *objects* (Wilderness, Napoleon’s hat) bear final value.',
      },
      2: {
        trapName: 'Moorean Backtrack',
        whyTempting: 'Defending realism sounds Moorean.',
        refutation: 'R&R-R explicitly praise Korsgaard’s two-distinctions breakthrough before pivoting on its Kantian metaphysics.',
      },
      3: {
        trapName: 'Example Distortion',
        whyTempting: 'None.',
        refutation: 'Napoleon’s hat / Diana’s dress are R&R-R’s flagship cases for relational final value.',
      },
    },
  },
  {
    id: 'ax-q173',
    number: 173,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Bradley’s State-of-Affairs Defense of Intrinsic Value',
    sourceAnchor: 'Ben Bradley, "Extrinsic Value" (1998); "Intrinsic Value" (2006)',
    stem: 'How does Ben Bradley defend classical Moorean *intrinsic value* against Korsgaard and Rønnow-Rasmussen’s examples of "extrinsic final value" like Abraham Lincoln’s pen?',
    options: [
      'By insisting Lincoln’s pen is an ordinary worthless plastic ballpoint.',
      'By switching to Geachian attributivism.',
      'By arguing the true bearer of non-instrumental value is not the physical *pen* alone, but the *complex state of affairs* [that this pen was used by Lincoln and is preserved]—whose value supervenes strictly on internal relations *intrinsic to that state of affairs*.',
      'By claiming states of affairs do not exist in ontology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bradley’s "Procrustean" Moorean move shifts the ontological bearer from the physical *thing* (the pen) to the *state of affairs / proposition* (*[Lincoln signed the Emancipation Proclamation with pen P]*). Because Lincoln and his act are *internal* parts of that state of affairs, its value becomes intrinsic to the state!',
    teachingTakeaway:
      'Bradley’s state-of-affairs maneuver absorbs relational final value back into Moorean intrinsicness—at the risk of proliferating vast holistic states.',
    distractorAnalysis: {
      0: {
        trapName: 'Devaluation Dodge',
        whyTempting: 'Denies museum artifacts carry value.',
        refutation: 'Bradley grants the historical significance is real and non-instrumental.',
      },
      1: {
        trapName: 'Attributivist Pivot',
        whyTempting: 'Thomson uses attributivism.',
        refutation: 'Bradley is a staunch defender of Moorean predicative intrinsic goodness.',
      },
      3: {
        trapName: 'Nominalist Rejection',
        whyTempting: 'Thing-axiologists dislike propositions.',
        refutation: 'Bradley explicitly champions *facts/states of affairs* as the sole bearers of intrinsic value.',
      },
    },
  },
  {
    id: 'ax-q174',
    number: 174,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Puruṣārtha Priority: Kauṭilya’s Artha vs. Mokṣa Primacy',
    sourceAnchor: 'Kauṭilya, Arthaśāstra I.7; Vātsyāyana, Nyāyasūtrabhāṣya',
    stem: 'How does Kauṭilya’s *Arthaśāstra* (I.7) calibrate the hierarchy among *dharma*, *artha*, and *kāma* differently from renunciate *mokṣa*-first traditions like Advaita Vedānta?',
    options: [
      'Kauṭilya completely eliminates *dharma* and *kāma* in favor of ascetic solitude.',
      'Advaita Vedānta ranks material wealth (*artha*) as the supreme metaphysical end.',
      'Both traditions treat *kāma* (sensory pleasure) as the sole unconditional good.',
      'While Advaita subordinates worldly *trivarga* (*abhyudaya*) to *mokṣa* (*niḥśreyasa*) as the lone inexhaustible good, Kauṭilya argues that in civic statecraft *artha* (material prosperity) is *foundational* (*artha eva pradhānaḥ*) because both *dharma* and *kāma* depend on material security for their realization.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Kauṭilya’s political axiology treats *artha* as the *material root* enabling *dharma* and *kāma* without overturning dharma’s moral normativity (comparing nicely to Hartmann’s "strength" of lower values), whereas soteriological Advaita and Nyāya rank *niḥśreyasa / mokṣa* highest in *axio-ontological height*.',
    teachingTakeaway:
      'Kauṭilya’s *artha* = foundational *strength* (enabling conditions for civic flourishing); *mokṣa* = supreme *height* (unconditioned liberation).',
    distractorAnalysis: {
      0: {
        trapName: 'Machiavellian Caricature',
        whyTempting: 'Kauṭilya is often compared to Machiavelli.',
        refutation: 'In *Arthaśāstra* I.7, Kauṭilya explicitly counsels *harmonizing* *trivarga* without letting *artha* or *kāma* break *dharma*.',
      },
      1: {
        trapName: 'Tradition Inversion',
        whyTempting: 'Simply flips the two views.',
        refutation: 'Advaita views *artha* as exhaustible and illusory relative to non-dual liberation (*mokṣa*).',
      },
      2: {
        trapName: 'Cārvāka Projection',
        whyTempting: 'Cārvāka materialists elevate *kāma*.',
        refutation: 'Neither Kauṭilya nor Advaita reduces human ends to pure *kāma*.',
      },
    },
  },
  {
    id: 'ax-q175',
    number: 175,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Carlson’s Critique of Additive Separability in Organic Unities',
    sourceAnchor: 'Erik Carlson, "Organic Unities, Non-Trade-Off, and the Additivity of Intrinsic Value" (2001/2007)',
    stem: 'In Erik Carlson’s formal analysis of G. E. Moore’s Principle of Organic Unities, what makes genuine *failure of additive separability* structurally deeper than mere measurement difficulty?',
    options: [
      'A whole *W = (A, B)* can reverse or vary its incremental contribution *v(A ∪ C) − v(C)* depending on which context *C* accompanies *A*—so no unique context-free numerical "basic intrinsic value" can simply be summed across disjoint world-parts.',
      'Addition fails only when irrational numbers appear.',
      'Disjoint parts of a world can never be evaluated simultaneously.',
      'Moore’s Principle actually confirms additive separability everywhere.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carlson proves that if organic interaction (like desert, contrast, or proportional response) crosses world-parts, *marginal contribution* depends on background context *C*, violating standard additive separability axioms unless every interacting unit is packed into one giant non-separable whole.',
    teachingTakeaway:
      'Carlson’s formal theorem: cross-part organic unities break *additive separability*, forcing either holistic world-evaluation or strict atomization.',
    distractorAnalysis: {
      1: {
        trapName: 'Numerical Distractor',
        whyTempting: 'Separability uses real-valued utility functions.',
        refutation: 'Irrational reals obey addition; *organic interaction* breaks *independence* across components.',
      },
      2: {
        trapName: 'Epistemic Limit Confusion',
        whyTempting: 'Evaluating whole worlds is hard.',
        refutation: 'Carlson’s point is *mathematical-axiological impossibility* of an additive representation, not cognitive effort.',
      },
      3: {
        trapName: 'Exact Opposite Claim',
        whyTempting: 'None.',
        refutation: 'Moore’s Organic Unities is the classic *denial* of additivity.',
      },
    },
  },
  {
    id: 'ax-q176',
    number: 176,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Hurka’s Proportionality & Neutral Attitudes',
    sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001), Ch. 3–4',
    stem: 'In Thomas Hurka’s formal virtue axiology, what problem arises if someone loves an *intrinsically good* object *excessively* (out of proportion to its true value) relative to a greater good?',
    options: [
      'Loving any good to infinite degree is always maximally virtuous.',
      'Hurka’s *Proportionality Principle* holds that virtue requires matching the *intensity* of loving/hating to the *magnitude* of the object’s value—so loving a trivial comfort fanatically while barely caring about human suffering exhibits *disproportionality* (a moral defect or reduced virtue).',
      'Neutral objects must always be hated intensely.',
      'Proportionality eliminates all moral distinctions between loving good and loving evil.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hurka complements his sign-polarity rule with *Comparative Proportionality*: if *X* is far better than *Y* (say, saving a child vs. enjoying gelato), caring vastly more about gelato than the child is *axiologically vicious/disproportionate*, even though gelato is mildly good.',
    teachingTakeaway:
      'Hurka’s two checks: (1) *Sign alignment* (love good, hate bad), AND (2) *Proportionality* (match care-intensity to value-magnitude).',
    distractorAnalysis: {
      0: {
        trapName: 'Unbounded Polarity Fallacy',
        whyTempting: 'Positive × Positive looks infinitely scalable.',
        refutation: 'Unbounded love for minor goods creates absurdities like preferring a petty indulgence over saving lives.',
      },
      2: {
        trapName: 'Misplaced Negativity',
        whyTempting: 'Mentions neutral objects.',
        refutation: 'Neutral objects warrant *indifference*, not intense hatred.',
      },
      3: {
        trapName: 'Scale Collapse',
        whyTempting: 'Proportionality shifts focus to ratios.',
        refutation: 'Sign reversal (loving evil) remains strictly worse than merely mis-scaling goods.',
      },
    },
  },
  {
    id: 'ax-q177',
    number: 177,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Von Wright’s Holistic Preference Logic Over State-Descriptions',
    sourceAnchor: 'Georg Henrik von Wright, The Logic of Preference (1963), §3–4',
    stem: 'How does von Wright’s *holistic* interpretation of preference (*p P q*) translate an ordinary partial preference ("I prefer *p* to *q*") into unambiguous comparisons among complete possible worlds?',
    options: [
      'By checking only whether *p* contains more words than *q*.',
      'By equating *p P q* with "I prefer *p* in at least one odd-numbered world."',
      'Through *conjunctive expansion*: *p P q* holds *ceteris paribus* iff for every complete conjunction *C* of all other atomic propositions, the total world *(p ∧ ¬q ∧ C)* is preferred to *(¬p ∧ q ∧ C)*.',
      'By rejecting logical conjunction altogether.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Von Wright uses Carnapian state-descriptions (*C*) covering every independent background proposition: *p* is *holistically/ceteris-paribus* better than *q* iff swapping *q* for *p* improves *every* uniform background context *C*.',
    teachingTakeaway:
      'Von Wright’s *conjunctive expansion* avoids apples-to-oranges comparisons by holding every background feature *C* identical across *p* and *q*.',
    distractorAnalysis: {
      0: {
        trapName: 'Syntactic Length Pun',
        whyTempting: 'None.',
        refutation: 'Preference logic evaluates semantic propositions/states, not string length.',
      },
      1: {
        trapName: 'Existential Dilution',
        whyTempting: 'Weakens universal quantification.',
        refutation: 'Existential preference in one cherry-picked world would allow *both* *p P q* and *q P p* simultaneously!',
      },
      3: {
        trapName: 'Logic Rejection',
        whyTempting: 'Halldén noted conjunction traps.',
        refutation: 'Von Wright retains full Boolean conjunction precisely to specify complete world-states *C*.',
      },
    },
  },
  {
    id: 'ax-q178',
    number: 178,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Zimmerman’s Basic Intrinsic Value (BIV) & Eliminating Double Counting',
    sourceAnchor: 'Michael J. Zimmerman, The Nature of Intrinsic Value (2001), Ch. 5',
    stem: 'Why does Michael J. Zimmerman restrict summation of world-value strictly to *Evaluatively Basic Intrinsic Value States* (BIVs) rather than summing every true proposition or overlapping state of affairs?',
    options: [
      'Because ordinary true propositions never contain value.',
      'Because Zimmerman believes only one single atomic fact exists in the universe.',
      'Because *basic* states are determined by democratic polling.',
      'Because summing overlapping states like *[Alice is happy]*, *[Bob is happy]*, and their conjunction *[Alice and Bob are happy]* would *double-count* the same intrinsic value indefinitely across logical combinations.',
    ],
    correctIndex: 3,
    correctExplanation:
      'If every true state of affairs with positive intrinsic value were summed, conjoining and disjoining valuable facts would multiply a world’s score without limit. Zimmerman defines *BIVs* as maximally fine-grained, evaluatively non-overlapping units whose values sum cleanly without double-counting.',
    teachingTakeaway:
      'BIVs (Basic Intrinsic Value States) prevent logical double-counting by summing only *minimal, non-overlapping* bearers of intrinsic value.',
    distractorAnalysis: {
      0: {
        trapName: 'Value Nihilism',
        whyTempting: 'Overstates restriction to BIVs.',
        refutation: 'Non-basic states still *have* derivative intrinsic value; they just cannot be added alongside their constituent BIVs.',
      },
      1: {
        trapName: 'Spinozistic Monism',
        whyTempting: 'Holism sometimes merges everything.',
        refutation: 'Zimmerman’s atomism posits *many* distinct BIVs per world.',
      },
      2: {
        trapName: 'Conventionalist Parody',
        whyTempting: 'None.',
        refutation: 'BIV structure is determined by metaphysical/axiological supervenience, not polling.',
      },
    },
  },
  {
    id: 'ax-q179',
    number: 179,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Scanlon’s Redundancy Claim: "Value Doesn’t Add Reasons"',
    sourceAnchor: 'T. M. Scanlon, What We Owe to Each Other (1998), Ch. 2',
    stem: 'In T. M. Scanlon’s Buck-Passing Account, what motivates his "redundancy objection" against G. E. Moore’s view that *goodness* is an independent reason-giving property?',
    options: [
      'If a resort’s beauty, serenity, and friendliness already give us reasons to visit, adding "and it’s good!" does not supply an extra increment of reason—because "being good" just *is* having those natural reason-giving features.',
      'Because Scanlon denies that beauty or friendliness give reasons.',
      'Because Scanlon thinks Moore was a strict hedonist.',
      'Because natural properties can never be perceived by humans.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scanlon uses the "resort" intuition: once you list the first-order features (sunny weather, vibrant culture, scenic ocean), saying "plus, it is *good*" does not add a *fourth* reason alongside them—goodness is second-order.',
    teachingTakeaway:
      'Scanlon’s Redundancy Test: listing "plus it’s good!" after listing all good-making properties adds zero independent justificatory weight.',
    distractorAnalysis: {
      1: {
        trapName: 'First-Order Skepticism',
        whyTempting: 'Reverses Scanlon’s thesis.',
        refutation: 'Scanlon treats first-order features as the *genuine* primary reason-givers.',
      },
      2: {
        trapName: 'Historical Misattribution',
        whyTempting: 'Sidgwick was a hedonist.',
        refutation: 'Moore famously argued against hedonism via organic unities and pluralism.',
      },
      3: {
        trapName: 'Epistemic Skepticism',
        whyTempting: 'Moore worried about non-natural epistemology.',
        refutation: 'Natural features (sunshine, relief of pain) are straightforwardly perceivable.',
      },
    },
  },
  {
    id: 'ax-q180',
    number: 180,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Crisp’s "Purely Formal" Objection vs. Substantive Buck-Passing',
    sourceAnchor: 'Roger Crisp, Reasons and the Good (2006), Ch. 2',
    stem: 'How does Roger Crisp counter Scanlon’s claim that "goodness" passes the normative buck down to natural properties like pleasure?',
    options: [
      'By claiming pleasure gives no reason to seek it.',
      'By arguing that *being pleasant* gives a reason to pursue an activity precisely *because* enjoyment is substantively *good* (well-being-enhancing)—meaning substantive value explains the reason rather than being a merely redundant formal wrapper.',
      'By accepting emotivism about value.',
      'By claiming reasons only exist for non-conscious stones.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Crisp accepts Scanlon’s formal claim for *thin/generic* goodness in some contexts, yet insists that for *substantive goods* like enjoyment, *goodness* (being good for the subject) is the deepest normative ground explaining *why* the sensation provides a reason.',
    teachingTakeaway:
      'Crisp vs. Scanlon: Does "pleasant" explain "good" via reasons (Scanlon), or does "good/enjoyable" explain why we have a reason (Crisp)?',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Hedonic Reversal',
        whyTempting: 'Inverts Crisp’s own view.',
        refutation: 'Crisp defends hedonism as a core prudential good.',
      },
      2: {
        trapName: 'Non-Cognitivist Swap',
        whyTempting: 'Rejecting Scanlon might sound anti-realist.',
        refutation: 'Crisp is a substantive intuitionist moral realist.',
      },
      3: {
        trapName: 'Inanimate Scope Error',
        whyTempting: 'None.',
        refutation: 'Reasons apply specifically to rational agents.',
      },
    },
  },
  {
    id: 'ax-q181',
    number: 181,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Way’s Transmission View & the Wrong Kind of Reasons',
    sourceAnchor: 'Jonathan Way, "Transmission Principles and the Wrong Kind of Reasons" (2012)',
    stem: 'How does Jonathan Way’s *Transmission View* try to isolate wrong-kind reasons for attitudes like admiration or fear without abandoning Fitting-Attitude Theory?',
    options: [
      'By denying that instrumental transmission of reasons ever happens.',
      'By assuming demons always lie about threats.',
      'By arguing that a reason to *get* yourself to hold attitude A (e.g., an evil demon’s bribe) is merely a *transmitted instrumental reason* derived from the good consequences of having A—not a *basic reason* for A itself, whereas value tracks only basic/right-kind reasons.',
      'By reducing all reasons to linguistic conventions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Way invokes instrumental transmission: when admiring mud saves your life, your reason is actually for *bringing about* the state of admiring mud as a means to survival. Value, by contrast, is defined solely by *non-transmitted* (object-given) reasons for the attitude.',
    teachingTakeaway:
      'Way’s WKR filter: wrong-kind reasons are *instrumentally transmitted* from the payoff of *inducing* the attitude, not non-instrumental reasons for the attitude itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Instrumental Paradox',
        whyTempting: 'Critiques instrumental reasons for attitudes.',
        refutation: 'Way explicitly *uses* instrumental transmission from ends to means to diagnose WKR.',
      },
      1: {
        trapName: 'Scenario Rejection',
        whyTempting: 'Evades the demon setup.',
        refutation: 'Way grants the demon’s threat is credible and effective.',
      },
      3: {
        trapName: 'Conventionalist Shift',
        whyTempting: 'None.',
        refutation: 'Transmission principles are structural laws of practical rationality.',
      },
    },
  },
  {
    id: 'ax-q182',
    number: 182,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Danielsson & Olson’s Two-Tier Correctness vs. Reasons Solution',
    sourceAnchor: 'Sven Danielsson & Jonas Olson, "Brentano and the Buck-Passers" (2007)',
    stem: 'How do Sven Danielsson and Jonas Olson resolve the Wrong Kind of Reasons (WKR) problem by reviving Brentano’s *correctness* (*Richtigkeit*) rather than Scanlonian *reasons*?',
    options: [
      'By collapsing correctness into financial profitability.',
      'By claiming no attitude can ever be incorrect.',
      'By denying Brentano’s connection between value and love.',
      'By distinguishing *content-reasons* (which bear on the *correctness* of loving/preferring X, thereby constituting X’s goodness) from *holding-reasons* (practical reasons why it is advantageous to possess the attitude, which leave X’s value untouched).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Danielsson & Olson argue that modern buck-passers walked into WKR by replacing Brentanian *fittingness/correctness* with generic *reasons*. A demon gives a *holding-reason* to induce mud-admiration, never a *content-reason* making mud-admiration *correct*.',
    teachingTakeaway:
      'Danielsson & Olson’s Brentanian fix: *Content-reasons* (correctness of admiring X) determine value; *Holding-reasons* (payoffs of admiring X) are WKR.',
    distractorAnalysis: {
      0: {
        trapName: 'Economic Collapse',
        whyTempting: 'None.',
        refutation: 'They defend irreducible normative *correctness* (*Richtigkeit*).',
      },
      1: {
        trapName: 'Subjectivist Permissiveness',
        whyTempting: 'Attitudes seem personal.',
        refutation: 'Brentanian value theory insists attitudes can be objectively *correct* or *incorrect*.',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'They critique Scanlon.',
        refutation: 'They actively *rehabilitate* Brentano’s "correct love" against contemporary buck-passers.',
      },
    },
  },
  {
    id: 'ax-q183',
    number: 183,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Parfit’s "Stranger on a Train" Critique of Unrestricted Desire Theory',
    sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), Appendix I',
    stem: 'In Parfit’s famous thought experiment, you meet a sick stranger on a train, sincerely wish she recovers, and never see or hear of her again. Years later she recovers unknown to you. What does this prove against *Unrestricted* Desire-Fulfillment Theory?',
    options: [
      'Since her unknown recovery fulfills your genuine desire yet intuitively fails to make *your life* go better, desire theories must restrict welfare-relevant desires (e.g., to desires *about one’s own life* or requiring *experience/awareness*).',
      'That wishing strangers well is morally wrong.',
      'That you secretly experienced telepathic joy.',
      'That only negative desires count toward well-being.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Unrestricted Desire Theory counts *any* satisfied desire—including disinterested wishes for strangers, ancient astronomy, or distant galaxies—as increasing *your* well-being, which explodes the boundary between *my life going well* and *the world going as I wish*.',
    teachingTakeaway:
      'Stranger on a Train: fulfilling non-self-referential desires you never even learn about cannot plausibly raise *your* personal well-being.',
    distractorAnalysis: {
      1: {
        trapName: 'Moralizing Irrelevance',
        whyTempting: 'None.',
        refutation: 'Parfit praises sympathy; the question is purely about *prudential welfare* boundaries.',
      },
      2: {
        trapName: 'Epistemic Violation',
        whyTempting: 'Adds awareness to save the theory.',
        refutation: 'The case explicitly stipulates you *never* find out she recovered.',
      },
      3: {
        trapName: 'Polarity Inversion',
        whyTempting: 'None.',
        refutation: 'Unrestricted theory counts all satisfied desires positively regardless of topic.',
      },
    },
  },
  {
    id: 'ax-q184',
    number: 184,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Heathwood’s Subjective Desire-Satisfaction Reduction',
    sourceAnchor: 'Chris Heathwood, "Desire Satisfactionism and Hedonism" (2006)',
    stem: 'How does Chris Heathwood resolve the tension between *Hedonism* and *Desire-Satisfactionism* (while defending Desire Theory against Nozick’s Experience Machine or remote-desire objections)?',
    options: [
      'By abandoning desires for an Aristotelian objective list.',
      'By proposing *Subjective Desire-Satisfactionism*: well-being consists in **believing** that a current desire is satisfied (whether or not the external world actually fulfills it), rendering it extensionally equivalent to attitudinal hedonism.',
      'By claiming desires exist only during sleep.',
      'By asserting that false beliefs always cause physical illness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Heathwood shows that if we shift from *objective* desire-fulfillment (the state actually obtaining) to *subjective* desire-satisfaction (the subject *believing* her intrinsic desire obtains right now), Desire Theory naturally captures why the Experience Machine feels pleasant yet also reveals the split between *experienced* and *non-experienced* goods.',
    teachingTakeaway:
      'Heathwood’s bridge: *Subjective* desire-satisfaction (getting what you *believe* you intrinsically want now) converges closely with attitudinal hedonism.',
    distractorAnalysis: {
      0: {
        trapName: 'Objectivist Pivot',
        whyTempting: 'Critics of subjectivism use objective lists.',
        refutation: 'Heathwood is one of the strongest contemporary defenders of *subjective* welfare.',
      },
      2: {
        trapName: 'Dream-State Restriction',
        whyTempting: 'None.',
        refutation: 'Subjective desire satisfaction occurs throughout waking conscious life.',
      },
      3: {
        trapName: 'Empirical Health Claim',
        whyTempting: 'Deception sounds bad.',
        refutation: 'On Heathwood’s subjective view, an *undetected* false belief that one’s desire is satisfied yields real subjective satisfaction.',
      },
    },
  },
  {
    id: 'ax-q185',
    number: 185,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Fletcher’s Objective List: Enumerative vs. Explanatory Critiques',
    sourceAnchor: 'Guy Fletcher, "A Fresh Start for the Objective-List Theory of Well-Being" (2013)',
    stem: 'What is the standard "explanatory/arbitrariness" objection raised against traditional Objective List Theories of well-being (like Ross or Finnis), and how does Guy Fletcher respond?',
    options: [
      'Critics claim lists are written in Latin; Fletcher translates them into English.',
      'Critics claim lists include too few items; Fletcher adds 500 financial assets.',
      'Critics object that an ununified *laundry list* (knowledge, friendship, pleasure, achievement) lacks a unifying *good-making explanation* of what all items share; Fletcher replies that *pluralism* at the explanatory level is just as coherent as Rossian deontological pluralism—distinct basic prudential goods need no single hidden master-property.',
      'Fletcher concedes Objective Lists are false and converts to Benthamite hedonism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Subjectivists accuse Objective Lists of being an ad hoc grab-bag ("why these five goods and not broccoli?"). Fletcher defends *non-reductive prudential pluralism*: just as foundational normative ethics admits multiple irreducible duties, prudential value can have multiple irreducible basic goods.',
    teachingTakeaway:
      'The "Laundry-List Critique" demands a single unifying property for objective goods; Fletcher answers that *explanatory pluralism* need not apologize for lacking a monistic reducer.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Caricature',
        whyTempting: 'Natural law theorists use Latin.',
        refutation: 'The debate concerns *meta-axiological unity*, not vocabulary.',
      },
      1: {
        trapName: 'Inflationary Parody',
        whyTempting: 'Mentions "lists."',
        refutation: 'Fletcher defends a tight list (achievement, friendship, happiness, self-respect, virtue), not financial assets.',
      },
      3: {
        trapName: 'Capitulation Error',
        whyTempting: 'Monism is parsimonious.',
        refutation: 'Fletcher explicitly champions Objective List Theory in contemporary welfare philosophy.',
      },
    },
  },
  {
    id: 'ax-q186',
    number: 186,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Gert’s "Roughly Equal" vs. Chang’s Parity',
    sourceAnchor: 'Joshua Gert, "Value and Parity" (2004); Ruth Chang (2002)',
    stem: 'How does Joshua Gert’s analysis of "roughly equal" (*interval/strength* comparison) challenge or refine Ruth Chang’s claim that *parity* is a wholly non-scalar fourth relation?',
    options: [
      'Gert agrees completely with classical Trichotomy and insists Mozart and Michelangelo have an exact decimal difference.',
      'Gert reduces all aesthetic comparisons to coin weights.',
      'Gert rejects any comparison between different careers.',
      'Gert models hard comparisons using *distinct intervals or dual thresholds* (requiring vs. justifying choice), arguing that interval-overlap accounts capture small-improvement insensitivity without abandoning quantitative structure.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gert (and similarly Rabinowicz via permissible preference-orderings) shows that representing evaluative strength as *ranges/intervals* rather than sharp point-numbers naturally yields non-transitivity of "neither better nor worse" under small improvements—debating whether parity is sui generis or interval-based.',
    teachingTakeaway:
      'Interval models (Gert, Rabinowicz) reproduce Chang’s Small-Improvement signature via *ranges/permissible rankings* rather than an unanalyzable fourth relation.',
    distractorAnalysis: {
      0: {
        trapName: 'Point-Value Trichotomy',
        whyTempting: 'Rejects Chang’s sui generis relation.',
        refutation: 'Gert specifically avoids sharp point-scores precisely to preserve small-improvement insensitivity.',
      },
      1: {
        trapName: 'Materialist Parody',
        whyTempting: 'None.',
        refutation: 'Interval models measure evaluative justification/strength, not mass.',
      },
      2: {
        trapName: 'Total Incomparabilism',
        whyTempting: 'Rejects sharp point comparison.',
        refutation: 'Interval comparison still handles decisive dominance when intervals do not overlap.',
      },
    },
  },
  {
    id: 'ax-q187',
    number: 187,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Hsieh on Incomparability, Choice Situations, and Resoluteness',
    sourceAnchor: 'Nien-hê Hsieh, "Is Incomparability a Problem for Anyone?" (2007)',
    stem: 'Why does Nien-hê Hsieh argue that *incomparability* between options does NOT paralyze rational practical decision-making in the way classical expected-utility theorists fear?',
    options: [
      'Because rational choice requires only selecting an *unbeaten/maximal* (non-dominated) option—not a uniquely "best" option optimizing a complete ordering.',
      'Because incomparability proves human free will is an illusion.',
      'Because agents always secretly know which option has more utils.',
      'Because irrational choices are always morally superior.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Amartya Sen’s distinction between *optimality* (at least as good as every alternative) and *maximality* (not strictly worse than any alternative), Hsieh shows rational agency functions smoothly on partial orders: choosing any *undominated* option is rational without requiring completeness.',
    teachingTakeaway:
      'Sen/Hsieh distinction: *Optimality* requires completeness ("best"); *Maximality* ("not beaten by anything") handles parity and incomparability cleanly.',
    distractorAnalysis: {
      1: {
        trapName: 'Determinist Detour',
        whyTempting: 'Buridan’s ass looks stuck.',
        refutation: 'Maximality breaks paralysis rationally without denying agency.',
      },
      2: {
        trapName: 'Secret Completeness',
        whyTempting: 'Revealed preference theory assumes hidden ranking.',
        refutation: 'Hsieh grants genuine *non-completeness* at the normative level.',
      },
      3: {
        trapName: 'Anti-Rationalism',
        whyTempting: 'Rejecting optimization sounds "irrational."',
        refutation: 'Choosing a maximal undominated option is *paradigmatically rational* under partial orders.',
      },
    },
  },
  {
    id: 'ax-q188',
    number: 188,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Temkin & Persson on Non-Transitive Equality & Mere Addition',
    sourceAnchor: 'Larry Temkin, "Intransitivity and the Mere Addition Paradox" (1987); Rethinking the Good (2012)',
    stem: 'In diagnosing Parfit’s Mere Addition Paradox (*A → A+ → B → Z*), which standard assumption does Larry Temkin claim is the least costly to surrender to preserve our core moral judgments?',
    options: [
      'The claim that suffering is bad.',
      'The *transitivity of "all-things-considered better than"* (arguing *B > A+* and *A+ ≥ A* need not force *B > A* when comparative equality/justice principles change relevance across shifts).',
      'The claim that happy lives can exist.',
      'The existence of future generations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Temkin argues that *equality and desert* are essentially comparative principles sensitive to *which* two populations are juxtaposed: comparing A+ with B makes redistribution salient (*B > A+*), whereas comparing A with B shifts focus onto declining peak quality—breaking transitivity rather than biting the Repugnant Conclusion.',
    teachingTakeaway:
      'Temkin’s exit from Mere Addition: sacrifice *transitivity* of "better than" rather than surrender to World Z or anti-equality.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Inversion',
        whyTempting: 'None.',
        refutation: 'Temkin is deeply committed to preventing suffering and inequality.',
      },
      2: {
        trapName: 'Extreme Anti-Natalism',
        whyTempting: 'Benatar questions positive life balances.',
        refutation: 'Temkin fully grants A’s inhabitants lead splendid lives.',
      },
      3: {
        trapName: 'Epistemic Dismissal',
        whyTempting: 'Future people are unborn.',
        refutation: 'Population axiology explicitly weighs possible future worlds.',
      },
    },
  },
  {
    id: 'ax-q189',
    number: 189,
    tier: 'Advanced',
    subfield: SF.POPULATION,
    topic: 'Roberts’s Person-Based Consequentialism & Variabilism',
    sourceAnchor: 'Melinda A. Roberts, Child versus Childmaker (1998); "Variabilism" (2011)',
    stem: 'How does Melinda Roberts’s *Variabilism* try to block both the Repugnant Conclusion and the Non-Identity Problem inside a person-based framework?',
    options: [
      'By equating personhood with economic productivity.',
      'By eliminating all obligations to future individuals.',
      'By holding that *different persons* carry variable moral weight depending on whether they *do or will exist* in the worlds being evaluated (counting harms to actually/necessarily existing persons differently from merely counterfactual missing happy lives).',
      'By claiming every non-existent person suffers horribly in limbo.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Variabilism (Roberts; compare Holtug’s actualism/possibilism debates) assigns moral asymmetry between *failing to create a happy person* (not wronging anyone) versus *creating a person whose life is worse than an alternative she could have had* or whose existence is burdened.',
    teachingTakeaway:
      'Variabilism distinguishes *missing good* (for never-created people) from *actualized harm/lessened life* for existing people—though critics question its consistency in Non-Identity cases.',
    distractorAnalysis: {
      0: {
        trapName: 'Productivist Reduction',
        whyTempting: 'None.',
        refutation: 'Roberts focuses on *existential/modal* status (actual vs. merely possible), never income.',
      },
      1: {
        trapName: 'Future-Blindness',
        whyTempting: 'Actualism risks ignoring future people.',
        refutation: 'Variabilism explicitly accounts for *future* people who will exist under a chosen policy.',
      },
      3: {
        trapName: 'Limbo Realism',
        whyTempting: 'Treats "missing out" as suffering.',
        refutation: 'Nobody exists in limbo to suffer; the asymmetry depends precisely on *non-existence* having no bearer.',
      },
    },
  },
  {
    id: 'ax-q190',
    number: 190,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Kirchin on Thin-First vs. Thick-First Priority',
    sourceAnchor: 'Simon Kirchin (ed.), Thick Concepts (2013)',
    stem: 'In meta-axiological debates surveyed by Simon Kirchin, what distinguishes "Thick-First" (particularist/holistic) accounts from "Thin-First" (traditional analytic) accounts of evaluative concepts?',
    options: [
      'Thin-First thinkers deny thick words like "cruel" exist in dictionaries.',
      'Thick-First thinkers claim "good" and "ought" are completely meaningless sounds.',
      'Thin-First thinkers hold all values are purely aesthetic.',
      'Thin-First theories build thick concepts out of thin evaluations ("good/bad") + neutral facts, whereas Thick-First theories treat richly textured thick concepts (*kind, brutal, dignified*) as primary and thin terms (*good, wrong*) as thin generalizations abstracted from them.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Thin-First (Hare, Blackburn) treats *pro/con thin evaluation* as fundamental and thick concepts as compound wrappers. Thick-First (Williams, McDowell, Kirchin) reverses priority: moral cognition starts inside thick, world-embedded concepts, and "good/bad" are later schematic abstractions.',
    teachingTakeaway:
      'Explanatory direction: Thin-First constructs *cruel* from [pain + bad]; Thick-First abstracts *bad* out of *cruel, unjust, cowardly*.',
    distractorAnalysis: {
      0: {
        trapName: 'Lexical Denial',
        whyTempting: 'Overstates Thin-First reduction.',
        refutation: 'Thin-First theorists welcome thick terms in everyday talk while explaining them via thin concepts.',
      },
      1: {
        trapName: 'Thin-Eliminativism',
        whyTempting: 'Overstates Thick-First priority.',
        refutation: 'Thick-First philosophers find thin concepts useful for broad summary and cross-cultural reflection.',
      },
      2: {
        trapName: 'Aesthetic Reduction',
        whyTempting: 'Aesthetics uses thick terms (*garish, dainty*).',
        refutation: 'Thin/Thick cross-cuts ethics, aesthetics, and epistemology alike.',
      },
    },
  },
  {
    id: 'ax-q191',
    number: 191,
    tier: 'Advanced',
    subfield: SF.THICK,
    topic: 'Hartmann’s Value Antinomy & Virtue as Synthesis of Opposites',
    sourceAnchor: 'Nicolai Hartmann, Ethics, Vol. II (1932), Ch. 25–28',
    stem: 'How does Nicolai Hartmann re-interpret Aristotle’s Doctrine of the Mean (*mesotēs*) inside his phenomenological axiology?',
    options: [
      'Not as a lukewarm arithmetic average, but as an *axiological synthesis* combining two opposing positive values (e.g., courage uniting *rash daring* and *cautious foresight*; justice uniting *equity* and *lawfulness*) without losing either’s tension.',
      'As choosing strictly 50% virtue and 50% vice in every action.',
      'As a mathematical theorem in statistics.',
      'As an endorsement of extreme cowardice whenever danger appears.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hartmann deepens Aristotle’s *mesotēs*: every extreme vice contains a one-sided exaggeration of a genuine value-element (e.g., audacity has vitality; prudence has caution), and virtue stands *above* both as their difficult synthesis (*Wertsynthese*).',
    teachingTakeaway:
      'Hartmann’s upgrade of Aristotle: the virtuous mean isn’t *mediocrity*—it is the *peak synthesis* holding opposing values in creative tension.',
    distractorAnalysis: {
      1: {
        trapName: 'Compromise Caricature',
        whyTempting: '"Mean" sounds like half-virtue.',
        refutation: 'Aristotle and Hartmann explicitly state the mean is an *excellence/peak* (*akrotēs*), never lukewarm half-vice.',
      },
      2: {
        trapName: 'Statistical Confusion',
        whyTempting: 'Same English word "mean."',
        refutation: '*Mesotēs* is qualitative proportional excellence, not arithmetic averaging.',
      },
      3: {
        trapName: 'Vice Selection',
        whyTempting: 'None.',
        refutation: 'Cowardice is deficiency; courage synthesizes noble risk with clear-eyed judgment.',
      },
    },
  },
  {
    id: 'ax-q192',
    number: 192,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Stoic Proēgmena vs. Modern Non-Instrumental Finality',
    sourceAnchor: 'Diogenes Laertius VII.101–107; Cicero, De Finibus III',
    stem: 'How does the Stoic category of *proēgmena* ("preferred indifferents" like health, wealth, and sharp senses) compare with modern distinctions between *moral/unconditional good* and *conditional/prudential value*?',
    options: [
      'Stoics declare preferred indifferents strictly identical to moral virtue (*kalon*).',
      'Stoics distinguish *agathon* (only virtue, which alone guarantees *eudaimonia* unconditionally) from *axia* / *proēgmena* (natural selective value fitting human constitution when compatible with virtue, yet never adding a single jot to happiness itself).',
      'Stoics urge citizens to destroy their own physical health to prove virtue.',
      'Stoics adopt Benthamite hedonism for preferred indifferents.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Orthodox Stoicism enforces a lexical boundary: only *kalon* (virtue) is *good* (*agathon*); health and safety have *selective value* (*axia* / *proēgmena*) guiding rational choice (*kathēkon*), yet lack the unconditional happiness-making status of virtue.',
    teachingTakeaway:
      'Stoic *proēgmena* = rational *selective worth* (*axia*) below the lexical threshold of true *agathon* (virtue alone).',
    distractorAnalysis: {
      0: {
        trapName: 'Peripatetic Collapse',
        whyTempting: 'Aristotelians treat health as part of the good.',
        refutation: 'Cicero’s *De Finibus* III–IV hinges precisely on the Stoic refusal to call health *good* (*bonum*).',
      },
      2: {
        trapName: 'Cynic Extremism',
        whyTempting: 'Aristo of Chios denied even selective preference among indifferents.',
        refutation: 'Mainstream Stoics (Zeno, Chrysippus) refuted Aristo by defending rational selection of *proēgmena*.',
      },
      3: {
        trapName: 'Epicurean Conflation',
        whyTempting: 'Both value bodily health practically.',
        refutation: 'Stoics explicitly reject pleasure as the criterion of selection (*oikeiōsis* tracks natural constitution, not hedonic feeling).',
      },
    },
  },
  {
    id: 'ax-q193',
    number: 193,
    tier: 'Advanced',
    subfield: SF.TAXONOMY,
    topic: 'Nyāya Axiology: Abhyudaya vs. Niḥśreyasa',
    sourceAnchor: 'Gautama, Nyāyasūtra I.1.1–2; Vātsyāyana, Nyāyasūtrabhāṣya',
    stem: 'In classical Nyāya axiology (as codified by Vātsyāyana and later Praśastapāda in Vaiśeṣika), what structural distinction separates *abhyudaya* from *niḥśreyasa*?',
    options: [
      '*Abhyudaya* means eternal liberation, while *niḥśreyasa* means momentary sensory pleasure.',
      'Nyāya rejects both categories in favor of nihilism.',
      '*Abhyudaya* designates finite, worldly flourishing and celestial rewards (dependent on karmic *dharma* and subject to exhaustion), whereas *niḥśreyasa* designates the supreme, irreversible cessation of suffering (*apavarga*) attained through true knowledge (*tattvajñāna*).',
      'Both terms refer exclusively to grammatical syntax.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nyāya–Vaiśeṣika distinguishes two tiers of *puruṣārtha*-value: *abhyudaya* (prosperity, virtuous worldly/heavenly well-being, which remains bounded and exhaustible) and *niḥśreyasa* (final liberation/supreme good beyond cyclic rebirth and suffering).',
    teachingTakeaway:
      'Indian value taxonomy: *Abhyudaya* = worldly/karmic flourishing (conditional & exhaustible); *Niḥśreyasa* = unconditioned supreme liberation.',
    distractorAnalysis: {
      0: {
        trapName: 'Term Reversal',
        whyTempting: 'Both are Sanskrit compound value terms.',
        refutation: '*Abhyudaya* = rising/prosperity; *niḥśreyasa* = that than which nothing is better (supreme good).',
      },
      1: {
        trapName: 'Skeptical Projection',
        whyTempting: 'None.',
        refutation: 'Nyāya is one of India’s most robustly realist and soteriological traditions.',
      },
      3: {
        trapName: 'Grammar Conflation',
        whyTempting: 'Sanskrit philosophy also has *Vyākaraṇa* grammar.',
        refutation: '*Nyāyasūtra* opens explicitly by naming *niḥśreyasa* as the axiological goal of inquiry.',
      },
    },
  },
  {
    id: 'ax-q194',
    number: 194,
    tier: 'Advanced',
    subfield: SF.FORMAL,
    topic: 'Moore’s Principle of Organic Unities & Context-Sensitivity Critique',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §18–22; Jonathan Dancy (2004)',
    stem: 'How does G. E. Moore’s Principle of Organic Unities differ subtly from Jonathan Dancy’s later *Moral Particularism (Variabilism of Reasons/Values)*?',
    options: [
      'Moore claims parts lose all intrinsic value inside wholes.',
      'Dancy believes only organic biological cells bear value.',
      'Moore denies wholes can ever beat the sum of parts.',
      'Moore preserves *invariant intrinsic values* for isolated parts while letting the *whole* earn a fresh surplus/deficit, whereas Dancy’s holism claims a part’s own *contributory valence* can flip *inside* a context without positing a separate supra-summative "whole" property.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Moore tried to square his invariance thesis ("if A is intrinsically +5 in isolation, A stays +5 everywhere") with holism by putting the difference into the *whole as a whole*. Dancy’s holism rejects invariant isolated part-values altogether: features shift their *own* valence by context.',
    teachingTakeaway:
      'Moore = parts keep *fixed* intrinsic value while the *whole* gets a bonus/penalty; Dancy = parts themselves *switch* valence across contexts.',
    distractorAnalysis: {
      0: {
        trapName: 'Atom-Erasure Error',
        whyTempting: 'Organic unities weaken part summation.',
        refutation: 'Moore *insisted* parts retain their exact isolated value inside the whole (so *sum ≠ whole*).',
      },
      1: {
        trapName: 'Biological Pun',
        whyTempting: '"Organic" sounds biological.',
        refutation: 'Both Moore and Dancy use "organic/holism" in a formal evaluative sense.',
      },
      2: {
        trapName: 'Additivity Inversion',
        whyTempting: 'None.',
        refutation: 'Moore’s Principle explicitly defines non-additive wholes.',
      },
    },
  },
  {
    id: 'ax-q195',
    number: 195,
    tier: 'Advanced',
    subfield: SF.FA,
    topic: 'Schroeder’s "Mark of a Reason" & Solitary Admirer Objection',
    sourceAnchor: 'Mark Schroeder, "Value and the Right Kind of Reason" (2010)',
    stem: 'In Mark Schroeder’s *agent-neutral/shared-standpoint* proposal for right-kind reasons, why do "activity-constitutive reasons" appear to explain admiration better than private incentives?',
    options: [
      'Because admiration’s constitutive standards are *shared by anyone occupying the admirer role* (e.g., excellence of craft), whereas a demon threatening *you specifically* creates only a private *state-given* incentive not shared across the activity of admiring.',
      'Because solitary individuals are incapable of admiring art.',
      'Because shared standards require at least 1,000 voters.',
      'Because incentives are always morally evil.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schroeder models right-kind reasons as reasons *for anyone* who engages in the attitude-activity—derived from the standard of the attitude itself—whereas demon threats target *this agent’s psychological compliance*, breaking generality.',
    teachingTakeaway:
      'Schroeder’s filter: right-kind reasons belong to *anyone* occupying the attitude’s standpoint; wrong-kind payoffs target *this agent* holding the state.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Solitude Error',
        whyTempting: 'Mention of "shared" sounds social.',
        refutation: 'A lone hermit on an island still shares the *structural norms* of admiration.',
      },
      2: {
        trapName: 'Statistical Threshold',
        whyTempting: 'None.',
        refutation: 'Universality across a *role* is normative, not empirical headcount.',
      },
      3: {
        trapName: 'Moralizing WKR',
        whyTempting: 'Uses "evil demon."',
        refutation: 'A kind angel offering you $1M to cure a child if you admire mud is *still* a wrong-kind reason for admiration!',
      },
    },
  },
  {
    id: 'ax-q196',
    number: 196,
    tier: 'Advanced',
    subfield: SF.WELLBEING,
    topic: 'Railton’s A+ Advisor Model & the "Alienation" Objection',
    sourceAnchor: 'Peter Railton, "Facts and Values" (1986); Connie Rosati (1995)',
    stem: 'What internal "alienation/authority" problem does Connie Rosati raise against Peter Railton’s *idealized advisor (A+)* model of individual well-being?',
    options: [
      'That idealized advisors forget their own names.',
      'That full omniscient knowledge might *alienate A+ so radically* from A’s actual embodied psychology (or leave A+ unable to grasp what it feels like to be ignorant/limited) that A+’s recommendations fail to carry *internal resonance* for A.',
      'That full information makes every agent purely selfish.',
      'That Railton restricts well-being exclusively to non-human animals.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rosati’s classic critique of Railton’s full-information account notes a dilemma: if *A+* stays closely tethered to *A*, A+ may inherit A’s irrational hang-ups; if *A+* becomes godlike and omniscient, *A* can feel wholly alienated from what an unrecognizable ideal version would advise (*"two-tier gap"*).',
    teachingTakeaway:
      'Rosati’s Idealization Dilemma: too little idealization keeps irrational biases; too much idealization turns *A+* into an alien stranger whose advice fails *internal resonance* for *A*.',
    distractorAnalysis: {
      0: {
        trapName: 'Memory Parody',
        whyTempting: 'None.',
        refutation: 'Idealization grants *more* memory and knowledge, creating distance rather than amnesia.',
      },
      2: {
        trapName: 'Egoism Conflation',
        whyTempting: 'Focuses on A’s personal good.',
        refutation: 'Full information can make an advisor *more* empathetic or altruistic, not inevitably selfish.',
      },
      3: {
        trapName: 'Species Shift',
        whyTempting: 'None.',
        refutation: 'Railton models human rational deliberation.',
      },
    },
  },
  {
    id: 'ax-q197',
    number: 197,
    tier: 'Advanced',
    subfield: SF.PARITY,
    topic: 'Broome’s Pareto Violation Under Personal vs. Impersonal Gaps',
    sourceAnchor: 'John Broome, Ethics Out of Economics (1999); Weighing Lives (2004)',
    stem: 'In John Broome’s *Weighing Lives*, what happens when we combine *indeterminate personal betterness* (e.g., comparing lives of different lengths or careers with parity/gaps) with a strict Pareto Principle across populations?',
    options: [
      'Every comparison instantly collapses into simple Benthamite summation.',
      'Population ethics becomes mathematically impossible unless at least one life is infinite.',
      'If two options A and B are *incomparable/indeterminate* for a person P, yet B* strictly dominates A for P on some dimension while remaining incomparable with B, Pareto-like aggregation can force surprising *incompleteness* or *non-transitivity* at the social level.',
      'Pareto efficiency guarantees parity can never exist for individuals.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Broome proves that once individual well-being contains genuine *incomparability/greediness gaps*, aggregating individual orderings under standard Pareto principles transmits or amplifies *social indeterminacy*—showing why neutral-range population theories collide with transitivity.',
    teachingTakeaway:
      'Individual comparability gaps don’t stay isolated—under Pareto aggregation, they propagate directly into *impersonal social ordering*.',
    distractorAnalysis: {
      0: {
        trapName: 'Benthamite Collapse',
        whyTempting: 'Broome defends additivity *when* sharp.',
        refutation: 'Gaps resist simple real-valued summation unless resolved via supervaluation or sharp thresholds.',
      },
      1: {
        trapName: 'Infinity Diversion',
        whyTempting: 'Infinite utility causes separate paradoxes.',
        refutation: 'Broome’s Pareto–gap conflicts hold inside finite populations.',
      },
      3: {
        trapName: 'Pareto Refutation Claim',
        whyTempting: 'Pareto prefers dominance.',
        refutation: 'Pareto never decides between *non-dominating* incomparable pairs.',
      },
    },
  },
  // ================= EXPERT (Q198 - Q250: 53 Questions) =================
  {
    id: 'ax-q198',
    number: 198,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Rabinowicz & Rønnow-Rasmussen on Supervenience Bases of Final Value',
    sourceAnchor: 'Wlodek Rabinowicz & Toni Rønnow-Rasmussen, "A Distinction in Value: Intrinsic and For Its Own Sake" (2000, PAS)',
    stem: 'In Rabinowicz and Rønnow-Rasmussen’s defense of *extrinsic final value*, how do they answer the Moorean objection that any relationally grounded value must really be an *intrinsic* value of a larger relational whole (*[Napoleon wearing Hat H]*)?',
    options: [
      'By abandoning supervenience altogether.',
      'By conceding that hats have no final value after all.',
      'By redefining "intrinsic" as "temporal."',
      'By distinguishing the *supervenience basis* (the relational facts about Napoleon that *ground* the value) from the *object/bearer of the fitting attitude* (the *hat itself* that we rightly cherish, preserve, and admire *for its own sake*)—arguing bearer-identity tracks attitude-directedness rather than ontological wholes.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rabinowicz & Rønnow-Rasmussen refuse Ben Bradley’s "state-of-affairs absorption": when museum curators treasure *Napoleon’s hat* or *the Mona Lisa*, the fitting *object* of care and admiration is the concrete artifact itself (*hat*), even though its *grounding/supervenience basis* includes external historical relations (*worn by Napoleon*).',
    teachingTakeaway:
      'R&R-R’s killer move: *Ground* (supervenience basis) ≠ *Bearer* (object of fitting attitude). External history can ground final worth *in the hat itself*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Supervenience Strawman',
        whyTempting: 'Breaks Moore’s *intrinsic* supervenience.',
        refutation: 'R&R-R affirm full *global* supervenience of final value on natural/historical facts; they reject only *narrow internal* supervenience.',
      },
      1: {
        trapName: 'Skeptical Retreat',
        whyTempting: 'None.',
        refutation: 'Historical artifacts are their core examples of final value.',
      },
      2: {
        trapName: 'Modal-Temporal Confusion',
        whyTempting: 'Historical relations involve past time.',
        refutation: 'Intrinsic vs. extrinsic is a modal/mereological distinction, not merely temporal.',
      },
    },
  },
  {
    id: 'ax-q199',
    number: 199,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Zimmerman’s Evaluatively Basic States & Mereological Failures',
    sourceAnchor: 'Michael J. Zimmerman, The Nature of Intrinsic Value (2001), Ch. 5–6',
    stem: 'Why does Michael J. Zimmerman’s formal summation rule (World Value = ∑ BIV values) run into acute structural pressure when confronted with *Chisholmian organic defeat* or *Hurka-style higher-order attitudes*?',
    options: [
      'Because whenever a whole’s value depends irreducibly on *relations between two distinct basic states* (e.g., *Alice’s pleasure* taken *in Bob’s undeserved pain*), treating each state separately undercounts or mis-signs the interaction, forcing Zimmerman either to inflate BIVs into massive compound states or admit non-additive organic multipliers.',
      'Because summation only works for odd numbers of people.',
      'Because Chisholm agrees that all wholes strictly equal the sum of their atomic parts.',
      'Because BIVs cannot include conscious experiences.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Zimmerman’s BIV calculus preserves additivity across disjoint BIVs only by packing any *evaluatively interacting pair* (like malicious pleasure, or desert-fitting happiness) into a single indivisible *Basic Intrinsic Value State*—making "basic" states far larger and less atomic than everyday intuition expects.',
    teachingTakeaway:
      'Zimmerman’s dilemma: to keep world-summation *additive*, every organic interaction must be swallowed inside a single indivisible *BIV*.',
    distractorAnalysis: {
      1: {
        trapName: 'Parity Pun',
        whyTempting: 'None.',
        refutation: 'Cardinal summation applies identically to even and odd populations.',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'Chisholm wrote extensively on intrinsic value logic.',
        refutation: 'Chisholm explicitly championed *organic unities, defeat, and intensification* against naive summation.',
      },
      3: {
        trapName: 'Experience Exclusion',
        whyTempting: 'None.',
        refutation: 'Conscious experiences (*pleasure, knowledge*) are Zimmerman’s primary BIV paradigms.',
      },
    },
  },
  {
    id: 'ax-q200',
    number: 200,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Carlson’s Holism: Failure of Separability Even Across Disjoint Worlds',
    sourceAnchor: 'Erik Carlson, "Intrinsic Value and Separability" (2007)',
    stem: 'What stronger failure of *additive separability* does Erik Carlson identify when comparing worlds with egalitarian desert, global justice, or *bonum progressionis* across temporally or personally disjoint lives?',
    options: [
      'Additivity still works cleanly whenever Alice and Bob live in different centuries.',
      'Because principles like *desert-proportioning*, *inequality aversion*, or *historical narrative arc* compare states across *non-overlapping persons or distant decades*, even disjoint temporal/personal slices fail *independence*—meaning *no* partitioning into smaller BIVs restores strict additive separability.',
      'Disjoint lives automatically produce infinite positive value.',
      'Separability fails only for aesthetic objects, never moral or prudential ones.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Carlson proves that if world-value cares about *global relational patterns* (e.g., whether the virtuous out-flourish the vicious across history, or whether inequality holds across unconnected continents), the value contribution of *Alice’s flourishing* varies with *distant Bob’s* desert/state—collapsing separability altogether unless the *entire world* is the sole BIV.',
    teachingTakeaway:
      'Global relational goods (justice, desert-matching, egalitarianism) break *BIV atomism*: you cannot evaluate Alice’s slice without checking Bob’s across the universe.',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Partition Illusion',
        whyTempting: 'Separate centuries look causally independent.',
        refutation: 'Cross-century desert or intergenerational justice links distant slices *axiologically* despite zero causal interaction.',
      },
      2: {
        trapName: 'Infinity Diversion',
        whyTempting: 'Infinite worlds also break finite sums.',
        refutation: 'Carlson demonstrates separability failure in simple *2-person finite worlds*.',
      },
      3: {
        trapName: 'Domain Restriction',
        whyTempting: 'Beauty uses spatial composition.',
        refutation: 'Desert, fairness, and narrative shape are core *moral and prudential* holisms.',
      },
    },
  },
  {
    id: 'ax-q201',
    number: 201,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Bykvist’s "No Good Fit" Puzzle (The Unvaluable)',
    sourceAnchor: 'Krister Bykvist, "No Good Fit: On the Relation Between Value and Fitting Attitudes" (2009)',
    stem: 'How does Krister Bykvist’s "No Good Fit" counterexample threaten the biconditional at the heart of every Fitting-Attitude (FA) theory of value (*X is good ↔ X is fitting to favor*)?',
    options: [
      'By claiming no human ever holds fitting emotions.',
      'By showing evil demons force us to admire worthless objects.',
      'By constructing self-referential states like *[it is good that no one ever favors this state]* or *[there are no conscious valuers]*, which seem coherent candidates for goodness or neutral comparison yet are logically *impossible* to favor accurately without falsifying them (*pragmatic self-defeat*).',
      'By proving Brentano never endorsed FA theory.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While WKR hits the *sufficiency* direction ("fitting to favor ⇒ good"), Bykvist’s "No Good Fit" hits the *necessity* direction ("good ⇒ fitting to favor"): if a state like *[there are no happy people admiring X]* or *[no one ever admires S]* obtains, valuing S requires an attitude whose existence destroys or contradicts the state itself.',
    teachingTakeaway:
      'WKR breaks FA sufficiency ("fitting ≠ good"); Bykvist’s *No Good Fit* breaks FA necessity ("good ≠ always fittingly favorable").',
    distractorAnalysis: {
      0: {
        trapName: 'Universal Skepticism',
        whyTempting: 'Overgeneralizes Bykvist’s puzzle.',
        refutation: 'Bykvist targets *specific* self-referential or valuer-excluding states, not ordinary goods.',
      },
      1: {
        trapName: 'Wrong-Direction WKR Swap',
        whyTempting: 'WKR is the most famous FA objection.',
        refutation: 'Demon bribes threaten *sufficiency* (wrong reasons make valuing rational); Bykvist threatens *necessity* (some states resist valuing altogether).',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'Brentano pioneered the FA framework in 1889.',
      },
    },
  },
  {
    id: 'ax-q202',
    number: 202,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Oddie’s Value Realism: Desires as Experiences of Value',
    sourceAnchor: 'Graham Oddie, Value, Reality, and Desire (2005)',
    stem: 'How does Graham Oddie invert standard Humean/buck-passing accounts of desire in *Value, Reality, and Desire*?',
    options: [
      'By claiming desires are purely unconscious muscle reflexes.',
      'By endorsing Moorean non-naturalism while rejecting perceptual analogies entirely.',
      'By equating desires with political voting preferences.',
      'By arguing that desires are *quasi-perceptual appearances of goodness* (experiencing X *as good*), allowing non-naturalistic value realism to harmonize with motivational internalism without collapsing value into raw projection.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Oddie’s *value-appearance theory* treats desiring *p* on analogy with perceptual seeing *p*: just as visual perception gives defeasible access to spatial reality, desiring gives defeasible experiential presentation *as of goodness*—explaining internal motivation alongside objective value realism.',
    teachingTakeaway:
      'Oddie’s perceptual analogy: *Desire is to Goodness* as *Visual Appearance is to Color/Shape*—fallible experiential presentation of real value.',
    distractorAnalysis: {
      0: {
        trapName: 'Behaviorist Reduction',
        whyTempting: 'Dispositional views link desire to action.',
        refutation: 'Oddie insists desires have rich *phenomenal evaluative content*.',
      },
      1: {
        trapName: 'Anti-Perceptualist Mooreanism',
        whyTempting: 'Moore rejected sensory perception of good.',
        refutation: 'Oddie explicitly develops an *experiential sensitivity* model of value access.',
      },
      2: {
        trapName: 'Public Choice Import',
        whyTempting: 'None.',
        refutation: 'Oddie addresses philosophy of mind and meta-axiology.',
      },
    },
  },
  {
    id: 'ax-q203',
    number: 203,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Hierarchical Buck-Passing & the Regress of Pro-Attitudes',
    sourceAnchor: 'Wlodek Rabinowicz & Toni Rønnow-Rasmussen (2004); Jonas Olson (2009)',
    stem: 'What formal regress threatens if a Buck-Passer tries to solve WKR by saying: "X is good iff there are reasons *of the right kind* to favor X," and then defines "right-kind reasons" using *fit with X’s value*?',
    options: [
      'A *definitional circularity / infinite regress* that defeats FA’s reductive ambition, because "good" is now explained via "fitting/right-kind reasons," which itself secretly presupposes "good" (or pushes the reduction to an ungrounded higher-order pro-attitude).',
      'A thermodynamic paradox violating conservation of energy.',
      'An automatic proof that moral nihilism is true.',
      'A syntactic ambiguity in English plural nouns.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The core attraction of FA/Buck-Passing is *reducing* value to deontic/normative concepts (fittingness/reasons). If separating right- from wrong-kind reasons smuggles value back in ("reasons rooted in X’s *value*"), the reductive definition collapses into circularity.',
    teachingTakeaway:
      'FA’s Razor’s Edge: any WKR fix that invokes *goodness/value* to identify right-kind reasons destroys FA’s reductive project.',
    distractorAnalysis: {
      1: {
        trapName: 'Physics Drift',
        whyTempting: 'None.',
        refutation: 'The regress is strictly conceptual/definitional.',
      },
      2: {
        trapName: 'Nihilist Leap',
        whyTempting: 'Failing reduction looks fatal to realism.',
        refutation: 'Circularity defeats *reductive* FA analysis, leaving non-reductive value realism (or primitive fittingness) intact.',
      },
      3: {
        trapName: 'Grammatical Distractor',
        whyTempting: 'None.',
        refutation: 'The puzzle arises in all languages via meta-normative interdependence.',
      },
    },
  },
  {
    id: 'ax-q204',
    number: 204,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Skorupski’s Sentiment-Indexed Buck-Passing',
    sourceAnchor: 'John Skorupski, The Domain of Reasons (2010)',
    stem: 'How does John Skorupski refine Scanlonian buck-passing so it captures qualitative differences among *admirable*, *desirable*, *enviable*, and *contemptible* without flattening everything into "good"?',
    options: [
      'By rejecting reasons entirely in favor of pure intuition.',
      'By indexing each distinct evaluative concept to a specific *sentimental response-type* (e.g., X is *admirable* iff there are reasons to feel *admiration* toward X; *funny* iff reasons to feel *amusement*), turning FA into a pluralistic sentiment-reasons framework.',
      'By claiming amusement is the sole legitimate human sentiment.',
      'By adopting Benthamite hedonic monism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Skorupski maps distinct thick/mid-level evaluative predicates onto *reasons for distinct feelings/attitudes* (admiration, fear, amusement, gratitude, contempt), preserving qualitative axiological richness inside a unified reasons framework.',
    teachingTakeaway:
      'Skorupski’s *pluralist buck-passing*: distinct evaluative concepts correspond to reasons for *specific distinct sentiments*, not one generic "pro-attitude."',
    distractorAnalysis: {
      0: {
        trapName: 'Intuitionist Swap',
        whyTempting: 'Critiques Scanlon’s flatness.',
        refutation: 'Skorupski preserves *reasons* as the fundamental normative primitive.',
      },
      2: {
        trapName: 'Monistic Narrowing',
        whyTempting: 'Uses amusement example.',
        refutation: 'Skorupski’s framework embraces the full repertoire of human evaluative sentiments.',
      },
      3: {
        trapName: 'Hedonic Collapse',
        whyTempting: 'Sentiments involve feelings.',
        refutation: 'Reasons for feeling admiration or indignation respond to non-hedonic excellences and wrongs.',
      },
    },
  },
  {
    id: 'ax-q205',
    number: 205,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Olson’s Error Theory vs. Brentanian Correctness on WKR',
    sourceAnchor: 'Jonas Olson, "Buck-Passing and the Wrong Kind of Reasons" (2004); Moral Error Theory (2014)',
    stem: 'In Jonas Olson’s analysis of the WKR problem, why does switching from *reasons* to *Brentanian correctness* fail to rescue a *naturalistically reductive* FA theory?',
    options: [
      'Because Brentano wrote in German.',
      'Because demons cannot threaten attitudes of love.',
      'Because *correctness* of love and *goodness* look suspiciously close—and if correctness means "fitting to love *because it is good*," it either proves circular or presupposes a *sui generis* irreducible normative relation (*fittingness*) rather than reducing normativity away.',
      'Because Brentano was a moral error theorist.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Olson argues that calling an attitude "correct" or "fitting" in Brentano’s sense avoids WKR only by invoking a *non-reductive normative property* closely akin to Moorean goodness itself—defeating the naturalist hope of analyzing value purely into non-evaluative reasons.',
    teachingTakeaway:
      'Olson’s dilemma for FA: generic *reasons* succumb to WKR, while Brentanian *correctness/fittingness* surrenders reductive simplicity.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Caricature',
        whyTempting: 'None.',
        refutation: 'Olson analyzes Brentano’s *Richtigkeit* conceptually across translations.',
      },
      1: {
        trapName: 'Scenario Rejection',
        whyTempting: 'Evades the thought experiment.',
        refutation: 'WKR threats explicitly target pro-attitudes like love and admiration.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'Olson defends moral error theory.',
        refutation: 'Olson is an error theorist; Brentano was a robust *value realist*.',
      },
    },
  },
  {
    id: 'ax-q206',
    number: 206,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Bradford’s Theory of Achievement: Difficulty & Competent Causation',
    sourceAnchor: 'Gwen Bradford, Achievement (2015)',
    stem: 'In Gwen Bradford’s perfectionist analysis of *achievement* as an intrinsic prudential/perfectionist good, which two necessary conditions distinguish genuine achievement from lucky accidents or trivial tasks?',
    options: [
      'Financial profitability and social applause.',
      'Absence of effort and instantaneous completion.',
      'Purely subjective satisfaction regardless of external reality.',
      'A *process requirement* of **difficulty** (demanding intense exertion of human capacities) combined with **competent causation** (the agent’s skilled effort non-deviantly produces the result rather than sheer luck).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bradford argues achievements derive perfectionist value because overcoming *difficulty* through *competent causation* exercises our distinctively human rational and volitional capacities—ruling out effortless chores and Gettier-like lucky strikes.',
    teachingTakeaway:
      'Bradford’s formula for Achievement: *Difficulty* + *Competent Causation* (blocking triviality and luck).',
    distractorAnalysis: {
      0: {
        trapName: 'Fame/Market Proxy',
        whyTempting: 'Awards recognize achievement.',
        refutation: 'An unrecognized mountaineer or solitary scholar still achieves intrinsically.',
      },
      1: {
        trapName: 'Effortless Genius Myth',
        whyTempting: 'Fluency feels graceful.',
        refutation: 'Bradford explicitly argues that without *difficulty*, an activity is mere routine or luck, not achievement.',
      },
      2: {
        trapName: 'Experience Machine Retreat',
        whyTempting: 'Feels like winning.',
        refutation: 'Bradford requires genuine world-directed *competent causation*.',
      },
    },
  },
  {
    id: 'ax-q207',
    number: 207,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Dorsey vs. Heathwood on Objective Welfare Timing & Death',
    sourceAnchor: 'Dale Dorsey, "Desire-Satisfaction and Symmetry" (2013); Ben Bradley (2009)',
    stem: 'When a deceased person’s posthumous reputation is vindicated or her life’s project is sabotaged after death, what formal puzzle divides *Objective Desire-Fulfillment* theorists regarding **when** the prudential benefit or harm occurs?',
    options: [
      'The *Time-of-Harm/Benefit Problem*: if welfare requires a bearer at the time of the benefit (*concurrentism*), posthumous events seem unable to harm a non-existent person—forcing theorists toward *eternalism/sub-species of aeternitatis* or *priorism* (fixing value at the time the desire was held).',
      'Dead people always continue earning bank interest.',
      'Epicurus proved posthumous events physically reanimate corpses.',
      'Time does not exist in ethics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If fulfilling an earlier desire after death improves your life, *when* were you made better off? *Priorism* (Pitcher, Feinberg) claims the earlier living self was already "harmed/benefited" in relation to the later event; *atemporalism* (Bradley, Nagel) drops needing a single timestamp inside life; *concurrentism* denies posthumous welfare altogether.',
    teachingTakeaway:
      'Posthumous Welfare Timing Trilemma: *Concurrentism* (Epicurean denial), *Priorism* (retroactive Cambridge property), or *Atemporalism* (tenseless lifetime score).',
    distractorAnalysis: {
      1: {
        trapName: 'Legal Estate Confusion',
        whyTempting: 'Estates persist legally.',
        refutation: 'Legal property is distinct from *prudential well-being*.',
      },
      2: {
        trapName: 'Biological Miracle',
        whyTempting: 'None.',
        refutation: 'Epicurus famously denied posthumous harm entirely (*"death is nothing to us"*).',
      },
      3: {
        trapName: 'McTaggart Metaphysics Drift',
        whyTempting: 'Time-problems sound metaphysical.',
        refutation: 'Axiological timing specifically asks how *states at t₂* affect *S’s welfare at t₁*.',
      },
    },
  },
  {
    id: 'ax-q208',
    number: 208,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Campbell’s Locative Analysis: Good *In* a Life vs. Good *For* a Person',
    sourceAnchor: 'Stephen M. Campbell, "The Concept of Well-Being" (2016)',
    stem: 'How does Stephen M. Campbell’s *Locative Analysis* resolve apparent counterexamples where moral virtue or painful self-sacrifice seems intuitively *good in* a life without strictly making the agent *better off* prudential-wise?',
    options: [
      'By banning the word "virtue" from ethics.',
      'By separating **positional/locative goodness** (a good event located inside S’s biography, like heroic martyrdom) from **prudential welfare** (what benefits S herself), warning against conflating *impersonal value inside S’s life* with *well-being for S*.',
      'By claiming martyrs never suffer physically.',
      'By reducing all moral duty to egoism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Campbell distinguishes things *good in S’s life* (e.g., an intrinsically noble sacrifice or aesthetic beauty occurring in S’s biography) from what *constitutes S’s well-being* (*good for S*)—preventing perfectionists from sneaking non-prudential moral admirability into welfare.',
    teachingTakeaway:
      'Campbell’s Locative Distinction: "Good *in* my life" (admirable achievement/virtue) ≠ automatically "Good *for* my well-being" (prudential benefit).',
    distractorAnalysis: {
      0: {
        trapName: 'Virtue Erasure',
        whyTempting: 'Excludes virtue from *welfare*.',
        refutation: 'Campbell honors moral virtue as *morally/impersonally good*, resisting only its collapse into *prudence*.',
      },
      2: {
        trapName: 'Stoic Denial',
        whyTempting: 'Stoics claim virtue guarantees happiness.',
        refutation: 'Modern welfare theory largely concedes self-sacrifice can cost prudential welfare.',
      },
      3: {
        trapName: 'Egoist Inversion',
        whyTempting: 'None.',
        refutation: 'Keeping prudential and moral value separate *protects* genuine altruism.',
      },
    },
  },
  {
    id: 'ax-q209',
    number: 209,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Skelton on Infant/Animal Welfare & Subjectivist Limits',
    sourceAnchor: 'Anthony Skelton, "Children and Well-Being" (2015); Richard Kraut (2007)',
    stem: 'Why do infants, severely cognitively impaired humans, and non-human animals pose a severe structural anomaly for *Autonomy- and Endorsement-Based Subjectivist Theories* of well-being (like Sumner’s or Tiberius’s)?',
    options: [
      'Because infants secretly form detailed reflective life-plans at birth.',
      'Because non-human animals possess no sensory pain or pleasure.',
      'Because beings lacking second-order reflective autonomy or global life-satisfaction concepts *undeniably still have positive and negative well-being*—forcing subjectivists either into disjunctive two-tier theories or back toward objective/hedonic basics.',
      'Because infants have zero moral status in contemporary ethics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sumner’s authentic-happiness criterion requires cognitive life-endorsement and personal autonomy. Yet a flourishing infant or happy dog clearly fares well without autonomous reflection—exposing how pure endorsement views struggle with *non-paradigm welfare subjects*.',
    teachingTakeaway:
      'The Infant/Animal Stress-Test: any welfare criterion demanding reflective life-plans fails to explain why a thriving baby or dog has genuine well-being.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Intellectualizing Infants',
        whyTempting: 'Tries to save endorsement theory everywhere.',
        refutation: 'Infants demonstrably lack narrative/global reflective capacities.',
      },
      1: {
        trapName: 'Cartesian Automaton Myth',
        whyTempting: 'Descartes doubted animal minds.',
        refutation: 'Contemporary axiology overwhelmingly recognizes animal sentience and welfare.',
      },
      3: {
        trapName: 'Status Confounding',
        whyTempting: 'None.',
        refutation: 'Infants hold full moral standing; the puzzle is solely theoretical fit for autonomy-heavy welfare criteria.',
      },
    },
  },
  {
    id: 'ax-q210',
    number: 210,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Wolf’s Hybrid Meaningfulness & Prudential Integration',
    sourceAnchor: 'Susan Wolf, Meaning in Life and Why It Matters (2010)',
    stem: 'How does Susan Wolf’s famous dictum—"meaning arises when *subjective attraction meets objective attractiveness*"—intersect with the Objective List vs. Subjectivism debate in axiology?',
    options: [
      'It endorses pure existential subjectivism ("anything you passionately like, even counting blades of grass, is deeply meaningful").',
      'It argues meaning and well-being are completely mutually exclusive.',
      'It relies solely on religious revelation.',
      'It proposes a *conjunctive hybrid* avoiding both poles: engaging with an *objectively worthwhile project* while experiencing *alienated boredom* fails subjective resonance, while loving *worthless trivia* (Sisyphus rolling rocks) fails objective worth.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Wolf’s *fitting fulfillment* hybrid shows why neither pure subjectivism (happy grass-counter) nor unendorsed objectivism (joyless drudgery for a good cause) captures full prudential-axiological flourishing: both *active subjective engagement* and *independent objective value* must lock together.',
    teachingTakeaway:
      'Wolf’s Hybrid Formula: Subjectively gripped + Objectively worthy = Meaningful flourishing (defeating both Sisyphus-fulfilled and bored-philanthropist cases).',
    distractorAnalysis: {
      0: {
        trapName: 'Grass-Counter Affirmation',
        whyTempting: 'Rawls’s grass-counter enjoys his task.',
        refutation: 'Wolf rejects Richard Taylor’s pure subjective-fix for Sisyphus precisely because rolling meaningless stones lacks *objective attractiveness*.',
      },
      1: {
        trapName: 'Antagonism Error',
        whyTempting: 'Wolf distinguishes meaning from narrow self-interest.',
        refutation: 'While conceptually distinct from narrow comfort, meaningful activity richly enhances a good human life.',
      },
      2: {
        trapName: 'Theological Narrowing',
        whyTempting: '"Meaning of life" sounds theological.',
        refutation: 'Wolf develops a secular naturalistic-realist account.',
      },
    },
  },
  {
    id: 'ax-q211',
    number: 211,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Rabinowicz’s Supervaluation / Fitting-Attitude Model of Parity',
    sourceAnchor: 'Wlodek Rabinowicz, "Value Relations" (2008, Theoria)',
    stem: 'How does Wlodek Rabinowicz formalize Ruth Chang’s relation of *parity* ("on a par") inside Fitting-Attitude Theory without treating parity as an unanalyzable primitive?',
    options: [
      'By characterizing value relations through *sets of permissible preference rankings (K)*: X and Y are *on a par* iff it is permissible to prefer X over Y (under some admissible *k ∈ K*) AND permissible to prefer Y over X (under another *k′ ∈ K*), while ruling out that indifference is required across all *k*.',
      'By forcing all permissible preferences to agree completely.',
      'By claiming parity applies exclusively to arithmetic prime numbers.',
      'By replacing preferences with random dice throws.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Rabinowicz’s *Value Relations* taxonomy (yielding 15 possible pairwise positions!), X is *better than* Y iff *every* permissible preference ordering puts X > Y; X and Y are *equal* iff every ordering makes X ~ Y; and X and Y are *on a par* when admissible preference rankings allow *preferring X* as well as *preferring Y* (unlike strict equality, where preferring one over the other is *not* fitting).',
    teachingTakeaway:
      'Rabinowicz’s FA elegance: *Equality* = must be indifferent; *Parity* = fitting to prefer A *or* fitting to prefer B (two-way permissible preference).',
    distractorAnalysis: {
      1: {
        trapName: 'Unanimity Reduction',
        whyTempting: 'Supervaluationism requires unanimity for "better."',
        refutation: 'Unanimity across *all* rankings yields strict *betterness* or strict *equality*, erasing parity.',
      },
      2: {
        trapName: 'Mathematical Pun',
        whyTempting: 'None.',
        refutation: 'Rabinowicz builds formal deontic/preference models of *evaluative parity*.',
      },
      3: {
        trapName: 'Arbitrariness Confusion',
        whyTempting: 'Multiple admissible rankings look random.',
        refutation: 'Each permissible ranking in *K* reflects a *justified, coherent weighting* of competing covering-value dimensions.',
      },
    },
  },
  {
    id: 'ax-q212',
    number: 212,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Carlson on Parity vs. Weak Interval Orders',
    sourceAnchor: 'Erik Carlson, "Parity Demystified" (2010, Theoria)',
    stem: 'Why does Erik Carlson argue in "Parity Demystified" that Ruth Chang’s *Small-Improvement* cases can actually be captured cleanly inside standard numerical *interval-order* measurement without mysterious non-scalar ontologies?',
    options: [
      'Because Carlson denies small improvements ever change value.',
      'Because representing each option’s value by a numerical *interval* [a, b] where "X is better than Y" requires *min(X) > max(Y)* (interval dominance) naturally generates non-transitive "neither better nor worse" overlaps where *X+* improves *X* without clearing *Y*’s upper bound.',
      'Because interval orders are strictly symmetric.',
      'Because Carlson reduces aesthetic quality to mass in kilograms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In measurement theory (Fishburn/Luce semiorders and interval orders), mapping Lawyer to [4, 7], Lawyer+ to [4.1, 7.1], and Clarinetist to [3, 8] gives *Lawyer+ > Lawyer* (if threshold/dominance shifts) or overlap sensitivity where neither beats Clarinetist—demystifying parity mathematically.',
    teachingTakeaway:
      'Measurement theory’s *interval orders* model parity cleanly: two overlapping intervals neither beat each other nor collapse into identical intervals (*equality*).',
    distractorAnalysis: {
      0: {
        trapName: 'Sensitivity Denial',
        whyTempting: 'Inverts Small-Improvement.',
        refutation: 'Carlson specifically explains *how* small improvements trigger asymmetric overlaps.',
      },
      2: {
        trapName: 'Order-Property Error',
        whyTempting: '"Neither better nor worse" is symmetric.',
        refutation: 'Interval *betterness* (> when entire intervals separate) is strictly asymmetric and transitive!',
      },
      3: {
        trapName: 'Physicalist Parody',
        whyTempting: 'Uses numerical intervals.',
        refutation: 'Intervals represent abstract cardinal/ordinal bounds under multi-criteria uncertainty or weight ranges.',
      },
    },
  },
  {
    id: 'ax-q213',
    number: 213,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Chang’s Chaining Argument Against Radical Incomparability',
    sourceAnchor: 'Ruth Chang, "Against Constitutive Incommensurability or Buying and Selling Friends" (2001)',
    stem: 'How does Ruth Chang’s *Chaining Argument* attack claims that radically different goods (like "a mediocre clarinet career" and "a Nobel-winning legal career") are strictly *incomparable*?',
    options: [
      'By claiming musical skill is measured in decibels.',
      'By refusing to compare any two careers.',
      'By constructing a gradual chain from *brilliant lawyer* down through slight decrements (*adequate lawyer*, *terrible lawyer*) to *mediocre clarinetist*—arguing that if each adjacent small drop preserves comparability (or parity), radical incomparability collapses across the continuum.',
      'By asserting Nobel Prizes automatically invalidate all artistic careers.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Chang’s Chaining Argument tests radical incomparabilism: start from *superb clarinetist* (on a par with *superb lawyer*), step downward to *terrible clarinetist*—clearly worse than *superb lawyer*! Because small improvements/decrements along one dimension preserve comparability, the poles must be comparable too.',
    teachingTakeaway:
      'Chang’s Chaining Argument: small step-changes along one good show that "apples and oranges" *are* comparable once disparities grow large enough.',
    distractorAnalysis: {
      0: {
        trapName: 'Acoustic Reduction',
        whyTempting: 'None.',
        refutation: 'Artistic excellence involves interpretive depth, not loudness.',
      },
      1: {
        trapName: 'Radical Incomparabilist Flip',
        whyTempting: 'States the *opponent’s* view.',
        refutation: 'Chang argues *against* widespread incomparability, defending *comparability via parity*.',
      },
      3: {
        trapName: 'Lexical Dismissal',
        whyTempting: 'Nobel is prestigious.',
        refutation: 'At equal peaks (Mozart vs. top jurist), Chang treats them as *on a par*, not ranked by prize brand.',
      },
    },
  },
  {
    id: 'ax-q214',
    number: 214,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Gustafsson on Non-Transitivity of "Neither Better Nor Worse" vs. Parity',
    sourceAnchor: 'Johan E. Gustafsson, "Parity and Indeterminacy" (2013/2020)',
    stem: 'In formal axiomatic critiques of parity (such as Johan E. Gustafsson’s), what distinction separates *parity* from simple *incompleteness with non-transitive indifference*?',
    options: [
      'Gustafsson proves indifference is always transitive in mathematics.',
      'Parity requires both options to score zero.',
      'Gustafsson denies that Small-Improvement cases exist in practical life.',
      'While *non-comparability* also produces a failure of transitivity for "neither better nor worse" under small improvements, establishing genuine *parity* (as a positive comparable relation rather than a comparability gap) requires showing why A and B still interact with dominated/dominating steps differently from mere gaps.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Both *incomparability* and *parity* share the formal negative signature: ¬(A > B), ¬(B > A), ¬(A = B), and ¬(A+ > B) despite A+ > A! Therefore, proving Small-Improvement failure *by itself* leaves open whether the pair is *on a par* or *incomparable*—forcing Chang to lean on positive Chaining/substantive criteria.',
    teachingTakeaway:
      'Crucial formal insight: Small-Improvement proves ¬(*equal*), NOT by itself *par* vs. *incomparable*—you need extra criteria to tell parity from a gap!',
    distractorAnalysis: {
      0: {
        trapName: 'Transitive Indifference Dogma',
        whyTempting: 'Standard equality is transitive.',
        refutation: 'In semiorders (Luce 1956), even perceptual *indifference* fails transitivity.',
      },
      1: {
        trapName: 'Zero-Value Error',
        whyTempting: 'None.',
        refutation: 'Parity routinely holds between high-value goods.',
      },
      2: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Critics grant the Small-Improvement intuition while disputing whether it isolates *parity* over *incomparability* or *vagueness*.',
      },
    },
  },
  {
    id: 'ax-q215',
    number: 215,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Broome’s "Greediness of Neutrality" Collapse Theorem',
    sourceAnchor: 'John Broome, Weighing Lives (2004), Ch. 10–12',
    stem: 'In John Broome’s *Weighing Lives*, how does the "Greediness of Neutrality" destroy the intuitive idea of a **neutral range** of life-qualities (where adding lives between +10 and +50 makes the world "neither better nor worse")?',
    options: [
      'Combined with transitivity and the Pareto/Principle of Personal Good, a neutral range becomes *greedy*: comparing [World A] ~ [World A + neutral person at +20], then upgrading that person from +20 to +40 (still inside the range!) forces [A + +40] > [A + +20] ~ [A], contradicting neutrality unless neutrality is a single knife-edge *point*.',
      'Because neutral lives consume too much oxygen.',
      'Because transitivity guarantees *every* life is worth negative infinity.',
      'Because Broome assumes no two people can have different ages.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Broome’s proof is razor-sharp: suppose [A] is *equally good* as [A, +20] AND *equally good* as [A, +40]. Since [A, +40] is strictly *better* for that added person (hence strictly better than [A, +20] by Personal Good), transitivity yields *A ~ [A, +40] > [A, +20] ~ A* → contradiction! If you avoid contradiction via incomparability instead of equality, the incomparability *swallows* large gains ("greediness").',
    teachingTakeaway:
      'Broome’s Greediness Theorem: a *neutral range* under transitivity + Pareto collapses into self-contradiction—forcing either *knife-edge neutrality* (0 or *c*) or massive *greediness gaps*.',
    distractorAnalysis: {
      1: {
        trapName: 'Ecological Literalism',
        whyTempting: 'Resource scarcity affects real populations.',
        refutation: 'Broome’s formal theorem assumes *fixed* unaffected utilities for existing people.',
      },
      2: {
        trapName: 'Absurd Polarity',
        whyTempting: 'None.',
        refutation: 'Transitivity is a formal order axiom, silent on absolute utilities.',
      },
      3: {
        trapName: 'Demography Distractor',
        whyTempting: 'None.',
        refutation: 'Lifetime well-being numbers abstract cleanly across lifespans.',
      },
    },
  },
  {
    id: 'ax-q216',
    number: 216,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Arrhenius’s Population Impossibility Theorems',
    sourceAnchor: 'Gustaf Arrhenius, "An Impossibility Theorem for Welfarist Axiologies" (2000, Economics & Philosophy)',
    stem: 'What do Gustaf Arrhenius’s Welfarist Population Impossibility Theorems formally demonstrate about combining intuitive population axioms?',
    options: [
      'That Total Utilitarianism uniquely satisfies every moral intuition.',
      'That **no transitive, complete welfarist ordering** can simultaneously satisfy basic plausible adequacy conditions—such as Dominance, Non-Extreme Priority, Avoidance of the Repugnant Conclusion, Avoidance of the Sadistic Conclusion, and Non-Anti-Egalitarianism—forcing every theory to break at least one core moral intuition.',
      'That population ethics only applies to populations above 100 billion.',
      'That Average Utilitarianism escapes every paradox cleanly.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Analogous to Arrow’s Theorem in social choice, Arrhenius proves mathematically that a small set of seemingly weak, compelling population principles—such as avoiding *Repugnance*, avoiding *Sadism*, respecting *Dominance*, and preserving *Quality*—are **mutually inconsistent** under a complete transitive ordering.',
    teachingTakeaway:
      'Arrhenius’s Arrow-like Theorem: there is *no* clean transitive population axiology satisfying Dominance, Anti-Repugnance, Anti-Sadism, and Quality all at once.',
    distractorAnalysis: {
      0: {
        trapName: 'Totalist Illusion',
        whyTempting: 'Totalism has clean math.',
        refutation: 'Total Utilitarianism violates *Anti-Repugnance* and *Quality*.',
      },
      2: {
        trapName: 'Scale Distractor',
        whyTempting: 'Large finite N appears in proofs.',
        refutation: 'Arrhenius’s conditions govern *all* finite population comparisons.',
      },
      3: {
        trapName: 'Averagist Myth',
        whyTempting: 'Averagism resists Z.',
        refutation: 'Averagism triggers the Sadistic Conclusion and violates Dominance / Mere Addition.',
      },
    },
  },
  {
    id: 'ax-q217',
    number: 217,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Arrhenius’s Critique of Lexical / Non-Archimedean Escapes',
    sourceAnchor: 'Gustaf Arrhenius, Population Ethics (Ch. 7–8); Erik Carlson (2022)',
    stem: 'Suppose a theorist tries to escape Arrhenius’s Impossibility Theorem by introducing a *lexical threshold*: "No quantity of barely positive lives can ever beat a sufficiently large group of sublime lives." Why does Arrhenius show lexical thresholds still fail?',
    options: [
      'Because sublime lives cannot exist mathematically.',
      'Because lexical thresholds always reduce to Benthamite sums.',
      'Because across a gradual descending chain (dropping from Level 1 to Level 2, 2 to 3, ..., down to Level *k*), either one tiny 1-unit drop triggers an implausible infinite *discontinuity* (*Ridiculous Conclusion*), or else step-by-step finite trade-offs bridge across the threshold and restore the Repugnant Conclusion!',
      'Because lexical theories forbid creating any new children.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Arrhenius generalizes Parfit’s dilemma: if a lexical boundary sits at quality *L*, then a huge number of lives at *L − ε* cannot equal *one* life at *L + ε* (violating *Non-Extreme Priority* / continuity across a negligible ε gap). Yet removing sharp cutoffs lets small trade-offs cascade straight into Z.',
    teachingTakeaway:
      'Lexical Population Dilemma: sharp threshold = *absurd discontinuity* across ε; smooth trade-offs = *cascading collapse* into the Repugnant Conclusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Existence Skepticism',
        whyTempting: 'None.',
        refutation: 'High-quality lives are straightforwardly modeled in population tables.',
      },
      1: {
        trapName: 'Collapse Error',
        whyTempting: 'None.',
        refutation: 'Lexical orderings are explicitly *non-Archimedean*, the opposite of Benthamite addition.',
      },
      3: {
        trapName: 'Anti-Natalist Misreading',
        whyTempting: 'None.',
        refutation: 'Lexical thresholds gladly endorse adding lives *above* the threshold.',
      },
    },
  },
  {
    id: 'ax-q218',
    number: 218,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Greaves on Moral Uncertainty & Population Axiology',
    sourceAnchor: 'Hilary Greaves, "Population Axiology" (2017, Philosophy Compass); MacAskill, Bykvist & Ord (2020)',
    stem: 'What paradox arises in *moral uncertainty* when a decision-maker puts positive credence in both *Total Utilitarianism* (unboundedly scalable by N) and *Average Utilitarianism* (bounded by per-capita average) and tries to maximize expected moral value?',
    options: [
      'Average Utilitarianism always dominates Total Utilitarianism.',
      'The decision-maker becomes indifferent between saving one life and saving a million.',
      'Moral uncertainty proves all ethical theories have equal credence.',
      'The *Fanaticism / Swamping Problem*: Total Utilitarianism’s stakes scale *without bound* with population size *N*, so even tiny credence in Totalism swamps large credences in bounded theories (like Averagism) on cosmic/existential choices.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hilary Greaves and Will MacAskill highlight *intertheoretic value comparison* and *fanaticism*: because Total Utilitarianism’s value grows linearly with trillions of future beings while Average Utilitarianism stays capped per person, intertheoretic expectation favors Totalist-aligned existential preservation even at low credence.',
    teachingTakeaway:
      'Under *moral uncertainty*, unbounded additive theories (Totalism) threaten to *swamp* bounded theories (Averagism, Person-Affecting) whenever vast populations are at stake.',
    distractorAnalysis: {
      0: {
        trapName: 'Dominance Reversal',
        whyTempting: 'Averagism avoids Z.',
        refutation: 'Mathematically, a bounded utility function *cannot* swamp an unbounded *O(N)* function as *N → ∞*.',
      },
      1: {
        trapName: 'Sensitivity Loss',
        whyTempting: 'None.',
        refutation: 'Totalism is maximally sensitive to numbers saved.',
      },
      2: {
        trapName: 'Equi-Credence Fallacy',
        whyTempting: 'None.',
        refutation: 'Bayesian moral uncertainty assigns *unequal* philosophical credences.',
      },
    },
  },
  {
    id: 'ax-q219',
    number: 219,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Rank-Discounted / Bounded Population Views vs. Separability',
    sourceAnchor: 'Dean Spears & Mark Budolfson (2021); Geir Asheim & Stéphane Zuber (2014)',
    stem: 'How does Rank-Discounted Utilitarianism (weighting each additional person’s utility by a geometrically decaying factor *βⁱ* ordered from worst-off or highest-rank) resist the Repugnant Conclusion—and what axiom does it sacrifice?',
    options: [
      'A decaying geometric series sums to a finite ceiling even as *N → ∞*, preventing billions of barely positive lives from outscoring a finite paradise—at the cost of violating **Independence of Unaffected People** (and *Anonymity* or *Separability*).',
      'It guarantees zero inequality across every generation.',
      'It requires every individual’s welfare to equal zero.',
      'It preserves strict additive separability across unaffected continents.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asheim & Zuber’s Rank-Discounted Utilitarianism (weighting the *i*-th best-off person by *βⁱ* with *0 < β < 1*) avoids the Repugnant Conclusion cleanly because *∑ βⁱ·ε* converges below *A*! Yet like all concave/rank-sensitive theories, adding a person shifts the *ranks* of unaffected others, breaking Separability.',
    teachingTakeaway:
      'Rank-Discounted Utilitarianism blocks World Z via convergent geometric weights—paying the price of *non-separability* across unaffected populations.',
    distractorAnalysis: {
      1: {
        trapName: 'Egalitarian Guarantee Myth',
        whyTempting: 'Rank-weighting from worst-off is prioritarian.',
        refutation: 'It weights unequal lives differently rather than forcing literal equality.',
      },
      2: {
        trapName: 'Nihilistic Collapse',
        whyTempting: 'None.',
        refutation: 'Welfare levels remain ordinary positive/negative numbers.',
      },
      3: {
        trapName: 'Separability Illusion',
        whyTempting: 'Separability looks harmless.',
        refutation: 'Rank-dependent weights inherently couple every person’s weight to *everyone else’s* relative rank.',
      },
    },
  },
  {
    id: 'ax-q220',
    number: 220,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Frick on Contractualism and Standards for Procreation',
    sourceAnchor: 'Johann Frick, "Conditional Reasons and the Procreation Asymmetry" (2020, Philosophical Perspectives)',
    stem: 'How does Johann Frick explain the *Procreation Asymmetry* ("we have strong reason *not* to create a miserable child, yet *no* comparable duty to create a happy child") without invoking Benatar’s extreme anti-natalism?',
    options: [
      'By claiming happy children are actually miserable.',
      'By invoking **conditional/wide vs. narrow standard-setting**: creating a *miserable* life violates a moral standard *whose beneficiary exists to bear a valid complaint* (the child’s life is worse than non-existence), whereas failing to create a happy child leaves *no one* with a grievance—splitting *conditional* procreative duties from *unconditional* duties.',
      'By adopting Classical Total Utilitarianism.',
      'By denying parents have any duties toward children already born.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Frick grounds the Procreation Asymmetry in *conditional vs. non-conditional reasons*: once a child *will* exist under an action, we owe her a threshold of decent life (creating a miserable life wrongs *her*); when no child exists under non-conception, there is no bearer of a *well-being-raising* complaint.',
    teachingTakeaway:
      'Frick’s asymmetry defense: *creating misery* generates an existing bearer with a valid complaint; *not creating bliss* harms nobody.',
    distractorAnalysis: {
      0: {
        trapName: 'Benatar Collapse',
        whyTempting: 'Both discuss the asymmetry.',
        refutation: 'Frick explicitly *defends* the intuitive asymmetry *against* Benatar’s anti-natalism.',
      },
      2: {
        trapName: 'Totalist Contradiction',
        whyTempting: 'None.',
        refutation: 'Total Utilitarianism *rejects* the asymmetry—it treats creating happy people as a strong duty!',
      },
      3: {
        trapName: 'Anti-Parental Distortion',
        whyTempting: 'None.',
        refutation: 'Existing children enjoy strong unconditional duties of care.',
      },
    },
  },
  {
    id: 'ax-q221',
    number: 221,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Bader’s Conditional Axiology & Escaping Broome’s Greediness',
    sourceAnchor: 'Ralf M. Bader, "Conditional Goodness and the Greediness of Neutrality" (2022)',
    stem: 'How does Ralf Bader propose escaping John Broome’s *Greediness of Neutrality* collapse when comparing populations of differing sizes?',
    options: [
      'By rejecting transitivity for fixed-population comparisons.',
      'By setting the critical level equal to minus infinity.',
      'By distinguishing *attributive/conditional goodness* (a life’s value conditional on existence) from *unconditional betterness across worlds*, arguing that standard comparability/Pareto principles apply *only conditionally on the same individuals existing*—breaking the bridge Broome uses to transmit neutrality across different-person worlds.',
      'By converting everyone to Average Utilitarianism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bader’s *conditionalism* (akin to actualist/person-affecting structural restriction) blocks Broome’s contradiction by denying unconditional cross-world completeness: goodness *for* P requires P’s existence, so adding a person at +20 versus +40 only triggers Personal Good when comparing *two worlds where P exists*, not via transitive mediation through *A* (where P does not exist).',
    teachingTakeaway:
      'Bader exits Broome’s Greediness trap by scoping *Personal Good* conditionally on fixed existence—resisting transitive chaining through non-existence.',
    distractorAnalysis: {
      0: {
        trapName: 'Fixed-Population Chaos',
        whyTempting: 'Temkin drops transitivity broadly.',
        refutation: 'Bader preserves clean transitivity wherever populations share identical individuals.',
      },
      1: {
        trapName: 'Infinity Parody',
        whyTempting: 'None.',
        refutation: 'Setting *c = −∞* would rate even hellish lives better than non-existence.',
      },
      3: {
        trapName: 'Averagist Retreat',
        whyTempting: 'None.',
        refutation: 'Average Utilitarianism is a complete transitive impersonal ordering, not conditionalist.',
      },
    },
  },
  {
    id: 'ax-q222',
    number: 222,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Eklund’s Alternative Conceptual Schemes & Normative Indeterminacy',
    sourceAnchor: 'Matti Eklund, Choosing Normative Concepts (2017)',
    stem: 'In Matti Eklund’s *Choosing Normative Concepts*, what foundational meta-axiological threat does the "Alternative Thick Concepts" puzzle (*good* vs. *good\**, *right* vs. *right\**) pose to straightforward non-naturalist realism?',
    options: [
      'It proves thick terms only exist in Indo-European languages.',
      'It establishes that non-natural properties have physical mass.',
      'It demonstrates that Hare’s two-component analysis succeeds trivially.',
      'If another community uses evaluative concepts *good\** and *courageous\** with identical normative *action-guiding* roles to ours yet systematically shifted descriptive extensions, realism faces the problem of *which* community’s concepts track genuine normative reality (*"choosing normative concepts"*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Eklund extends Hare/McDowell/Putnam to *meta-normative metasemantics*: if two linguistic communities share the same *thin normative role* (commending/requiring) attached to diverging descriptive tracks (*good* vs. *good\**), there is no obvious non-arbitrary standard for which concept carves normative reality at its joints—threatening normative pluralism or relativism.',
    teachingTakeaway:
      'Eklund’s Metasemantic Challenge: if *good\** plays the exact same normative role with slightly shifted reference, how does realism privilege *our* "good"?',
    distractorAnalysis: {
      0: {
        trapName: 'Philological Narrowing',
        whyTempting: 'Mentions linguistic communities.',
        refutation: 'Eklund’s thought experiment concerns *all* possible normative vocabularies.',
      },
      1: {
        trapName: 'Physicalist Confusion',
        whyTempting: 'None.',
        refutation: 'Non-naturalists explicitly deny evaluative properties are physical.',
      },
      2: {
        trapName: 'Disentangling Non-Sequitur',
        whyTempting: 'Mentions descriptive vs. normative roles.',
        refutation: 'Eklund’s puzzle deepens the challenge for both realists and expressivists rather than vindicating Hare.',
      },
    },
  },
  {
    id: 'ax-q223',
    number: 223,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Scheler’s Material A Priori & Critique of Kantian Formalism',
    sourceAnchor: 'Max Scheler, Formalism in Ethics and Non-Formal Ethics of Values (1913–16)',
    stem: 'Why does Max Scheler accuse Immanuel Kant of committing a "false dichotomy" between *rational formalism* and *empirical hedonism*?',
    options: [
      'Because Kant mistakenly assumed *all* material (contentful) values must be empirical/hedonic desires—overlooking an *a priori material hierarchy of objective values* (sensible < vital < spiritual < holy) directly intuited through intentional *Wertfühlen* (value-feeling).',
      'Because Scheler thinks Kant was secretly a radical Benthamite.',
      'Because Scheler denies *a priori* truths exist in ethics.',
      'Because Kant rejected the concept of human dignity.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kant equated *material* (having specific content/goods) with *empirical/heteronomous*, leaving only *formal universalizability*. Scheler separates *material vs. formal* from *a posteriori vs. a priori*, demonstrating genuine *material a priori* laws of value-rank (e.g., spiritual values outrank sensory pleasure *a priori*).',
    teachingTakeaway:
      'Scheler’s breakthrough against Kant: *Material* (content-rich) does NOT mean *empirical/relative*—there is an *a priori material order of values*!',
    distractorAnalysis: {
      1: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Kant is the arch-opponent of Benthamite hedonism.',
      },
      2: {
        trapName: 'Empiricist Inversion',
        whyTempting: 'Scheler emphasizes feeling (*Wertfühlen*).',
        refutation: 'Scheler’s *Wertfühlen* yields strict phenomenological *a priori* insight, not empirical induction.',
      },
      3: {
        trapName: 'Dignity Reversal',
        whyTempting: 'None.',
        refutation: 'Kant championed unconditional dignity (*Würde*) of rational persons.',
      },
    },
  },
  {
    id: 'ax-q224',
    number: 224,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Hartmann’s Antinomy of Axiological Determination vs. Freedom',
    sourceAnchor: 'Nicolai Hartmann, Ethics, Vol. III: Moral Freedom (1932)',
    stem: 'Why does Nicolai Hartmann argue that *objective value-realism* actually **requires** genuine human freedom (rather than deterministic "moral necessity" where grasping the good forces action)?',
    options: [
      'Because values physically push human muscles automatically.',
      'Because values exert *ideal ought-to-be (ideales Seinsollen)* without causal compulsion: unlike laws of nature, values *appeal* to an agent who must bridge the gap between ideal demand and real existence via free *ought-to-do* (*Tunsollen*)—making freedom the *ratio essendi* of moral value.',
      'Because values disappear whenever determinism is false.',
      'Because humans can invent arbitrary mathematical theorems.',
    ],
    correctIndex: 1,
    correctExplanation:
      'For Hartmann, natural laws *compel* reality; ideal values merely *demand* realization without causal power. Therefore a creature wholly determined by physical causes or wholly compelled by Plato’s Good could never carry *moral* worth (*virtue*)—only a free will capable of choosing or betraying values can realize moral value.',
    teachingTakeaway:
      'Hartmann’s Ontology of Value: physical laws *force*; values merely *call*—requiring free agency as the real-world executor of ideal *Seinsollen*.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Causalism',
        whyTempting: 'Confuses normative force with physical force.',
        refutation: 'Hartmann explicitly emphasizes the *powerlessness* (*Ohnmacht*) of ideal values without free human agency.',
      },
      2: {
        trapName: 'Determinist Inversion',
        whyTempting: 'None.',
        refutation: 'Hartmann argues strict determinism destroys moral responsibility and moral values.',
      },
      3: {
        trapName: 'Formalist Drift',
        whyTempting: 'None.',
        refutation: 'Mathematical Platonism applies abstractly, not through moral *Tunsollen*.',
      },
    },
  },
  {
    id: 'ax-q225',
    number: 225,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Gibbard’s Norm-Expressivism on Thick Concepts',
    sourceAnchor: 'Allan Gibbard, Thinking How to Live (2003); Wise Choices, Apt Feelings (1990)',
    stem: 'How does Allan Gibbard’s *quasi-realist / plan-expressivism* try to accommodate thick ethical concepts (*lewd*, *courageous*, *cruel*) without conceding non-naturalist realism?',
    options: [
      'By claiming thick terms are pure meaningless grunts.',
      'By reverting to classical Moorean intuitionism.',
      'By treating thick judgments as expressing **contingency-bound plans or norm-acceptances** tied to worldly circumstances—allowing descriptive worldly conditions and evaluative planning attitudes to intertwine without requiring non-natural metaphysical properties.',
      'By eliminating descriptive facts from moral deliberation.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gibbard (and Simon Blackburn) handles thick concepts via *hybrid/plan expressivism*: calling an act *courageous* expresses a practical plan/norm to admire or choose acts meeting certain worldly risk-profiles, letting expressivists mimic McDowell’s internal linkage quasi-realistically.',
    teachingTakeaway:
      'Expressivist upgrade for thick concepts: tie *worldly descriptive patterns* directly to *norm-acceptances/plans* without postulating eerie non-natural properties.',
    distractorAnalysis: {
      0: {
        trapName: 'Boo-Hooray Caricature',
        whyTempting: 'Ayerian emotivism sounded like grunts.',
        refutation: 'Gibbard’s plan-expressivism models rich logical structure, embeddings, and world-guidedness.',
      },
      1: {
        trapName: 'Metaphysical Swap',
        whyTempting: 'Quasi-realism *sounds* realist.',
        refutation: 'Gibbard’s *quasi*-realism explains realistic discourse from an expressivist/naturalist base.',
      },
      3: {
        trapName: 'Fact-Free Subjectivism',
        whyTempting: 'None.',
        refutation: 'Plans are strictly *hyperplans* conditioned on complete empirical worldly facts.',
      },
    },
  },
  {
    id: 'ax-q226',
    number: 226,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Putnam’s Collapse of the Fact/Value Dichotomy',
    sourceAnchor: 'Hilary Putnam, The Collapse of the Fact/Value Dichotomy (2002)',
    stem: 'How does Hilary Putnam use **epistemic thick concepts** (such as *coherent*, *plausible*, *elegantly explained*, *justified*) alongside ethical thick concepts (*cruel*, *considerate*) to dismantle logical positivism’s Fact/Value Dichotomy?',
    options: [
      'By proving Hume wanted to burn science textbooks.',
      'By claiming scientific facts are merely personal opinions.',
      'By reducing physics entirely to literary criticism.',
      'By arguing that *even scientific "fact-finding"* presupposes **epistemic values** (simplicity, coherence, non-ad-hocness) that resist factorizing into neutral observation + arbitrary subjective preference—so the fact/value entanglement runs all the way down into science itself.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam targets logical positivism’s claim that "facts" live cleanly inside value-free science while "values" are subjective fluff. Even choosing Newton or Einstein depends on *epistemic values* (*simplicity, explanatory fruitfulness*), collapsing the rigid *dichotomy* (while retaining pragmatic *distinctions*).',
    teachingTakeaway:
      'Putnam’s Pragmatist Punchline: Science itself runs on *epistemic values*; thus Fact and Value are *entangled* rather than separated by an ontological wall.',
    distractorAnalysis: {
      0: {
        trapName: 'Humean Caricature',
        whyTempting: 'Hume’s Guillotine is often invoked.',
        refutation: 'Putnam critiques Carnap/emotivists’ rigid *synthetic/analytic/value* trichotomy while reading Hume historically more subtly.',
      },
      1: {
        trapName: 'Postmodern Relativism',
        whyTempting: 'Entanglement sounds skeptical of objectivity.',
        refutation: 'Putnam insists *values can be objective* too—not that science becomes arbitrary opinion!',
      },
      2: {
        trapName: 'Disciplinary Collapse',
        whyTempting: 'None.',
        refutation: 'Putnam honors rigorous empirical testing alongside pragmatic epistemic norms.',
      },
    },
  },
  {
    id: 'ax-q227',
    number: 227,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Moore’s Open Question Argument vs. Canberra Plan Functionalism',
    sourceAnchor: 'G. E. Moore, Principia Ethica (1903), §13; Frank Jackson, From Metaphysics to Ethics (1998)',
    stem: 'How does Frank Jackson’s *Moral Functionalism (the Canberra Plan)* respond to G. E. Moore’s Open Question Argument without collapsing into crude linguistic synonymy?',
    options: [
      'By accepting that "good" isn’t *analytically synonymous* in ordinary thought with any single natural predicate, yet arguing mature folk morality implicitly defines "good" as *the descriptive natural property occupying the functional network role* of moral goodness—establishing **a posteriori/networked moral naturalism**.',
      'By agreeing with Moore that goodness is non-natural.',
      'By denying human folk morality contains any conceptual network.',
      'By claiming "Is pleasure good?" is an analytically contradictory sentence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like H₂O = water or Lewis’s Ramsey-sentence functionalism in mind, Jackson’s Canberra Plan defines moral terms via their *total platitudinous network role*. Even if speakers find "Is N good?" open before working out the full Ramsey solution, *goodness* still turns out identically to a natural property (*Cornell* vs. *analytic functionalism*).',
    teachingTakeaway:
      'Canberra Plan response to Moore: *Conceptual* openness ("is N good?") does not block *functional/metaphysical identity* once folk morality’s full role-network is solved.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Naturalist Surrender',
        whyTempting: 'Accepts Open Question intuitions.',
        refutation: 'Jackson’s whole book defends *moral naturalism* (*ethical properties = descriptive properties*).',
      },
      2: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'None.',
        refutation: 'Folk moral platitudes are the essential input to Jackson’s Ramsey sentence.',
      },
      3: {
        trapName: 'Semantic Absurdity',
        whyTempting: 'None.',
        refutation: 'Closed questions are tautologies ("Is a bachelor unmarried?"), not contradictions.',
      },
    },
  },
  {
    id: 'ax-q228',
    number: 228,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Korsgaard’s Kantian Regress of Conditions',
    sourceAnchor: 'Christine Korsgaard, Creating the Kingdom of Ends (1996), Ch. 4 ("Kant’s Formula of Humanity")',
    stem: 'In Christine Korsgaard’s reconstruction of Kant’s *Regress of Conditions* for the Formula of Humanity, how does valuing an ordinary conditioned end (like enjoying music or winning a race) compel commitment to rational humanity as an *unconditioned end*?',
    options: [
      'Because music is legally banned unless you read Kant.',
      'Because rational choice takes its chosen end to be *objectively justified*; chasing the chain of conditions (*why is this good?*) cannot stop at desires (which are themselves conditioned), forcing *rational nature itself*—as the source conferring value onto ends—to serve as the unconditioned end-in-itself.',
      'Because every human desire is automatically infallible.',
      'Because Korsgaard defines "unconditioned" as "momentarily pleasant."',
    ],
    correctIndex: 1,
    correctExplanation:
      'Korsgaard reconstructs Kant’s *regress*: whenever you rationally pursue X, you treat X as *good* (sufficiently justified). Since X’s goodness is *conditioned* on your rational choice/needs rather than intrinsic to X alone, the regress terminates only in *humanity (rational agency)*—the power of setting ends itself—which must therefore hold *unconditional worth*.',
    teachingTakeaway:
      'Korsgaard’s Regress: Conditioned ends borrow value from *rational choice* ⇒ Rational agency itself must be treated as the *unconditioned source of value*.',
    distractorAnalysis: {
      0: {
        trapName: 'Legalistic Parody',
        whyTempting: 'None.',
        refutation: 'The regress is transcendental-practical, not statutory.',
      },
      2: {
        trapName: 'Infallible-Desire Error',
        whyTempting: 'Says desires confer value.',
        refutation: 'Desires confer value *only* when endorsed under universalizable rational principles.',
      },
      3: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'None.',
        refutation: 'Momentary pleasure is Kant’s paradigm of *conditioned* inclination.',
      },
    },
  },
  {
    id: 'ax-q229',
    number: 229,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Schroeder’s Relational "Good For" vs. Geachian Attributive Reduction',
    sourceAnchor: 'Mark Schroeder, "Value and the Right Kind of Reason" (2010); Toni Rønnow-Rasmussen (2011)',
    stem: 'Why do critics like Mark Schroeder and Toni Rønnow-Rasmussen warn against assimilating *personal value* ("X is good *for* P") directly into Geach/Thomson’s *attributive* ("X is a good *K*")?',
    options: [
      'Because "good for" only applies to tools like hammers.',
      'Because Geach proved personal pronouns do not exist.',
      'Because "P" in "good for P" is not a functional *kind-noun*; rather than evaluating whether X functions well *as an instance of P*, "good for P" expresses a *beneficiary/care-indexed relation* (what benefits P or warrants favoring for P’s sake).',
      'Because Rønnow-Rasmussen denies "good for" can ever be evaluated truthfully.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Geach’s attributive form ("X is a good *toaster*"), *X* belongs to kind *K* and satisfies *K*-standards. In "nutritious food is good *for Maria*," food is *not* an instance of Maria; "for Maria" indexes a *relational beneficiary*, breaking the attributive template.',
    teachingTakeaway:
      'Category distinction: *Attributive* ("good *K*") = X exemplifies kind *K*; *Relational Personal* ("good *for P*") = X benefits beneficiary *P*.',
    distractorAnalysis: {
      0: {
        trapName: 'Tool Narrowing',
        whyTempting: 'Hammers are classic attributive examples.',
        refutation: 'Attributive "good" covers organisms and roles too, while *personal* "good for" covers sentient beneficiaries.',
      },
      1: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Geach analyzed adjective syntax, never denying pronouns.',
      },
      3: {
        trapName: 'Skeptical Reversal',
        whyTempting: 'None.',
        refutation: 'Rønnow-Rasmussen’s *Personal Value* systematically validates truth-apt personal value claims.',
      },
    },
  },
  {
    id: 'ax-q230',
    number: 230,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Zimmerman’s Instrumental vs. Contributory vs. Significative Value',
    sourceAnchor: 'Michael J. Zimmerman, The Nature of Intrinsic Value (2001); C. I. Lewis (1946)',
    stem: 'In refined value taxonomies, how does *contributory value* (or *inherent/significative* value) differ structurally from standard *instrumental value*?',
    options: [
      'Instrumental value exists only in ancient tools.',
      'Contributory value always has negative mathematical sign.',
      'Significative value means monetary resale value.',
      '*Instrumental value* rests on a **causal means-to-effect** relation (like medicine causing health), whereas *contributory value* rests on a **mereological part-to-whole** relation (a brush-stroke or musical note constituting part of a valuable organic painting/symphony without causing an external effect).',
    ],
    correctIndex: 3,
    correctExplanation:
      'C. I. Lewis and Zimmerman separate *causal* instrumentality (X brings about separate good Y later) from *constitutive/contributory* value (X is an internal *part* of a complex good whole W, contributing to W’s organic unity directly without being a dispensable external means).',
    teachingTakeaway:
      'Causal link (*means → end*) = **Instrumental**; Mereological link (*part ∈ whole*) = **Contributory**.',
    distractorAnalysis: {
      0: {
        trapName: 'Artifact Narrowing',
        whyTempting: '"Instrument" sounds like tools.',
        refutation: 'Actions, policies, and experiences can all bear causal instrumental value.',
      },
      1: {
        trapName: 'Polarity Error',
        whyTempting: 'None.',
        refutation: 'Parts can contribute positively or negatively to organic wholes.',
      },
      2: {
        trapName: 'Exchange-Value Swap',
        whyTempting: 'None.',
        refutation: 'Significative/symbolic value (e.g., wedding rings) expresses meaning rather than cash price.',
      },
    },
  },
  {
    id: 'ax-q231',
    number: 231,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Oddie’s Linear Value Geometry & Vectorial Composition',
    sourceAnchor: 'Graham Oddie, "Recombinant Values" (2001, Philosophical Studies)',
    stem: 'How does Graham Oddie’s *Recombinant Value Theory* attempt to preserve principled calculation across *organic unities* without collapsing into chaotic holistic particularism?',
    options: [
      'By modeling atomic states in a structured vector/state space where values obey systematic *recombination/hyperplane geometry*—showing when organic shifts follow regular structural rules (e.g., distance from an ideal or complementary balance) rather than random exceptions.',
      'By eliminating all multi-part states from axiology.',
      'By proving Euclidean geometry is ethically required.',
      'By asserting Moore’s Principle implies total randomness.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Oddie ("Recombinant Values") maps composite states into a geometric/linear value space, analyzing *separability*, *monotonicity*, and *organic interaction* as structural geometric properties (e.g., symmetric balance or convex combination) rather than an unsystematic list of ad hoc organic exceptions.',
    teachingTakeaway:
      'Oddie’s *Recombinant Values* tames Moorean organic unities geometrically—distinguishing principled structural complementarity from brute non-additivity.',
    distractorAnalysis: {
      1: {
        trapName: 'Atomistic Retreat',
        whyTempting: 'Atomic states simplify addition.',
        refutation: 'Oddie’s entire project studies how atomic values *recombine* into wholes.',
      },
      2: {
        trapName: 'Literal Geometry Error',
        whyTempting: 'Uses "geometry" metaphorically.',
        refutation: 'Vector-space geometry models *abstract evaluative dimensions*, not physical space.',
      },
      3: {
        trapName: 'Particularist Surrender',
        whyTempting: 'Dancy embraces uncodifiable holism.',
        refutation: 'Oddie defends systematic *formal structure* inside value recombination.',
      },
    },
  },
  {
    id: 'ax-q232',
    number: 232,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Hansson’s Preference Change & Non-Monotonic Axiology',
    sourceAnchor: 'Sven Ove Hansson, The Structure of Values and Norms (2001)',
    stem: 'In Sven Ove Hansson’s *The Structure of Values and Norms*, how does formal *contractive/revisive preference modeling* handle conflicts between monadic ("good") and dyadic ("better than") predicates under shifting alternatives?',
    options: [
      'By declaring monadic "good" completely undefinable in terms of "better than."',
      'By relating monadic "good" to *upper-set / sufficiency* cuts inside a *ceteris paribus* preference relation (where *X* exceeds a contextually fixed neutral baseline), while modeling *preference revision* via AGM-style belief-revision contractions when new evaluative constraints arrive.',
      'By proving preferences can never change over a lifetime.',
      'By assuming every agent prefers pain to pleasure.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hansson unifies formal axiology and AGM-style dynamic logic: defining *good/bad* via preference comparisons against *indifferent/neutral* thresholds (*Chisholm/Sosa*-style) and formalizing how rational preference orderings contract/revise coherently under new information.',
    teachingTakeaway:
      'Hansson integrates static value logic (*good* defined via *better-than-baseline*) with dynamic *AGM preference revision*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Definitionalism',
        whyTempting: 'Moore took "good" as primitive.',
        refutation: 'Hansson follows Halldén/von Wright/Chisholm in systematically inter-defining monadic and dyadic value terms.',
      },
      2: {
        trapName: 'Static Dogma',
        whyTempting: 'Classical preference logic is static.',
        refutation: 'Hansson specifically innovates *dynamic preference change*.',
      },
      3: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Preference axioms remain formal and structural.',
      },
    },
  },
  {
    id: 'ax-q233',
    number: 233,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Chisholm’s Non-Symmetric Organic Unity (B ~ C yet A+B > A+C)',
    sourceAnchor: 'Roderick Chisholm, Brentano and Intrinsic Value (1986), Ch. 6',
    stem: 'In Roderick Chisholm’s formal logic of organic unities, why can two isolated states *B* and *C* be *equally good* (*B ~ C*), yet combining them with *A* makes *[A ∧ B]* strictly better than *[A ∧ C]*?',
    options: [
      'Because "equally good" is non-reflexive.',
      'Because *A* always erases *C* physically.',
      'Because *A* may stand in a relation of *intensification* or *fitting harmony* with *B* (e.g., *A* = hard philosophical inquiry, *B* = true discovery) while triggering *defeat* or *incongruity* with *C* (*C* = unearned lottery prize of equal isolated worth)—breaking context-independent substitution.',
      'Because Chisholm rejects the law of excluded middle.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Chisholm’s formal failure of *substitutivity of equals* inside organic wholes captures why equal isolated values behave asymmetrically in context: matching *harmony* (*intensification*) vs. *clashing* (*defeat*) turns *B ~ C* into *A+B > A+C*.',
    teachingTakeaway:
      'In organic value logic, *B ~ C* does NOT guarantee *(A ∧ B) ~ (A ∧ C)* whenever *A* intensifies *B* or defeats *C*.',
    distractorAnalysis: {
      0: {
        trapName: 'Logic Confusion',
        whyTempting: 'None.',
        refutation: 'Equivalence in isolated value is reflexive; what fails is *compositionality* (substitutivity under conjunction).',
      },
      1: {
        trapName: 'Causal Elimination',
        whyTempting: 'None.',
        refutation: 'Conjunction *A ∧ C* explicitly includes *both* states obtaining.',
      },
      3: {
        trapName: 'Intuitionistic Logic Drift',
        whyTempting: 'None.',
        refutation: 'Chisholm works in classical modal/axiological logic.',
      },
    },
  },
  {
    id: 'ax-q234',
    number: 234,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Hurka vs. Zimmerman on Proportionality in Recursive Virtue',
    sourceAnchor: 'Thomas Hurka, Virtue, Vice, and Value (2001); Michael J. Zimmerman (2001)',
    stem: 'Why does Thomas Hurka’s recursive virtue formula require an *upper cap / proportionality bound* so that loving a base good *A* (say, 1 unit of pleasure) cannot generate *greater* total value than *A* itself—or multiply infinitely by iterating higher-order self-love?',
    options: [
      'Because Hurka denies higher-order love of virtue has any value.',
      'Because Zimmerman requires all virtue values to be negative.',
      'Because proportionality applies only to aesthetics.',
      'Because without a bounded scaling factor (e.g., virtue’s value strictly less than its object’s magnitude *k < 1*), loving a trivial good or stacking nested self-approving thoughts ("I love that I love that I love X") could generate unbounded value out of thin air (*"bootstrapping/fanatical self-congratulation"*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Hurka carefully sets a *diminishing recursion constant* (*|attitude value| < |object value|*) and *Proportionality* so that (1) loving a 1-util candy bar cannot outscore saving a life, and (2) infinite narcissistic nesting ("loving my loving my loving X") converges to a bounded fraction rather than exploding.',
    teachingTakeaway:
      'Hurka’s Recursion Safeguard: the *attitudinal value* of loving good *G* must remain strictly bounded relative to *G*’s own base magnitude (*k < 1*) to block self-congratulatory value explosion.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Order Collapse',
        whyTempting: 'Caps higher-order recursion.',
        refutation: 'Hurka *affirms* positive second-order value for loving virtue; he simply scales it geometrically below base goods.',
      },
      1: {
        trapName: 'Sign Inversion',
        whyTempting: 'None.',
        refutation: 'Loving good is positive in both Zimmerman and Hurka.',
      },
      2: {
        trapName: 'Domain Shrinkage',
        whyTempting: 'None.',
        refutation: 'Proportionality is the central moral constraint of Hurka’s virtue axiology.',
      },
    },
  },
  {
    id: 'ax-q235',
    number: 235,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Rowland’s Buck-Passing Pluralism & Thick-Value Resistance',
    sourceAnchor: 'Richard Rowland, "The Buck-Passing Account of Value" (2019)',
    stem: 'In Richard Rowland’s comprehensive defense and critique of Buck-Passing, why do *thick* evaluative properties (*cruel*, *witty*, *majestic*) seem far easier to accommodate via buck-passing than *thin* goodness—or conversely, how do they test uniform FA analysis?',
    options: [
      'A *thick* property like *admirable* or *funny* naturally specifies *which* particular attitude (admiration, amusement) is fitting, whereas *good simpliciter* faces *which-attitude ambiguity*—forcing buck-passers either toward pluralistic attitude-disjunctions or primitive "pro-attitude" placeholders.',
      'Because thick terms have no descriptive criteria.',
      'Because buck-passing forbids referencing any attitude besides fear.',
      'Because Rowland proves Scanlon was actually an emotivist.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While "good" struggles to specify *what* favoring attitude counts (desire? admire? promote? respect?), thick and response-dependent concepts (*enviable, funny, contemptible, admirable*) neatly pair with specific attitudes—though critics ask whether *cruelty* reduces cleanly without circular moral appeal.',
    teachingTakeaway:
      'Buck-Passing works most naturally on *attitude-indexed* concepts (*admirable*, *desirable*); *good simpliciter* must either pick a master attitude or list a disjunction.',
    distractorAnalysis: {
      1: {
        trapName: 'Thin-Thick Reversal',
        whyTempting: 'Confuses thin and thick.',
        refutation: 'Thick concepts are defined by having *rich* descriptive constraints.',
      },
      2: {
        trapName: 'Single-Sentiment Strawman',
        whyTempting: 'None.',
        refutation: 'FA theories cover all positive/negative sentiments.',
      },
      3: {
        trapName: 'Meta-Ethical Misattribution',
        whyTempting: 'None.',
        refutation: 'Scanlon is a resolute *cognitivist realist* about reasons.',
      },
    },
  },
  {
    id: 'ax-q236',
    number: 236,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'Howard’s "Fittingness-First" Normative Program',
    sourceAnchor: 'Christopher Howard, "The Fundamentality of Fit" (2019, Oxford Studies in Metaethics)',
    stem: 'What ambitious structural inversion does Christopher Howard’s "Fittingness-First" meta-axiology propose against Scanlonian *Reasons-First* Buck-Passing?',
    options: [
      'Taking *goodness* to explain both reasons and fittingness.',
      'Taking *fittingness* (matching/merit between attitude and object, e.g., admiration fitting the admirable) as the **fundamental, irreducible normative primitive**, analyzing *both* value ("good = fitting to favor") and *right-kind reasons* ("facts explaining/contributing to fit") out of fittingness—dissolving WKR.',
      'Reducing all normativity to biological survival.',
      'Eliminating reasons from practical philosophy altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Reasons-First*, demon bribes create WKR because practical reasons apply to *inducing* attitudes. Howard’s *Fittingness-First* takes *fit* as primary: a demon bribe makes *inducing* admiration *practically good*, never *fitting*—so defining right-kind reasons via *fit* cleanly quarantines WKR.',
    teachingTakeaway:
      'Fittingness-First (Howard, McHugh & Way): *Fit* is basic; *Value* = fitting to favor; *Right-Kind Reason* = contributor to fit (quarantining demon bribes).',
    distractorAnalysis: {
      0: {
        trapName: 'Value-First Inversion',
        whyTempting: 'That is Crisp/Moorean *Value-First*.',
        refutation: 'Howard explicitly puts *Fittingness* prior to both Value and Reasons.',
      },
      2: {
        trapName: 'Naturalistic Reduction',
        whyTempting: '"Fit" sounds evolutionary.',
        refutation: 'Normative *fittingness* is an irreducible non-natural normative relation, not Darwinian fitness.',
      },
      3: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Demotes *reasons* from fundamental status.',
        refutation: 'Howard *analyzes* reasons via fittingness rather than eliminating them.',
      },
    },
  },
  {
    id: 'ax-q237',
    number: 237,
    tier: 'Expert',
    subfield: SF.FA,
    topic: 'McHugh & Way on Fittingness as Correctness',
    sourceAnchor: 'Conor McHugh & Jonathan Way, "Fittingness First" (2016, Ethics)',
    stem: 'How do Conor McHugh and Jonathan Way connect *fittingness* to constitutive norms of attitudes (like truth for belief, danger for fear, goodness for desire) to block Wrong-Kind Reasons?',
    options: [
      'By claiming desire’s constitutive standard is truth rather than goodness.',
      'By denying belief has any constitutive standard.',
      'By analyzing fittingness via *value-preserving constitutive standards* (an attitude *A* is fitting to *X* iff *X* satisfies the *correctness condition* internal to *A*-ing—e.g., *X* being worthy of admiration—while reasons for *bringing about A* fail to satisfy *A*’s internal correctness test).',
      'By conceding demon threats actually make mud admirable.',
    ],
    correctIndex: 2,
    correctExplanation:
      'McHugh & Way argue that *reasons* are defined in terms of *fittingness* (a reason to φ is a premise of *good reasoning* toward φ, where good reasoning preserves *fittingness*). Thus demon threats give reasons to *want/induce* admiring mud, never fittingness-preserving reasons to *admire* mud.',
    teachingTakeaway:
      'McHugh & Way’s bridge: *Good reasoning* preserves *fittingness*; since demon bribes don’t preserve admiration-fit, they fail the right-kind reasoning test.',
    distractorAnalysis: {
      0: {
        trapName: 'Standard Swap',
        whyTempting: 'Belief aims at truth.',
        refutation: 'Belief aims at *truth*; fear aims at *the dangerous*; admiration at *the admirable*.',
      },
      1: {
        trapName: 'Normless Epistemology',
        whyTempting: 'None.',
        refutation: 'Truth is the paradigmatic correctness standard for belief.',
      },
      3: {
        trapName: 'Bullet-Biting Error',
        whyTempting: 'None.',
        refutation: 'The entire paper aims to *refute* WKR collapse.',
      },
    },
  },
  {
    id: 'ax-q238',
    number: 238,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Bradley’s Deprivationism on the Evil of Death & Lucretius’s Symmetry',
    sourceAnchor: 'Ben Bradley, Well-Being and Death (2009); Thomas Nagel (1970)',
    stem: 'How does Ben Bradley’s *Deprivationism* (*Difference-Making* axiology of death) answer Lucretius’s Symmetry Argument—the claim that since we don’t regret prenatal non-existence before birth, we shouldn’t view posthumous death as a bad deprivation?',
    options: [
      'By asserting prenatal non-existence and death are equally tragic.',
      'By denying anyone ever regrets dying early.',
      'By adopting Epicureanism ("death harms nobody").',
      'By defining the harm of an event as *w(actual world) − w(nearest counterfactual world without that event)*: had a 25-year-old not died today, she would live decades more, whereas being born decades earlier would counterfactually belong to *a different person* (Parfit’s Origin Essentialism / Nagel’s asymmetric baseline).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bradley formalizes Deprivationism cleanly: death at 25 is bad for you *to the extent the nearest world where you survive that crash gives you more total lifetime welfare*. Prenatal "deprivation" fails counterfactual asymmetry (changing conception-time changes *who* exists, or falls under time-bias).',
    teachingTakeaway:
      'Deprivationism (*Difference-Making*): Death’s badness = *W(closest survival world) − W(actual premature-death world)*—explaining why premature death harms even though the dead feel nothing.',
    distractorAnalysis: {
      0: {
        trapName: 'Symmetric Bullet-Biting',
        whyTempting: 'Fred Feldman explores biting Lucretius’s bullet symmetrically.',
        refutation: 'Nagel and Parfit defend *biological/origin asymmetry* separating early birth from late death.',
      },
      1: {
        trapName: 'Psychological Denial',
        whyTempting: 'None.',
        refutation: 'The puzzle is *axiological* (is death genuinely bad?), not whether humans fear it.',
      },
      2: {
        trapName: 'Epicurean Capitulation',
        whyTempting: 'Lucretius argues for Epicurean symmetry.',
        refutation: 'Bradley’s Deprivationism is explicitly *anti-Epicurean*.',
      },
    },
  },
  {
    id: 'ax-q239',
    number: 239,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Kauppinen’s Agential Meaningfulness vs. Momentary Well-Being',
    sourceAnchor: 'Antti Kauppinen, "Meaningfulness and Time" (2012, Philosophy and Phenomenological Research)',
    stem: 'How does Antti Kauppinen refine Velleman’s narrative theory of well-being by focusing on **coherence of agency across past, present, and future** (*meaningfulness*)?',
    options: [
      'A life is more *meaningful* (and richer) when present actions **exercise capacities to realize worthwhile goals shaped by past commitments and aiming at future fulfillment**—explaining why late achievements retroactively validate earlier struggles while pure hedonic blips lack integrative weight.',
      'Meaningfulness depends purely on word count in one’s autobiography.',
      'Past sacrifices always reduce present well-being.',
      'Agency plays zero role in human flourishing.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kauppinen argues that narrative value isn’t merely passive literary aesthetics ("looking like a neat movie"): it reflects *agential teleology*—whether our earlier efforts actually succeed in leading through present effort into worthwhile future realization.',
    teachingTakeaway:
      'Kauppinen grounds *narrative value* in **diachronic agential teleology**: past effort + present execution + future worthwhile realization.',
    distractorAnalysis: {
      1: {
        trapName: 'Literary Literalism',
        whyTempting: 'Uses "narrative" terminology.',
        refutation: 'Kauppinen stresses *practical agential coherence*, not literal storytelling.',
      },
      2: {
        trapName: 'Additive Blindness',
        whyTempting: 'Pain is locally negative.',
        refutation: 'Struggle integrated into later triumph gains positive relational significance.',
      },
      3: {
        trapName: 'Passive Experientialism',
        whyTempting: 'Hedonism ignores agency.',
        refutation: 'Kauppinen makes *goal-directed agency* the core driver of narrative meaning.',
      },
    },
  },
  {
    id: 'ax-q240',
    number: 240,
    tier: 'Expert',
    subfield: SF.WELLBEING,
    topic: 'Bramble’s Experiential Hedonist Reply to Nozick’s Experience Machine',
    sourceAnchor: 'Ben Bramble, "The Experience Machine" (2016); Roger Crisp (2006)',
    stem: 'How do sophisticated contemporary hedonists (such as Ben Bramble or Matthew Silverstein) counter Nozick’s Experience Machine intuition *without* retreating from mental-state internalism?',
    options: [
      'By admitting Nozick proved hedonism completely false.',
      'By diagnosing our reluctance to plug in as driven by **status-quo bias, moral duties to loved ones outside, and evolutionary distrust of illusion**—arguing that once we run *reverse* Experience Machine thought experiments ("you discover you’ve *already* been plugged in for 30 years—would you unplug into bleak reality?"), intuitions flip back toward experientialism.',
      'By claiming the Experience Machine fails to stimulate dopamine.',
      'By asserting simulated pleasure is logically impossible.',
    ],
    correctIndex: 1,
    correctExplanation:
      'De Brigard’s empirical *Reverse Experience Machine* and Bramble’s error-theory show much of Nozick’s pull comes from *attachment to existing reality/status quo* and worry about abandoning real friends—while if you are *already* happy inside a machine (with loved ones’ consent), unplugging into dreary isolation feels far less compelling.',
    teachingTakeaway:
      'The *Reverse Experience Machine* check: separating *intrinsic experiential value* from *status-quo bias* and *other-regarding moral commitments*.',
    distractorAnalysis: {
      0: {
        trapName: 'Direct Surrender',
        whyTempting: 'Many readers feel Nozick’s pull.',
        refutation: 'Bramble mounts a vigorous *defense* of internalist hedonism.',
      },
      2: {
        trapName: 'Hardware Quibble',
        whyTempting: 'Doubts neuroscience.',
        refutation: 'Nozick stipulates *perfect* neurostimulation; critics cannot dodge via tech skepticism.',
      },
      3: {
        trapName: 'Logical Impossibility Claim',
        whyTempting: 'None.',
        refutation: 'Simulated experiences clearly produce real felt pleasure.',
      },
    },
  },
  {
    id: 'ax-q241',
    number: 241,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Voorhoeve’s Aggregate-Relevant Claims vs. Kamm’s Aggregation',
    sourceAnchor: 'Alex Voorhoeve, "How Should We Aggregate Competing Claims?" (2014, Ethics)',
    stem: 'How does Alex Voorhoeve’s **Aggregate-Relevant Claims (ARC)** principle solve Kamm’s dilemma—allowing small harms to add up against comparable small harms while forbidding billions of headaches from outweighing one person’s death?',
    options: [
      'By forbidding *all* moral aggregation across people.',
      'By counting headaches as equal to lost limbs.',
      'By ruling that a person’s claim is *relevant* to aggregate *only if it is sufficiently large relative to the single strongest competing claim* (e.g., ≥ 1/100th in severity), so minor headaches drop out of relevance when paired against a death while moderate injuries still aggregate.',
      'By letting the wealthiest claimant decide.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Voorhoeve’s ARC offers an elegant middle ground between pure utilitarianism (total aggregation) and strict anti-aggregation: claims within a *pairwise relevance threshold* of the top individual claim aggregate normally, while trivial claims (like sore throats vs. death) are *excluded from aggregation* rather than summed endlessly.',
    teachingTakeaway:
      'Voorhoeve’s ARC: Aggregate only claims *individually comparable in stakes* to the strongest single claim—blocking billion-headache tyranny cleanly.',
    distractorAnalysis: {
      0: {
        trapName: 'Taurekian Extremism',
        whyTempting: 'Resists cross-tier aggregation.',
        refutation: 'ARC explicitly aggregates *relevant* claims (saving 5 lives beats 1 life; saving 100 broken legs can beat 1 paralysis).',
      },
      1: {
        trapName: 'Utilitarian Flattening',
        whyTempting: 'None.',
        refutation: 'ARC introduces non-additive *relevance filtering* precisely against utilitarian flattening.',
      },
      3: {
        trapName: 'Plutocratic Parody',
        whyTempting: 'None.',
        refutation: 'Claims measure moral/welfare stakes impartially.',
      },
    },
  },
  {
    id: 'ax-q242',
    number: 242,
    tier: 'Expert',
    subfield: SF.PARITY,
    topic: 'Schoenfield on Moral Vagueness & Decision Theory Under Parity',
    sourceAnchor: 'Miriam Schoenfield, "Moral Vagueness Is Ontic Vagueness" (2016)',
    stem: 'Why does Miriam Schoenfield argue that even if *moral indeterminacy/parity* exists between options A and B, standard expected-utility style deliberation still struggles unless we reject **classical supervaluationism** about decision-making?',
    options: [
      'Because supervaluationism predicts all acts are morally forbidden.',
      'Because semantic vagueness guarantees all numbers are equal.',
      'Because vagueness occurs only in empirical physics.',
      'Because under risk and supervaluationist indeterminacy, two options *A* and *B* that have no sharp precise probability/value ordering can violate **stochastic dominance** or force an agent to treat "permissible across some precisifications" inconsistently over sequential bets (*money-pumps*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Schoenfield (and Bales, Cohen, & Handfield) uncover formal decision-theoretic friction: when comparative values have *parity or ontic vagueness*, extending them to *risky lotteries* breaks von Neumann–Morgenstern independence or invites sequential *money-pumps* unless decision rules adapt beyond simple maximization.',
    teachingTakeaway:
      'Parity + Risky Lotteries = deep decision-theory tension (avoiding money-pumps without sneaking in arbitrary sharp completion).',
    distractorAnalysis: {
      0: {
        trapName: 'Prohibition Collapse',
        whyTempting: 'None.',
        refutation: 'Supervaluationism usually makes *both* admissible choices permissible.',
      },
      1: {
        trapName: 'Equality Collapse',
        whyTempting: 'None.',
        refutation: 'Indeterminacy across sharpenings differs sharply from equality.',
      },
      2: {
        trapName: 'Scope Exclusion',
        whyTempting: 'None.',
        refutation: 'Schoenfield explicitly defends *ontic moral vagueness*.',
      },
    },
  },
  {
    id: 'ax-q243',
    number: 243,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Boonin’s Defense of the "Implausible Conclusion" in Non-Identity',
    sourceAnchor: 'David Boonin, The Non-Identity Problem and the Ethics of Future People (2014)',
    stem: 'In *The Non-Identity Problem and the Ethics of Future People*, which heroic horn of Parfit’s dilemma does David Boonin endorse after auditing every attempted escape?',
    options: [
      'He bites the bullet and defends the **"Implausible Conclusion"**: when an act does *not harm* any existing or resulting individual (compared to her sole alternative of non-existence) and infringes no prior rights, the act is *morally permissible*—even in Parfit’s Depletion and 14-Year-Old Mother cases.',
      'He proves Parfit’s Time-Dependence Claim is scientifically false.',
      'He concludes Total Utilitarianism is undeniable.',
      'He argues non-existent people can sign legal contracts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boonin systematically dismantles every wide, impersonal, and rights-based attempt to avoid Non-Identity—concluding rationally that the *person-affecting intuition* ("an act cannot be wrong if it harms nobody and leaves everyone better off than they would otherwise be") wins, forcing acceptance of the *Implausible Conclusion*.',
    teachingTakeaway:
      'Boonin’s radical rigor: rather than abandon person-affecting ethics, bite the bullet that Non-Identity acts harming nobody aren’t morally wrong.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Denial',
        whyTempting: 'Tries to evade Non-Identity easily.',
        refutation: 'Boonin wholeheartedly affirms genetic Time-Dependence.',
      },
      2: {
        trapName: 'Impersonalist Flip',
        whyTempting: 'Parfit leans impersonal/wide.',
        refutation: 'Boonin argues *against* impersonalism in favor of strict person-affecting permissibility.',
      },
      3: {
        trapName: 'Contractual Parody',
        whyTempting: 'None.',
        refutation: 'Boonin denies merely possible people hold pre-conception rights.',
      },
    },
  },
  {
    id: 'ax-q244',
    number: 244,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Thomas’s Asymmetry & Incompleteness Escape from Arrhenius',
    sourceAnchor: 'Teruji Thomas, "Some Possibilities in Population Axiology" (2018, Mind)',
    stem: 'How does Teruji Thomas propose escaping Gustaf Arrhenius’s Population Impossibility Theorems without biting either the *Repugnant Conclusion* or the *Sadistic Conclusion*?',
    options: [
      'By claiming human lives always carry identical constant value 1.',
      'By dropping *Universal Completeness* via **evaluative incompleteness / parity** between worlds of vastly different sizes (allowing *A* and *Z* to be *incomparable/on a par* or letting *critical-level parity intervals* block transitive collapse into Sadistic or Repugnant comparisons).',
      'By redefining happiness as negative pain.',
      'By denying Pareto dominance for fixed-size populations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Arrhenius’s impossibility theorems assume a *complete* ordering across all population pairs. Teruji Thomas shows that permitting genuine *incompleteness / parity* across radical shifts in population size (consistent with fixed-population Pareto and strict transitivity of strict betterness) avoids both Z and Sadism.',
    teachingTakeaway:
      'Teruji Thomas’s Population Escape: surrender *Completeness* (allow parity/incomparability across vast population-size shifts) rather than surrender *Anti-Repugnance* or *Anti-Sadism*.',
    distractorAnalysis: {
      0: {
        trapName: 'Flat Egalitarianism',
        whyTempting: 'None.',
        refutation: 'Constant unit value makes every equal-population life identical regardless of torture or bliss.',
      },
      2: {
        trapName: 'Polarity Absurdity',
        whyTempting: 'None.',
        refutation: 'Standard welfare levels preserve positive happiness and negative pain.',
      },
      3: {
        trapName: 'Fixed-Population Chaos',
        whyTempting: 'Confuses cross-size gaps with fixed-size Pareto.',
        refutation: 'Thomas strictly preserves Dominance/Pareto whenever population identities/sizes align.',
      },
    },
  },
  {
    id: 'ax-q245',
    number: 245,
    tier: 'Expert',
    subfield: SF.POPULATION,
    topic: 'Rabinowicz’s Permissible-Weights Neutrality Range',
    sourceAnchor: 'Wlodek Rabinowicz, "Broome and the Intuition of Neutrality" (2009, Philosophical Issues)',
    stem: 'How does Wlodek Rabinowicz use his **fitting-attitude / permissible-rankings model** (*Value Relations*) to defend a "Neutrality Range" intuition against Broome’s *Greediness* collapse?',
    options: [
      'By admitting every neutral life is strictly equal to zero.',
      'By sacrificing fixed-population Pareto.',
      'By interpreting "neutrality across range [*c₁, c₂*]" not as strict *equality*, but as **normative parity/incomparability**: for each admissible critical threshold *c ∈ [c₁, c₂]* inside the permissible set *K*, adding a life at *u* counts *better* on some *c* and *worse* on others—preserving transitivity on every single *c* while blocking Broome’s contradiction.',
      'By rejecting transitivity on every individual ranking *c*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Rabinowicz’s supervaluationist FA solution gives each admissible evaluator a *sharp* critical level *c ∈ [c₁, c₂]*. Every single *c* is strictly transitive and non-contradictory; at the collective *meta-level*, adding a life inside *[c₁, c₂]* is neither determinately better nor worse than non-addition—yet *A + +40* still determinately beats *A + +20* on *every c*!',
    teachingTakeaway:
      'Rabinowicz’s Supervaluationist Exit: inside range *[c₁, c₂]*, adding a person is *neither determinately better nor worse* (incomparable/par) rather than *strictly equal*—breaking Broome’s contradiction cleanly.',
    distractorAnalysis: {
      0: {
        trapName: 'Point-Collapse',
        whyTempting: 'Broome forces a single point if equality is used.',
        refutation: 'Rabinowicz explicitly avoids equality, replacing it with *supervaluational indeterminacy/parity*.',
      },
      1: {
        trapName: 'Pareto Violation Error',
        whyTempting: 'None.',
        refutation: 'Personal Good (*[A, +40] > [A, +20]*) holds on *every* admissible sharpening *c*!',
      },
      3: {
        trapName: 'Intransitivity Confusion',
        whyTempting: 'Incomparability mimics non-transitivity.',
        refutation: 'Every admissible ranking *c* in *K* remains 100% transitive.',
      },
    },
  },
  {
    id: 'ax-q246',
    number: 246,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Kyle’s Epistemic Thick Concepts (Astute, Dogmatic, Gullible)',
    sourceAnchor: 'Brent G. M. Kyle, "How Are Thick Terms Evaluative?" (2013); Virtue Epistemology',
    stem: 'How does extending the Thin-vs.-Thick debate from ethics into **epistemic axiology** (*gullible, dogmatic, astute, intellectually conscientious*) reinforce non-reductive value theory?',
    options: [
      'It proves epistemic evaluation is purely subjective entertainment.',
      'It eliminates truth as an epistemic standard.',
      'It proves Moore’s Open Question fails in logic.',
      'Just as ethical thick terms fuse empirical behavior with moral appraisal, epistemic thick terms (*dogmatic, perceptive*) unite cognitive reliability/evidence-handling with normative epistemic appraisal—showing *factual inquiry itself* relies on disentangling-resistant thick standards.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Thick *epistemic* concepts (highlighted by Kyle, Putnam, and Zagzebski) mirror Williams/McDowell’s ethical analysis: you cannot specify the descriptive boundary separating *firm conviction* from *dogmatism* or *open-mindedness* from *gullibility* without relying on shared epistemic evaluative standards.',
    teachingTakeaway:
      'Thick concepts cross domains: *Astute / Dogmatic / Gullible* prove that fact-value fusion shapes *epistemic normativity* just as deeply as ethics.',
    distractorAnalysis: {
      0: {
        trapName: 'Subjectivist Caricature',
        whyTempting: 'Evaluative sounds subjective.',
        refutation: 'Virtue epistemologists treat epistemic thick terms as *objective* cognitive standards.',
      },
      1: {
        trapName: 'Alston/Rorty Collapse',
        whyTempting: 'None.',
        refutation: 'Epistemic virtues explicitly aim at truth and understanding.',
      },
      2: {
        trapName: 'Open Question Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Epistemic thick terms actually extend Moore/McDowell’s anti-reductionist insights.',
      },
    },
  },
  {
    id: 'ax-q247',
    number: 247,
    tier: 'Expert',
    subfield: SF.THICK,
    topic: 'Charles Taylor’s Strong Evaluation vs. Weak Preference',
    sourceAnchor: 'Charles Taylor, "What Is Human Agency?" (1977); Sources of the Self (1989)',
    stem: 'How does Charles Taylor’s distinction between *Weak Evaluators* (utilitarian preference-weighers) and *Strong Evaluators* reshape the foundations of value pluralism?',
    options: [
      'A *Strong Evaluator* assesses desires themselves using qualitative vocabularies of *higher vs. lower, noble vs. base, meaningful vs. trivial*—rejecting the flat utilitarian picture where desires differ solely in felt urgency or quantity.',
      'Weak evaluators care only about physical weightlifting.',
      'Strong evaluators reject all cultural traditions unconditionally.',
      'Taylor argues strong evaluation reduces to Benthamite hedonic calculus.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taylor argues that human moral identity depends on *strong evaluation*: distinguishing desires not merely by which wins out contingently (*weak evaluation*, like choosing chocolate vs. vanilla), but by qualitative *vocabularies of worth* (*courageous, degrading, authentic, sacred*) that define who we aspire to be.',
    teachingTakeaway:
      'Taylor’s contrast: *Weak evaluation* weighs preferences quantitatively ("which itch is stronger?"); *Strong evaluation* ranks goods qualitatively ("which life is worthy?").',
    distractorAnalysis: {
      1: {
        trapName: 'Athletic Pun',
        whyTempting: 'None.',
        refutation: '"Strong" designates qualitative depth of normative vocabulary.',
      },
      2: {
        trapName: 'Hyper-Individualist Error',
        whyTempting: 'None.',
        refutation: 'Taylor is a leading communitarian/hermeneutic thinker emphasizing inherited shared frameworks.',
      },
      3: {
        trapName: 'Benthamite Reversal',
        whyTempting: 'None.',
        refutation: 'Taylor’s essay is a landmark critique of Benthamite *weak evaluation*.',
      },
    },
  },
  {
    id: 'ax-q248',
    number: 248,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Śaṅkara’s Advaita Axiology: Exhaustibility of Karma-Fruits vs. Brahmajñāna',
    sourceAnchor: 'Śaṅkara, Brahmasūtrabhāṣya I.1.1–4; Bṛhadāraṇyakopaniṣadbhāṣya',
    stem: 'In Advaita Vedānta’s axiological critique of Mīmāṃsā ritualism (*Karmakāṇḍa*), why does Ādi Śaṅkara deny that action (*karma*)—even perfectly performed *dharma*—can ever produce the highest good (*niḥśreyasa / mokṣa*)?',
    options: [
      'Because Śaṅkara holds that Vedic rituals are strictly illegal.',
      'Because *everything produced or modified by action (kārya)* is inherently **time-bound, finite, graded, and exhaustible** (*kṣayiṣṇu*)—just as heavenly *abhyudaya* wears out—whereas the supreme good (*mokṣa*) is **eternal, unproduced, non-dual self-recognition** (*brahmajñāna*), discoverable solely through knowledge, never manufactured by action.',
      'Because Advaita endorses *kāma* (sensory pleasure) as the sole unconditional value.',
      'Because Śaṅkara denies any distinction between bondage and liberation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Śaṅkara’s master argument (*Brahmasūtrabhāṣya* I.1.4; *Muṇḍaka* 1.2.12) grounds an axiological ceiling on *instrumentality*: anything *achieved as an effect of action* can also be depleted or lost (*yathā ihakarmacito lokaḥ kṣīyate*). Unconditioned *mokṣa* cannot be an instrumental *product*; it is the already-realized eternal ground unveiled by knowledge (*jñāna*).',
    teachingTakeaway:
      'Śaṅkara’s Axiological Theorem: Whatever action *produces* is finite and exhaustible (*abhyudaya*); therefore unconditioned *mokṣa* must be *discovered* by knowledge, never *manufactured* by deeds.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Prohibition Confusion',
        whyTempting: 'Śaṅkara critiques ritualism.',
        refutation: 'Śaṅkara affirms *karma/dharma* as valid *preparatory purification* (*cittaśuddhi*) within *vyāvahārika* life.',
      },
      2: {
        trapName: 'Cārvāka Projection',
        whyTempting: 'None.',
        refutation: 'Advaita subordinates transient sensory *kāma* strictly to liberation.',
      },
      3: {
        trapName: 'Neo-Vedanta Caricature',
        whyTempting: 'Non-duality blurs empirical contrasts.',
        refutation: 'At the empirical/axiological pedagogical level, Śaṅkara rigidly enforces *viveka* (discrimination between eternal *nitya* and transient *anitya* values).',
      },
    },
  },
  {
    id: 'ax-q249',
    number: 249,
    tier: 'Expert',
    subfield: SF.TAXONOMY,
    topic: 'Abhidharma Axiology: Laukika Kuśala vs. Asamskṛta Nirvāṇa',
    sourceAnchor: 'Vasubandhu, Abhidharmakośabhāṣya Ch. I & VI; Theravāda Dhammasaṅgaṇī',
    stem: 'How does classical Abhidharma Buddhist value theory classify wholesome conditioned states (*laukika kuśala*, like generosity and compassion) relative to unconditioned *Nirvāṇa* (*asaṃskṛta*)?',
    options: [
      'Conditioned *kuśala* states are actually morally evil because they are impermanent.',
      'Nirvāṇa is an eternal creator substance maximizing worldly wealth.',
      '*Laukika kuśala* (mundane wholesome karmic dharmas) carry genuine positive instrumental and restorative value within *saṃsāra*, yet remain conditioned and impermanent (*saṃskṛta*), whereas *Nirvāṇa* alone constitutes the unconditioned, non-perishing cessation of *duḥkha* (*lokottara / asaṃskṛta* ultimate good).',
      'Abhidharma accepts Moorean non-naturalism unchanged.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Abhidharma taxonomy cleanly layers value without collapsing into nihilism: mundane *kuśala* (non-greed, non-hatred, non-delusion) are genuinely wholesome and karmically fruitful (*sukha-vipāka*), yet still *sāsrava* (tainted/conditioned). Supramundane *āryamārga* culminates in unconditioned *Nirvāṇa* (*asaṃskṛta*), transcending karmic exhaustibility.',
    teachingTakeaway:
      'Abhidharma’s two-tier value map: *Laukika kuśala* (conditioned wholesome virtues) prepares the path toward *Asaṃskṛta Nirvāṇa* (unconditioned cessation of suffering).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Karmic Nihilism',
        whyTempting: 'Buddhism critiques attachment to rebirth.',
        refutation: 'Condemning *kuśala* generosity/compassion as evil is a classical Buddhist heresy; wholesome roots are actively cultivated.',
      },
      1: {
        trapName: 'Theistic Import',
        whyTempting: 'Sounds like Advaita Brahman.',
        refutation: 'Abhidharma explicitly classifies *Nirvāṇa* as *nitya/asaṃskṛta* cessation, rejecting any creator deity (*Īśvara*).',
      },
      3: {
        trapName: 'Anachronistic Assimilation',
        whyTempting: 'None.',
        refutation: 'Abhidharma analyzes value through causal *dharma* conditioning and *duḥkha*-cessation rather than Moorean indefinability.',
      },
    },
  },
  {
    id: 'ax-q250',
    number: 250,
    tier: 'Expert',
    subfield: SF.FORMAL,
    topic: 'Grand Axiological Synthesis: Organic Unities, FA Fittingness, Parity & Aggregation',
    sourceAnchor: 'Synthesis: Moore (1903/1922), Korsgaard (1983), Rabinowicz & Rønnow-Rasmussen (2000/2008), Arrhenius (2000)',
    stem: 'Suppose an axiological system tries simultaneously to uphold: (i) **Extrinsic Final Value** (relational artifacts prized as ends), (ii) **Organic Unities** (non-additive holistic interactions), (iii) **FA / Fittingness** (value grounded in fitting attitudes), and (iv) **Arrhenius’s Population Conditions**. Which structural insight ties all four subfields together coherently?',
    options: [
      'A purely scalar, monistic, atomistically additive real-valued scale works seamlessly for all four.',
      'Replacing all value talk with Benthamite sensory intensity solves every paradox cleanly.',
      'Abandoning supervenience across all moral and aesthetic judgments dissolves every contradiction.',
      'Once value bears *non-intrinsic grounds*, *context-sensitive organic interaction*, *multi-dimensional fittingness*, and *cross-population non-separability*, value cannot behave as a flat real-valued scalar sum—explaining why **partial orders / permissible-ranking parity** (Rabinowicz, Chang) and **holistic world-structures** (Carlson, Temkin) emerge across modern value theory as unified structural consequences rather than isolated anomalies.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Axiology’s 20th–21st century evolution follows one continuous formal arc: breaking the naive equation [Intrinsic = Final = Additive = Scalar Complete = Separable]. Relational finality, Chisholmian defeat, Chang/Rabinowicz parity, and Arrhenius’s population impossibility theorems are four faces of the same deep truth: **value space is structurally holistic, multi-dimensional, and non-scalar**.',
    teachingTakeaway:
      'Master Synthesis: Rejecting naive *scalar additivity* connects Korsgaard/R&R-R (relational finality), Chisholm/Carlson (organic holism), Chang/Rabinowicz (parity), and Arrhenius (population limits) into one unified architecture.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Monistic Scalarism',
        whyTempting: 'Appeals to mathematical tidiness.',
        refutation: 'All four breakthroughs—extrinsic finality, organic defeat, parity, and Arrhenius impossibility—explicitly *refute* flat scalar additivity.',
      },
      1: {
        trapName: 'Benthamite Regression',
        whyTempting: 'Classic utilitarian simplicity.',
        refutation: 'Benthamite summation walks straight into Moore’s Organic Unities, Nozick’s Machine, and Parfit’s Repugnant Conclusion.',
      },
      2: {
        trapName: 'Anarchic Anti-Realism',
        whyTempting: 'Non-scalarity looks chaotic.',
        refutation: 'Modern formal axiology replaces *flat scalar sums* with rigorous *partial orders, interval/supervaluation models, and holistic supervenience*, not chaos.',
      },
    },
  },
];