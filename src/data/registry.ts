import type { PhilosophySuite, SuiteMeta } from '../types/philosophy';
import type { SuiteExpansion } from './expansions/types';

export const SUITE_CATALOG: SuiteMeta[] = [
  {
    id: 'metaphysics',
    code: '01',
    title: 'Metaphysics',
    subtitle: 'Being, Substance, Modality, Identity & Grounding',
    group: 'Core Foundations',
    guideWords: 'OUSIA — GROUNDING',
    questionCount: 250,
  },
  {
    id: 'ethics',
    code: '02',
    title: 'Ethics & Metaethics',
    subtitle: 'Normative Theories, Moral Realism & Practical Reason',
    group: 'Core Foundations',
    guideWords: 'EUDAIMONIA — NON-NATURALISM',
    questionCount: 250,
  },
  {
    id: 'epistemology',
    code: '03',
    title: 'Epistemology',
    subtitle: 'Justification, Gettier Cases, Reliabilism & Skepticism',
    group: 'Core Foundations',
    guideWords: 'PRAMA — CONTEXTUALISM',
    questionCount: 250,
  },
  {
    id: 'logic',
    code: '04',
    title: 'Logic & Hetuvidya',
    subtitle: 'Deductive, Modal, Paraconsistent & Nyaya-Buddhist Inference',
    group: 'Core Foundations',
    guideWords: 'MODUS PONENS — VYAPTI',
    questionCount: 250,
  },
  {
    id: 'aesthetics',
    code: '05',
    title: 'Aesthetics',
    subtitle: 'Mimesis, Sublime, Disinterested Judgment & Rasa Theory',
    group: 'Core Foundations',
    guideWords: 'KATHARSIS — DHVANI',
    questionCount: 250,
  },
  {
    id: 'axiology',
    code: '06',
    title: 'Axiology',
    subtitle: 'Intrinsic vs. Instrumental Value, Fitting Attitudes & Incommensurability',
    group: 'Core Foundations',
    guideWords: 'SUMMUM BONUM — PARITY',
    questionCount: 250,
  },
  {
    id: 'indian-philosophy',
    code: '07',
    title: 'Indian Philosophy',
    subtitle: 'Astika & Nastika Darshanas, Pramana & Moksha Dialectics',
    group: 'Traditions & Schools',
    guideWords: 'NYAYA — MADHYAMAKA',
    questionCount: 250,
  },
  {
    id: 'western-philosophy',
    code: '08',
    title: 'Western Philosophy',
    subtitle: 'Pre-Socratic Archē through Modern Idealism & Analytic Turn',
    group: 'Traditions & Schools',
    guideWords: 'ARCHĒ — TRANSCENDENTAL',
    questionCount: 250,
  },
  {
    id: 'philosophical-schools',
    code: '09',
    title: 'Philosophical Schools',
    subtitle: 'Stoicism, Rationalism, Empiricism, Pragmatism & Existentialism',
    group: 'Traditions & Schools',
    guideWords: 'ATARAXIA — DIFFERANCE',
    questionCount: 250,
  },
  {
    id: 'philosophy-of-mind',
    code: '10',
    title: 'Philosophy of Mind',
    subtitle: 'Dualism, Functionalism, Intentionality & Mental Causation',
    group: 'Mind, Brain & Phenomenology',
    guideWords: 'INTENTIONALITY — SUPERVENIENCE',
    questionCount: 250,
  },
  {
    id: 'consciousness-studies',
    code: '11',
    title: 'Consciousness Studies',
    subtitle: 'Hard Problem, Qualia, Panpsychism, IIT & Global Workspace',
    group: 'Mind, Brain & Phenomenology',
    guideWords: 'QUALIA — ILLUSIONISM',
    questionCount: 250,
  },
  {
    id: 'phenomenology',
    code: '12',
    title: 'Phenomenology',
    subtitle: 'Epoché, Noesis-Noema, Dasein & Embodied Perception',
    group: 'Mind, Brain & Phenomenology',
    guideWords: 'EPOCHĒ — LEBENSWELT',
    questionCount: 250,
  },
  {
    id: 'cognitive-science',
    code: '13',
    title: 'Cognitive Science',
    subtitle: 'Computation, Predictive Processing, 4E Cognition & Modularity',
    group: 'Mind, Brain & Phenomenology',
    guideWords: 'LOT — ENACTIVISM',
    questionCount: 250,
  },
  {
    id: 'neurophilosophy',
    code: '14',
    title: 'Neurophilosophy',
    subtitle: 'Eliminative Materialism, Neural Mechanisms & Free Will Timing',
    group: 'Mind, Brain & Phenomenology',
    guideWords: 'REDUCTION — NEUROPLASTICITY',
    questionCount: 250,
  },
  {
    id: 'philosophy-of-science',
    code: '15',
    title: 'Philosophy of Science',
    subtitle: 'Demarcation, Paradigms, Realism & Underdetermination',
    group: 'Science, Tech & AI',
    guideWords: 'FALSIFICATION — STRUCTURALISM',
    questionCount: 250,
  },
  {
    id: 'philosophy-of-technology',
    code: '16',
    title: 'Philosophy of Technology',
    subtitle: 'Enframing, Technics, Mediation Theory & Sociotechnical Agency',
    group: 'Science, Tech & AI',
    guideWords: 'GESTELL — MEDIATION',
    questionCount: 250,
  },
  {
    id: 'philosophy-of-ai',
    code: '17',
    title: 'Philosophy of AI',
    subtitle: 'Turing Test, Chinese Room, Symbol Grounding & Agency',
    group: 'Science, Tech & AI',
    guideWords: 'SYNTAX — GROUNDING',
    questionCount: 250,
  },
  {
    id: 'ai-ethics',
    code: '18',
    title: 'AI Ethics & Alignment',
    subtitle: 'Value Alignment, Algorithmic Fairness, Opacity & Moral Status',
    group: 'Science, Tech & AI',
    guideWords: 'ALIGNMENT — ACCOUNTABILITY',
    questionCount: 250,
  },
  {
    id: 'political-philosophy',
    code: '19',
    title: 'Political Philosophy',
    subtitle: 'Social Contract, Justice as Fairness, Liberty & Legitimacy',
    group: 'Society, Applied & Emerging',
    guideWords: 'LEVIATHAN — CAPABILITIES',
    questionCount: 250,
  },
  {
    id: 'social-philosophy',
    code: '20',
    title: 'Social Philosophy',
    subtitle: 'Social Ontology, Epistemic Injustice, Recognition & Institutions',
    group: 'Society, Applied & Emerging',
    guideWords: 'WE-INTENTIONALITY — INJUSTICE',
    questionCount: 250,
  },
  {
    id: 'applied-philosophy',
    code: '21',
    title: 'Applied Philosophy',
    subtitle: 'Bioethics, Environmental Ethics, Jurisprudence & Moral Dilemmas',
    group: 'Society, Applied & Emerging',
    guideWords: 'AUTONOMY — DEEP ECOLOGY',
    questionCount: 250,
  },
  {
    id: 'recent-philosophy',
    code: '22',
    title: 'Recent Philosophy',
    subtitle: 'Quinean Naturalism, Kripkean Semantics, Parfit & Critical Theory',
    group: 'Society, Applied & Emerging',
    guideWords: 'TWO DOGMAS — NON-IDENTITY',
    questionCount: 250,
  },
  {
    id: 'emerging-philosophy',
    code: '23',
    title: 'Emerging Fields',
    subtitle: 'Experimental Philosophy, Philosophy of Information, Metametaphysics & X-Risk',
    group: 'Society, Applied & Emerging',
    guideWords: 'X-PHI — INFOSPHERE',
    questionCount: 250,
  },
];

