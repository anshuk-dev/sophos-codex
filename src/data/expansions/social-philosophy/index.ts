import type { SuiteExpansion } from '../types.ts';
import {
  SOCIAL_ADDED_CONCEPTS,
  SOCIAL_ADDED_LEXICON,
  SOCIAL_ADDED_PRIMARY_SOURCES,
  SOCIAL_SUBFIELDS,
} from './concepts.ts';
import {
  SOCIAL_ADDED_ARGUMENTS,
  SOCIAL_ADDED_CHAINS,
  SOCIAL_ADDED_PROTOCOLS,
  SOCIAL_ADDED_WISDOM,
  SOCIAL_TEACHING_SCRIPTS,
} from './dialectics.ts';
import {
  SOCIAL_ADDED_CROSS_CONNECTIONS,
  SOCIAL_ADDED_DISTRACTORS,
  SOCIAL_ADDED_PATTERNS,
} from './patterns.ts';
import { SOCIAL_QUESTIONS_PART_1 } from './questions-1.ts';
import { SOCIAL_QUESTIONS_PART_2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'social-philosophy',
  addedPrimarySources: SOCIAL_ADDED_PRIMARY_SOURCES,
  subfields: SOCIAL_SUBFIELDS,
  addedLexicon: SOCIAL_ADDED_LEXICON,
  addedConcepts: SOCIAL_ADDED_CONCEPTS,
  addedChains: SOCIAL_ADDED_CHAINS,
  addedArguments: SOCIAL_ADDED_ARGUMENTS,
  addedProtocols: SOCIAL_ADDED_PROTOCOLS,
  addedWisdom: SOCIAL_ADDED_WISDOM,
  teachingScripts: SOCIAL_TEACHING_SCRIPTS,
  addedPatterns: SOCIAL_ADDED_PATTERNS,
  addedCrossConnections: SOCIAL_ADDED_CROSS_CONNECTIONS,
  addedDistractors: SOCIAL_ADDED_DISTRACTORS,
  addedQuestions: [...SOCIAL_QUESTIONS_PART_1, ...SOCIAL_QUESTIONS_PART_2],
};

export default expansion;
