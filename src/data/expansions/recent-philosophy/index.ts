import type { SuiteExpansion } from '../types.ts';
import { addedConcepts, addedLexicon, subfields } from './concepts.ts';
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

const expansion: SuiteExpansion = {
  suiteId: 'recent-philosophy',
  addedPrimarySources: [
    'John Rawls, A Theory of Justice (1971) & Political Liberalism (1993)',
    'Robert Nozick, Anarchy, State, and Utopia (1974)',
    'Amartya Sen, Development as Freedom (1999) & The Idea of Justice (2009)',
    'T.M. Scanlon, What We Owe to Each Other (1998)',
    'Donald Davidson, "Mental Events" (1970), Inquiries into Truth and Interpretation (1984) & Subjective, Intersubjective, Objective (2001)',
    'Hilary Putnam, "The Meaning of \'Meaning\'" (1975) & Reason, Truth and History (1981)',
    'Tyler Burge, "Individualism and the Mental" (1979)',
    'J.L. Austin, How to Do Things with Words (1962) & H.P. Grice, "Logic and Conversation" (1975)',
    'P.F. Strawson, "On Referring" (1950), Individuals (1959) & "Freedom and Resentment" (1962)',
    'G.E.M. Anscombe, Intention (1957) & Bernard Williams, Moral Luck (1981)',
    'Thomas Nagel, The View from Nowhere (1986) & Derek Parfit, On What Matters (2011)',
    'John McDowell, Mind and World (1994) & Robert B. Brandom, Making It Explicit (1994)',
    'Richard Rorty, Philosophy and the Mirror of Nature (1979) & Timothy Williamson, Knowledge and Its Limits (2000)',
    'Jacques Derrida, Of Grammatology (1967) & Limited Inc (1988)',
    'David K. Lewis, On the Plurality of Worlds (1986) & Jaegwon Kim, Mind in a Physical World (1998)',
    'Miranda Fricker, Epistemic Injustice (2007) & Sally Haslanger, Resisting Reality (2012)',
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
  addedQuestions: [...addedQuestionsPart1, ...addedQuestionsPart2],
};

export default expansion;