const suiteModules: Record<string, () => Promise<{ default: PhilosophySuite }>> = {
  'metaphysics': () => import('./suites/metaphysics'),
  'ethics': () => import('./suites/ethics'),
  'epistemology': () => import('./suites/epistemology'),
  'logic': () => import('./suites/logic'),
  'aesthetics': () => import('./suites/aesthetics'),
  'axiology': () => import('./suites/axiology'),
  'indian-philosophy': () => import('./suites/indian-philosophy'),
  'western-philosophy': () => import('./suites/western-philosophy'),
  'philosophical-schools': () => import('./suites/philosophical-schools'),
  'philosophy-of-mind': () => import('./suites/philosophy-of-mind'),
  'consciousness-studies': () => import('./suites/consciousness-studies'),
  'phenomenology': () => import('./suites/phenomenology'),
  'cognitive-science': () => import('./suites/cognitive-science'),
  'neurophilosophy': () => import('./suites/neurophilosophy'),
  'philosophy-of-science': () => import('./suites/philosophy-of-science'),
  'philosophy-of-technology': () => import('./suites/philosophy-of-technology'),
  'philosophy-of-ai': () => import('./suites/philosophy-of-ai'),
  'ai-ethics': () => import('./suites/ai-ethics'),
  'political-philosophy': () => import('./suites/political-philosophy'),
  'social-philosophy': () => import('./suites/social-philosophy'),
  'applied-philosophy': () => import('./suites/applied-philosophy'),
  'recent-philosophy': () => import('./suites/recent-philosophy'),
  'emerging-philosophy': () => import('./suites/emerging-philosophy'),
};

