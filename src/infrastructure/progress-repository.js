/**
 * Persistência do progresso no navegador (localStorage).
 *
 * Cada pessoa/aparelho tem o próprio progresso. Se o navegador bloquear
 * o armazenamento (ex.: modo privado restrito), cai para memória volátil
 * e expõe `storageAvailable = false` para a interface avisar o aluno.
 */

import { createEmptyProgress, normalizeProgress } from "../domain/progress.js";

export const PROGRESS_STORAGE_KEY = "prf-pcam-progresso-v1";

export class ProgressRepository {
  /**
   * @param {Storage | null} storage localStorage ou substituto em testes;
   *   `null` força o modo somente-memória.
   */
  constructor(storage = defaultStorage()) {
    this.storage = storage;
    this.memoryFallback = null;
    this.storageAvailable = storage !== null;
  }

  load() {
    try {
      const raw = this.storage?.getItem(PROGRESS_STORAGE_KEY);
      if (raw) return normalizeProgress(JSON.parse(raw));
    } catch {
      this.storageAvailable = false;
    }
    return this.memoryFallback ?? createEmptyProgress();
  }

  save(progress) {
    this.memoryFallback = progress;
    try {
      this.storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      this.storageAvailable = false;
    }
  }
}

function defaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
