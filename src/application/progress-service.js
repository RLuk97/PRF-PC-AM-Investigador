/**
 * Caso de uso: manter o progresso do aluno.
 *
 * Concentra o estado atual e garante que toda alteração seja persistida
 * pelo repositório. As regras em si vivem em `domain/progress.js`.
 */

import {
  addHistoryEntry,
  createEmptyProgress,
  isValidProgressExport,
  markModuleStudied,
  normalizeProgress,
  recordAnswer,
  summarizeProgress,
  toggleBlock,
  toggleFavorite,
} from "../domain/progress.js";
import { blockKey } from "../domain/schedule.js";

export class ProgressService {
  constructor(repository) {
    this.repository = repository;
    this.progress = repository.load();
  }

  get storageAvailable() {
    return this.repository.storageAvailable;
  }

  summary() {
    return summarizeProgress(this.progress);
  }

  recordAnswer(question, choice) {
    recordAnswer(this.progress, question, choice);
    this.persist();
  }

  hasRecordedAnswer(questionId) {
    return Boolean(this.progress.respostas[questionId]);
  }

  toggleFavorite(questionId) {
    const isNowFavorite = toggleFavorite(this.progress, questionId);
    this.persist();
    return isNowFavorite;
  }

  toggleScheduleBlock(dayIndex, blockIndex) {
    const key = blockKey(this.progress.semanaAtual, dayIndex, blockIndex);
    toggleBlock(this.progress, key);
    this.persist();
  }

  markModuleStudied(moduleId) {
    markModuleStudied(this.progress, moduleId);
    this.persist();
  }

  setCurrentWeek(week) {
    this.progress.semanaAtual = week;
    this.persist();
  }

  registerSessionResult(entry) {
    addHistoryEntry(this.progress, entry);
    this.persist();
  }

  reset() {
    this.progress = createEmptyProgress();
    this.persist();
  }

  exportAsJson() {
    return JSON.stringify(this.progress, null, 2);
  }

  /** @returns {boolean} se o arquivo era um progresso válido deste app */
  importFromJson(raw) {
    if (!isValidProgressExport(raw)) return false;
    this.progress = normalizeProgress(raw);
    this.persist();
    return true;
  }

  persist() {
    this.repository.save(this.progress);
  }
}
