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
  suiteId: 'emerging-philosophy',
  addedPrimarySources: [
    'Edouard Machery, Ron Mallon, Shaun Nichols & Stephen Stich, "Semantics, Cross-Cultural Style" (Cognition, 2004)',
    'Shaun Nichols & Joshua Knobe (2007); Eric Schwitzgebel & Fiery Cushman (2012, 2015); Herman Cappelen, Philosophy Without Intuitions (2012)',
    'Timothy Williamson, The Philosophy of Philosophy (2007) & Joshua Knobe, "Person as Scientist, Person as Moralist" (2010)',
    'Luciano Floridi & J.W. Sanders, "On the Morality of Artificial Agents" (2004); Floridi, The Ethics of Information (2013)',
    'Amie L. Thomasson, Ontology Made Easy (2015) & Jessica M. Wilson, "No Work for a Theory of Grounding" (2014)',
    'Kit Fine, "Essence and Modality" (1994) & Karen Bennett / Louis deRosset / Shamik Dasgupta on Meta-Grounding',
    'Nick Bostrom, "Are You Living in a Computer Simulation?" (2003) & "Existential Risk Prevention as Global Priority" (2013)',
    'David J. Chalmers, Reality+: Virtual Worlds and the Problems of Philosophy (2022) & Preston Greene (2020)',
    'Hilary Greaves & William MacAskill (2021); MacAskill, Bykvist & Ord, Moral Uncertainty (2020); Gustaf Arrhenius (2000)',
    'Hilary Greaves, "Cluelessness" (2016); Nick Bostrom, "Pascal’s Mugging" (2009)',
    'John Broome, Climate Matters (2012); Dale Jamieson, Reason in a Dark Time (2014); Henry Shue (1993)',
    'Walter Sinnott-Armstrong (2005); Avram Hiller (2011); Simon Caney (2010); Catriona McKinnon (2019)',
    'C. Thi Nguyen, Games: Agency as Art (2020); Herman Cappelen, Fixing Language (2018); Burgess & Plunkett (2013)',
    'Sally Haslanger, Resisting Reality (2012); Rosi Braidotti, The Posthuman (2013); Donna Haraway, Staying with the Trouble (2016)',
    'Jeff Sebo, Saving Animals, Saving Ourselves (2022); Martha Nussbaum, Justice for Animals (2022); James S.J. Schwartz (2020)',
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
