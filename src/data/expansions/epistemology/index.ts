import type { SuiteExpansion } from '../types.ts';
import { subfields, addedPrimarySources, addedLexicon, addedConcepts } from './concepts.ts';
import { addedChains, addedArguments, addedProtocols, addedWisdom, teachingScripts } from './dialectics.ts';
import { addedPatterns, addedCrossConnections, addedDistractors } from './patterns.ts';
import { questions1 } from './questions-1.ts';
import { questions2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'epistemology',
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
