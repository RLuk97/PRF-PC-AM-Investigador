/**
 * Modelo e regras do progresso do aluno.
 *
 * O progresso é um objeto simples e serializável (JSON), salvo no
 * navegador pela camada de infraestrutura. Todas as funções aqui são
 * puras em relação a DOM/storage; mutações acontecem no objeto recebido.
 */

import { trackLabel } from "./questions.js";

export const MAX_HISTORY_ENTRIES = 50;

export function createEmptyProgress() {
  return {
    respostas: {},
    favoritas: [],
    blocos: {},
    historico: [],
    estudados: {},
    semanaAtual: 1,
  };
}

/** Aceita progresso salvo/importado e completa o que estiver faltando. */
export function normalizeProgress(raw) {
  const progress = createEmptyProgress();
  if (!raw || typeof raw !== "object") return progress;
  for (const key of Object.keys(progress)) {
    if (raw[key] !== undefined) progress[key] = raw[key];
  }
  return progress;
}

export function isValidProgressExport(raw) {
  return Boolean(raw && typeof raw === "object" && raw.respostas);
}

export function recordAnswer(progress, question, choice, now = Date.now()) {
  const previous = progress.respostas[question.id] ?? { vezes: 0 };
  progress.respostas[question.id] = {
    escolha: choice,
    correta: choice === question.correta,
    vezes: previous.vezes + 1,
    ts: now,
  };
}

export function toggleFavorite(progress, questionId) {
  const position = progress.favoritas.indexOf(questionId);
  if (position >= 0) progress.favoritas.splice(position, 1);
  else progress.favoritas.push(questionId);
  return position < 0;
}

export function isFavorite(progress, questionId) {
  return progress.favoritas.includes(questionId);
}

export function toggleBlock(progress, blockKey) {
  if (progress.blocos[blockKey]) delete progress.blocos[blockKey];
  else progress.blocos[blockKey] = true;
  return Boolean(progress.blocos[blockKey]);
}

export function markModuleStudied(progress, moduleId, now = Date.now()) {
  progress.estudados[moduleId] = now;
}

export function addHistoryEntry(progress, entry) {
  progress.historico.unshift(entry);
  progress.historico = progress.historico.slice(0, MAX_HISTORY_ENTRIES);
}

export function summarizeProgress(progress) {
  const answers = Object.values(progress.respostas);
  const correct = answers.filter((answer) => answer.correta).length;
  return {
    answered: answers.length,
    correct,
    percent: answers.length === 0 ? 0 : Math.round((correct / answers.length) * 100),
    blocksDone: Object.values(progress.blocos).filter(Boolean).length,
    errorsPending: answers.length - correct,
  };
}

/** Mapa "TRILHA · Matéria" → { total, correct }, em ordem alfabética. */
export function performanceBySubject(progress, questionsById) {
  const performance = new Map();
  for (const [questionId, answer] of Object.entries(progress.respostas)) {
    const question = questionsById.get(questionId);
    if (!question) continue;
    const key = `${trackLabel(question.trilha)} · ${question.materia}`;
    const subject = performance.get(key) ?? { total: 0, correct: 0 };
    subject.total += 1;
    if (answer.correta) subject.correct += 1;
    performance.set(key, subject);
  }
  return new Map([...performance.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR")));
}

function questionsFromIds(ids, questionsById) {
  return ids.map((id) => questionsById.get(id)).filter(Boolean);
}

export function wrongQuestions(progress, questionsById) {
  const ids = Object.entries(progress.respostas)
    .filter(([, answer]) => !answer.correta)
    .map(([id]) => id);
  return questionsFromIds(ids, questionsById);
}

export function favoriteQuestions(progress, questionsById) {
  return questionsFromIds(progress.favoritas, questionsById);
}
