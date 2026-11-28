import type { SuiteExpansion } from '../types.ts';
import {
  ADDED_CONCEPTS,
  ADDED_LEXICON,
  ADDED_PRIMARY_SOURCES,
  SUBFIELDS,
} from './concepts.ts';
import {
  ADDED_ARGUMENTS,
  ADDED_CHAINS,
  ADDED_PROTOCOLS,
  ADDED_WISDOM,
  TEACHING_SCRIPTS,
} from './dialectics.ts';
import {
  ADDED_CROSS_CONNECTIONS,
  ADDED_DISTRACTORS,
  ADDED_PATTERNS,
} from './patterns.ts';
import { QUESTIONS_PART_1 } from './questions-1.ts';
import { QUESTIONS_PART_2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'political-philosophy',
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
  addedQuestions: [...QUESTIONS_PART_1, ...QUESTIONS_PART_2],
};

export default expansion;
