export type DifficultyTier = 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';

export type SuiteGroup =
  | 'Core Foundations'
  | 'Traditions & Schools'
  | 'Mind, Brain & Phenomenology'
  | 'Science, Tech & AI'
  | 'Society, Applied & Emerging';

export interface SubfieldOverview {
  id: string;
  name: string;
  summary: string;
  coreTension: string;
  whyOftenOverlooked: string;
}

export interface LexiconEntry {
  term: string;
  transliteration?: string;
  tradition: string;
  meaning: string;
  source: string;
  contrastTerm?: string;
  teachingCue?: string;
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
  subfield?: string;
  definition: string;
  intuitiveAnalogy?: string;
  mechanism: string;
  nuanceAndEdgeCases?: string;
  argueAndTeachPlaybook?: string;
  linkedConceptIds?: string[];
  linkedSuiteIds?: string[];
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
  subfield?: string;
  arcSummary: string;
  synthesisTakeaway?: string;
  linkedConceptIds?: string[];
  steps: ChainStep[];
}

export interface ArgumentReconstruction {
  id: string;
  title: string;
  subfield?: string;
  proponent: string;
  sourceWork: string;
  premises: string[];
  bridgeRule?: string;
  conclusion: string;
  steelmanVersion?: string;
  classicObjection: string;
  counterReply: string;
  seminarDebateMove?: string;
  teachingAnalogy?: string;
}

export interface OperationalProtocol {
  id?: string;
  title: string;
  subfield?: string;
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
  applyInDebateOrTeaching?: string;
}

export interface TeachingScript {
  id: string;
  topic: string;
  subfield: string;
  noviceExplanation: string;
  expertDefense: string;
  socraticSequence: [string, string, string];
  memorableAnalogy: string;
  commonAudienceTrap: string;
}

export interface RecurringPattern {
  name: string;
  subfield?: string;
  mechanics: string;
  canonicalExamples?: string[];
  recognitionCue?: string;
  teachingHook?: string;
  linkedConceptIds?: string[];
}

export interface CrossConnection {
  targetSuiteId: string;
  targetSuiteTitle: string;
  bridgeConcept: string;
  structuralParallel: string;
  keyContrast?: string;
  teachingBridge?: string;
}

export interface KeyDistractor {
  id: string;
  trapName: string;
  subfield?: string;
  severity?: 'Classic' | 'Subtle' | 'Lethal';
  confusedPair: string;
  whySmartLearnersFallForIt: string;
  exactDistinction: string;
  primarySourceDisproof?: string;
  quickDiagnosticTest?: string;
  argueToExposeIt?: string;
}

export interface DistractorDetail {
  trapName: string;
  whyTempting: string;
  refutation: string;
}

export interface ExamQuestion {
  id: string;
  number: number; // 1..250
  tier: DifficultyTier;
  subfield?: string;
  topic: string;
  sourceAnchor: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctExplanation: string;
  teachingTakeaway?: string;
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
  subfields?: SubfieldOverview[];
  etymologyLexicon: LexiconEntry[];
  progressionLadder: [ProgressionStage, ProgressionStage, ProgressionStage, ProgressionStage];
  coreConcepts: CoreConcept[];
  conceptualChains: ConceptualChain[];
  argumentReconstructions: ArgumentReconstruction[];
  operationalAnalysis: OperationalProtocol;
  additionalProtocols?: OperationalProtocol[];
  wisdomOutline: string[];
  teachingScripts?: TeachingScript[];
  connectionsAndPatterns: {
    recurringPatterns: RecurringPattern[];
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
