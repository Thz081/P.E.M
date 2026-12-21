export const normal = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function identifier(value) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Identificador ausente');
  return value.trim();
}

function groupKey(subject, title) {
  return JSON.stringify([identifier(subject), identifier(normal(identifier(title)))]);
}

export function validateCurriculum({ groups, documents, summary }) {
  const keys = new Set();
  for (const group of groups) {
    const key = groupKey(group.subject, group.title);
    if (keys.has(key)) throw Error('Grupo duplicado');
    keys.add(key);
  }
  const sources = new Set();
  let matchedDocuments = 0;
  for (const doc of documents) {
    const source = identifier(doc.source);
    identifier(doc.subject);
    if (sources.has(source)) throw Error('Documento duplicado');
    sources.add(source);
    if (doc.courseGroup === null && doc.matchStatus === 'requires_review') continue;
    if (doc.matchStatus !== 'screenshot_title_or_explicit_alias') throw Error('Estado inconsistente');
    if (!keys.has(groupKey(doc.subject, doc.courseGroup))) throw Error('Grupo inexistente');
    matchedDocuments++;
  }
  const totals = {
    courseGroups: keys.size, documents: sources.size, matchedDocuments,
    unmatchedDocuments: sources.size - matchedDocuments,
  };
  for (const [field, value] of Object.entries(totals)) {
    if (summary?.[field] !== value) throw Error('Cobertura inconsistente');
  }
  return totals;
}
