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
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';

const philosophicalSchoolsExpansion: SuiteExpansion = {
  suiteId: 'philosophical-schools',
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

export default philosophicalSchoolsExpansion;
