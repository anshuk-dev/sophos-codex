import type { SuiteExpansion } from '../types.ts';
import {
  SUBFIELDS,
  ADDED_PRIMARY_SOURCES,
  ADDED_LEXICON,
  ADDED_CONCEPTS,
} from './concepts.ts';
import {
  ADDED_CHAINS,
  ADDED_ARGUMENTS,
  ADDED_PROTOCOLS,
} from './dialectics.ts';
import {
  ADDED_WISDOM,
  TEACHING_SCRIPTS,
  ADDED_PATTERNS,
  ADDED_CROSS_CONNECTIONS,
  ADDED_DISTRACTORS,
} from './patterns.ts';
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'western-philosophy',
  addedPrimarySources: ADDED_PRIMARY_SOURCES,
  subfields: SUBFIELDS,
  addedLexicon: ADDED_LEXICON,
  addedConcepts: ADDED_CONCEPTS,
  addedChains: ADDED_CHAINS,
  addedArguments: ADDED_ARGUMENTS,
  addedProtocols: ADDED_PROTOCOLS,
  addedWisdom: ADDED_WISDOM,
  teachingScripts: TEACHING_SCRIPTS,
  addedPatterns: ADDED_PATTERNS,
  addedCrossConnections: ADDED_CROSS_CONNECTIONS,
  addedDistractors: ADDED_DISTRACTORS,
  addedQuestions: [...questionsPart1, ...questionsPart2],
};

export default expansion;
