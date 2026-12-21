/**
 * Regras puras sobre o banco de questões: seleção, embaralhamento e
 * agrupamento por matéria. Sem DOM, sem storage.
 */

export const TRACK_LABELS = { pcam: "PC-AM", prf: "PRF" };

export function trackLabel(track) {
  return TRACK_LABELS[track] ?? track;
}

/** Fisher–Yates; `random` é injetável para testes determinísticos. */
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Questões que alimentam o mini-quiz de um módulo de estudo. */
export function questionsForModule(studyModule, questions) {
  const sources = new Set(
    studyModule.fontes.map((source) => `${source.trilha}::${source.materia}`),
  );
  return questions.filter((question) => sources.has(`${question.trilha}::${question.materia}`));
}

export function filterQuestions(questions, { track, subject } = {}) {
  return questions.filter(
    (question) =>
      (!track || question.trilha === track) && (!subject || question.materia === subject),
  );
}

/** Mapa matéria → quantidade, apenas da trilha pedida, em ordem alfabética. */
export function subjectCounts(questions, track) {
  const counts = new Map();
  for (const question of filterQuestions(questions, { track })) {
    counts.set(question.materia, (counts.get(question.materia) ?? 0) + 1);
  }
  return new Map([...counts.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR")));
}
