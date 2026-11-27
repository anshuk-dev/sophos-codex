import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_IDS = [
  'metaphysics',
  'ethics',
  'epistemology',
  'logic',
  'aesthetics',
  'axiology',
  'indian-philosophy',
  'western-philosophy',
  'philosophical-schools',
  'philosophy-of-mind',
  'consciousness-studies',
  'phenomenology',
  'cognitive-science',
  'neurophilosophy',
  'philosophy-of-science',
  'philosophy-of-technology',
  'philosophy-of-ai',
  'ai-ethics',
  'political-philosophy',
  'social-philosophy',
  'applied-philosophy',
  'recent-philosophy',
  'emerging-philosophy',
];

const suitesDir = path.resolve(process.cwd(), 'src/data/suites');
let failures = 0;
let totalQuestions = 0;

for (const id of EXPECTED_IDS) {
  const filePath = path.join(suitesDir, `${id}.ts`);
  if (!fs.existsSync(filePath)) {
    console.error(`MISSING SUITE FILE: ${filePath}`);
    failures++;
    continue;
  }

  const mod = await import(filePath);
  const suite = mod.default;
  if (!suite || suite.id !== id) {
    console.error(`INVALID EXPORT OR ID MISMATCH in ${id}.ts`);
    failures++;
    continue;
  }

  const requiredSections = [
    'etymologyLexicon',
    'progressionLadder',
    'coreConcepts',
    'conceptualChains',
    'argumentReconstructions',
    'operationalAnalysis',
    'wisdomOutline',
    'connectionsAndPatterns',
    'keyDistractors',
    'questions',
  ];
  for (const sec of requiredSections) {
    if (!suite[sec]) {
      console.error(`MISSING SECTION "${sec}" in ${id}.ts`);
      failures++;
    }
  }

  if (!Array.isArray(suite.questions) || suite.questions.length !== 50) {
    console.error(
      `QUESTION COUNT ERROR in ${id}.ts: expected 50, got ${suite.questions?.length ?? 0}`
    );
    failures++;
  } else {
    const stems = new Set();
    for (let i = 0; i < suite.questions.length; i++) {
      const q = suite.questions[i];
      if (!q.stem || stems.has(q.stem.trim())) {
        console.error(`DUPLICATE OR EMPTY STEM in ${id}.ts Q#${i + 1}`);
        failures++;
      }
      stems.add(q.stem?.trim());
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        console.error(`OPTIONS != 4 in ${id}.ts Q#${i + 1}`);
        failures++;
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        console.error(`INVALID correctIndex in ${id}.ts Q#${i + 1}`);
        failures++;
      }
      if (!q.correctExplanation || !q.sourceAnchor) {
        console.error(`MISSING explanation or sourceAnchor in ${id}.ts Q#${i + 1}`);
        failures++;
      }
      const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== q.correctIndex);
      for (const wi of wrongIndices) {
        const d = q.distractorAnalysis?.[wi];
        if (!d || !d.trapName || !d.whyTempting || !d.refutation) {
          console.error(`MISSING distractorAnalysis[${wi}] in ${id}.ts Q#${i + 1}`);
          failures++;
        }
      }
    }
    totalQuestions += suite.questions.length;
  }
}

console.log(`Validated ${EXPECTED_IDS.length} suites, ${totalQuestions} total questions, ${failures} failures.`);
if (failures > 0) process.exit(1);
