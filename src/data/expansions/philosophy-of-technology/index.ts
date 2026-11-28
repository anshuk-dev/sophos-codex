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
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';

const philosophyOfTechnologyExpansion: SuiteExpansion = {
  suiteId: 'philosophy-of-technology',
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
  addedQuestions: [...questionsPart1, ...questionsPart2],
};

export default philosophyOfTechnologyExpansion;
