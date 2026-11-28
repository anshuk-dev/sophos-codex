import type { SuiteExpansion } from '../types.ts';
import { subfields, addedLexicon, addedConcepts } from './concepts.ts';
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
import { questionsSet1 } from './questions-1.ts';
import { questionsSet2 } from './questions-2.ts';

const expansion: SuiteExpansion = {
  suiteId: 'metaphysics',
  addedPrimarySources: [
    'Peter van Inwagen, Material Beings (1990) & An Essay on Free Will (1983)',
    'Theodore Sider, Four-Dimensionalism (2001) & Writing the Book of the World (2011)',
    'Eli Hirsch, Quantifier Variance and Realism (2011); Amie Thomasson, Ontology Made Easy (2015)',
    'Rudolf Carnap, "Empiricism, Semantics, and Ontology" (1950)',
    'J. M. E. McTaggart, "The Unreality of Time" (1908); Arthur Prior, Past, Present and Future (1967)',
    'Timothy Williamson, Vagueness (1994) & Modal Logic as Metaphysics (2013)',
    'Gareth Evans, "Can There Be Vague Objects?" (1978); Kit Fine, "Vagueness, Truth and Logic" (1975)',
    'John Searle, The Construction of Social Reality (1995); Brian Epstein, The Ant Trap (2015)',
    'D. M. Armstrong, Universals and Scientific Realism (1978) & Truth and Truthmakers (2004)',
    'Alexander Bird, Nature\'s Metaphysics (2007); James Ladyman & Steven French, Ontic Structural Realism',
    'Karen Bennett, Making Things Up (2017); Hartry Field, Science Without Numbers (1980)',
    'Dharmakirti, Pramanavarttika & Hetubindu; Vasubandhu, Abhidharmakosa; Shankara, Brahma Sutra Bhashya',
  ],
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
  addedQuestions: [...questionsSet1, ...questionsSet2],
};

export default expansion;