const expansionModules = import.meta.glob<{ default: SuiteExpansion }>(
  './expansions/*/index.ts',
);

function mergeSuiteExpansion(
  base: PhilosophySuite,
  exp: SuiteExpansion,
): PhilosophySuite {
  const seenSources = new Set(base.primarySources);
  const mergedSources = [...base.primarySources];
  for (const s of exp.addedPrimarySources ?? []) {
    if (!seenSources.has(s)) {
      seenSources.add(s);
      mergedSources.push(s);
    }
  }

  return {
    ...base,
    primarySources: mergedSources,
    subfields: exp.subfields,
    etymologyLexicon: [...base.etymologyLexicon, ...exp.addedLexicon],
    coreConcepts: [...base.coreConcepts, ...exp.addedConcepts],
    conceptualChains: [...base.conceptualChains, ...exp.addedChains],
    argumentReconstructions: [
      ...base.argumentReconstructions,
      ...exp.addedArguments,
    ],
    additionalProtocols: exp.addedProtocols,
    wisdomOutline: [...base.wisdomOutline, ...exp.addedWisdom],
    teachingScripts: exp.teachingScripts,
    connectionsAndPatterns: {
      recurringPatterns: [
        ...base.connectionsAndPatterns.recurringPatterns,
        ...exp.addedPatterns,
      ],
      crossConnections: [
        ...base.connectionsAndPatterns.crossConnections,
        ...exp.addedCrossConnections,
      ],
    },
    keyDistractors: [...base.keyDistractors, ...exp.addedDistractors],
    questions: [...base.questions, ...exp.addedQuestions],
  };
}

const suiteCache = new Map<string, PhilosophySuite>();

export async function loadSuite(id: string): Promise<PhilosophySuite> {
  const cached = suiteCache.get(id);
  if (cached) return cached;
  const loader = suiteModules[id];
  if (!loader) {
    throw new Error(`Unknown suite ID: ${id}`);
  }
  const expansionLoader = expansionModules[`./expansions/${id}/index.ts`];
  const [mod, expMod] = await Promise.all([
    loader(),
    expansionLoader ? expansionLoader() : Promise.resolve(null),
  ]);
  const merged = expMod ? mergeSuiteExpansion(mod.default, expMod.default) : mod.default;
  suiteCache.set(id, merged);
  return merged;
}
