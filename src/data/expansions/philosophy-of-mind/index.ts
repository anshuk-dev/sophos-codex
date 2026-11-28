import type { SuiteExpansion } from '../types.ts';
import {
  SUBFIELDS,
  addedConcepts,
  addedLexicon,
  addedPrimarySources,
} from './concepts.ts';
import {
  addedArguments,
  addedChains,
  addedProtocols,
  addedWisdom,
  teachingScripts,
} from './dialectics.ts';
import {
  addedCrossConnections,
  addedDistractors,
  addedPatterns,
} from './patterns.ts';
import { addedQuestionsPart1 } from './questions-1.ts';
import { addedQuestionsPart2 } from './questions-2.ts';

const philosophyOfMindExpansion: SuiteExpansion = {
  suiteId: 'philosophy-of-mind',
  addedPrimarySources,
  subfields: SUBFIELDS,
  addedLexicon,
  addedConcepts,
  addedChains,
  addedArguments,
  addedProtocols,
  addedWisdom,
  teachingScripts,
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
  addedQuestions: [...addedQuestionsPart1, ...addedQuestionsPart2],
};

export default philosophyOfMindExpansion;
