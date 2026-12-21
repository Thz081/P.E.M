import assert from 'node:assert/strict';
import { validateCurriculum } from './validate-curriculum.mjs';

const fixture = {
  groups: [{ subject: 'Teste', title: 'Ângulos' }],
  documents: [
    { source: 'a', subject: 'Teste', courseGroup: 'Ângulos', matchStatus: 'screenshot_title_or_explicit_alias' },
    { source: 'b', subject: 'Teste', courseGroup: null, matchStatus: 'requires_review' },
  ],
  summary: { courseGroups: 1, documents: 2, matchedDocuments: 1, unmatchedDocuments: 1 },
};
const totals = validateCurriculum(fixture);
assert.deepEqual(totals, fixture.summary);
for (const [change, reason] of [
  [m => m.groups.push({ subject: 'Teste', title: 'angulos' }), /Grupo duplicado/],
  [m => m.documents[1].source = 'a', /Documento duplicado/],
  [m => m.documents[0].subject = 'Outra', /Grupo inexistente/],
  [m => m.documents[0].source = ' ', /Identificador ausente/],
  [m => m.documents[1].courseGroup = 'Ângulos', /Estado inconsistente/],
  [m => m.summary.matchedDocuments++, /Cobertura inconsistente/],
]) {
  const sample = structuredClone(fixture);
  change(sample);
  assert.throws(() => validateCurriculum(sample), reason);
}
console.log(JSON.stringify(totals));
