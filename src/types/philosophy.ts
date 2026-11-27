export type DifficultyTier = 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';

export type SuiteGroup =
  | 'Core Foundations'
  | 'Traditions & Schools'
  | 'Mind, Brain & Phenomenology'
  | 'Science, Tech & AI'
  | 'Society, Applied & Emerging';

export interface LexiconEntry {
  term: string;
  transliteration?: string;
  tradition: string;
  meaning: string;
  source: string;
}

export interface ProgressionStage {
  tier: DifficultyTier;
  focus: string;
  competency: string;
  diagnosticCheck: string;
}

export interface CoreConcept {
  id: string;
  name: string;
  tier: DifficultyTier;
  definition: string;
  mechanism: string;
  primarySource: string;
  recallAnchor: string;
}

export interface ChainStep {
  stepNumber: number;
  label: string;
  thinkerOrText: string;
  claim: string;
  transitionWhy: string;
}

export interface ConceptualChain {
  id: string;
  title: string;
  arcSummary: string;
  steps: ChainStep[];
}

export interface ArgumentReconstruction {
  id: string;
  title: string;
  proponent: string;
  sourceWork: string;
  premises: string[];
  conclusion: string;
  classicObjection: string;
  counterReply: string;
}

export interface OperationalProtocol {
  title: string;
  purpose: string;
  steps: {
    phase: string;
    operation: string;
    edgeCaseFailure: string;
  }[];
  workedCase: {
    scenario: string;
    diagnosis: string;
  };
}

export interface CrossConnection {
  targetSuiteId: string;
  targetSuiteTitle: string;
  bridgeConcept: string;
  structuralParallel: string;
}

export interface KeyDistractor {
  id: string;
  trapName: string;
  confusedPair: string;
  whySmartLearnersFallForIt: string;
  exactDistinction: string;
}

export interface DistractorDetail {
  trapName: string;
  whyTempting: string;
  refutation: string;
}

export interface ExamQuestion {
  id: string;
  number: number; // 1..50
  tier: DifficultyTier;
  topic: string;
  sourceAnchor: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctExplanation: string;
  distractorAnalysis: Record<number, DistractorDetail>;
}

export interface PhilosophySuite {
  id: string;
  code: string; // e.g., "01" .. "23"
  title: string;
  subtitle: string;
  group: SuiteGroup;
  guideWords: string; // e.g., "OUSIA — GROUNDING"
  summary: string;
  primarySources: string[];
  etymologyLexicon: LexiconEntry[];
  progressionLadder: [ProgressionStage, ProgressionStage, ProgressionStage, ProgressionStage];
  coreConcepts: CoreConcept[];
  conceptualChains: ConceptualChain[];
  argumentReconstructions: ArgumentReconstruction[];
  operationalAnalysis: OperationalProtocol;
  wisdomOutline: string[];
  connectionsAndPatterns: {
    recurringPatterns: { name: string; mechanics: string }[];
    crossConnections: CrossConnection[];
  };
  keyDistractors: KeyDistractor[];
  questions: ExamQuestion[];
}

export interface SuiteMeta {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  group: SuiteGroup;
  guideWords: string;
  questionCount: number;
}
