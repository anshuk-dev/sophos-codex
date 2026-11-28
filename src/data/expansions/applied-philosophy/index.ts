import type { SuiteExpansion } from '../types.ts';
import {
  addedConcepts,
  addedLexicon,
  addedPrimarySources,
  subfields,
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
import { questions1 } from './questions-1.ts';
import { questions2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'applied-philosophy',
  addedPrimarySources,
  subfields,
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
  addedQuestions: [...questions1, ...questions2],
};

export default expansion;
