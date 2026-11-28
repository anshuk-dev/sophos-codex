import type { SuiteExpansion } from '../types.ts';
import {
  SUBFIELDS,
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

const expansion: SuiteExpansion = {
  suiteId: 'consciousness-studies',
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
  addedQuestions: [...questionsPart1, ...questionsPart2],
};

export default expansion;
