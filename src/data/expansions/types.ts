import type {
  ArgumentReconstruction,
  ConceptualChain,
  CoreConcept,
  CrossConnection,
  ExamQuestion,
  KeyDistractor,
  LexiconEntry,
  OperationalProtocol,
  RecurringPattern,
  SubfieldOverview,
  TeachingScript,
} from '../../types/philosophy';

export interface SuiteExpansion {
  suiteId: string;
  addedPrimarySources?: string[];
  subfields: SubfieldOverview[];
  addedLexicon: LexiconEntry[];
  addedConcepts: CoreConcept[];
  addedChains: ConceptualChain[];
  addedArguments: ArgumentReconstruction[];
  addedProtocols: OperationalProtocol[];
  addedWisdom: string[];
  teachingScripts: TeachingScript[];
  addedPatterns: RecurringPattern[];
  addedCrossConnections: CrossConnection[];
  addedDistractors: KeyDistractor[];
  addedQuestions: ExamQuestion[];
}
