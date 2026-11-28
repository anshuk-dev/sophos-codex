import type { SuiteExpansion } from '../types.ts';
import {
  subfields,
  addedPrimarySources,
  addedLexicon,
  addedConcepts,
} from './concepts.ts';
import {
  addedChains,
  addedArguments,
  addedProtocols,
  addedWisdom,
  teachingScripts,
} from './dialectics.ts';
import {
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
} from './patterns.ts';
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';

const logicExpansion: SuiteExpansion = {
  suiteId: 'logic',
  subfields,
  addedPrimarySources,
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
  addedQuestions: [...questionsPart1, ...questionsPart2],
};

export default logicExpansion;
