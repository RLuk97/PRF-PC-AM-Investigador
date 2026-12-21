import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ProgressService } from "../src/application/progress-service.js";
import {
  createEmptyProgress,
  favoriteQuestions,
  isValidProgressExport,
  normalizeProgress,
  performanceBySubject,
  recordAnswer,
  summarizeProgress,
  toggleFavorite,
  wrongQuestions,
} from "../src/domain/progress.js";
import { blockKey, todayIndex, weekCompletion } from "../src/domain/schedule.js";
import { WEEK_TEMPLATE } from "../src/data/schedule.js";
import { ProgressRepository } from "../src/infrastructure/progress-repository.js";

const question = (id, correta = 0) => ({
  id,
  trilha: "prf",
  materia: "Legislação de Trânsito",
  opcoes: ["Certo", "Errado"],
  correta,
});

describe("progresso (domínio)", () => {
  it("registra resposta, conta tentativas e resume", () => {
    const progress = createEmptyProgress();
    recordAnswer(progress, question("q1"), 0, 1000);
    recordAnswer(progress, question("q1"), 1, 2000); // refez e errou
    recordAnswer(progress, question("q2"), 0, 3000);

    assert.equal(progress.respostas.q1.vezes, 2);
    assert.equal(progress.respostas.q1.correta, false);
    assert.deepEqual(summarizeProgress(progress), {
      answered: 2,
      correct: 1,
      percent: 50,
      blocksDone: 0,
      errorsPending: 1,
    });
  });

  it("favoritas ligam e desligam", () => {
    const progress = createEmptyProgress();
    assert.equal(toggleFavorite(progress, "q1"), true);
    assert.equal(toggleFavorite(progress, "q1"), false);
    assert.deepEqual(progress.favoritas, []);
  });

  it("erros e favoritas resolvem para questões do banco", () => {
    const progress = createEmptyProgress();
    const byId = new Map([["q1", question("q1")], ["q2", question("q2")]]);
    recordAnswer(progress, question("q1"), 1);
    recordAnswer(progress, question("q2"), 0);
    toggleFavorite(progress, "q2");

    assert.deepEqual(wrongQuestions(progress, byId).map((q) => q.id), ["q1"]);
    assert.deepEqual(favoriteQuestions(progress, byId).map((q) => q.id), ["q2"]);
    assert.deepEqual(
      performanceBySubject(progress, byId).get("PRF · Legislação de Trânsito"),
      { total: 2, correct: 1 },
    );
  });

  it("normalizeProgress completa campos faltantes e rejeita lixo", () => {
    assert.deepEqual(normalizeProgress(null), createEmptyProgress());
    assert.deepEqual(normalizeProgress("texto"), createEmptyProgress());
    const partial = normalizeProgress({ semanaAtual: 4 });
    assert.equal(partial.semanaAtual, 4);
    assert.deepEqual(partial.respostas, {});
    assert.equal(isValidProgressExport({ respostas: {} }), true);
    assert.equal(isValidProgressExport({}), false);
    assert.equal(isValidProgressExport(null), false);
  });
});

describe("cronograma (domínio)", () => {
  it("todayIndex: segunda=0, domingo=6", () => {
    assert.equal(todayIndex(new Date(2026, 11, 21)), 0); // segunda
    assert.equal(todayIndex(new Date(2026, 11, 27)), 6); // domingo
  });

  it("blockKey e weekCompletion contam só a semana atual", () => {
    const progress = createEmptyProgress();
    progress.blocos[blockKey(1, 0, 0)] = true;
    progress.blocos[blockKey(2, 0, 0)] = true; // outra semana: não conta
    const completion = weekCompletion(progress, WEEK_TEMPLATE);
    assert.equal(completion.done, 1);
    assert.equal(completion.total, 21);
  });
});

describe("ProgressRepository + ProgressService", () => {
  function fakeStorage() {
    const map = new Map();
    return {
      getItem: (key) => map.get(key) ?? null,
      setItem: (key, value) => map.set(key, value),
    };
  }

  it("persiste e recarrega o progresso", () => {
    const storage = fakeStorage();
    const service = new ProgressService(new ProgressRepository(storage));
    service.recordAnswer(question("q1"), 0);
    service.toggleScheduleBlock(0, 0);
    service.setCurrentWeek(3);

    const reloaded = new ProgressService(new ProgressRepository(storage));
    assert.equal(reloaded.summary().answered, 1);
    assert.equal(reloaded.summary().blocksDone, 1);
    assert.equal(reloaded.progress.semanaAtual, 3);
  });

  it("export/import em JSON faz round-trip e rejeita formato inválido", () => {
    const service = new ProgressService(new ProgressRepository(fakeStorage()));
    service.recordAnswer(question("q1"), 0);

    const other = new ProgressService(new ProgressRepository(fakeStorage()));
    assert.equal(other.importFromJson(JSON.parse(service.exportAsJson())), true);
    assert.equal(other.summary().answered, 1);
    assert.equal(other.importFromJson({ qualquer: "coisa" }), false);
  });

  it("sem storage, funciona em memória e sinaliza indisponibilidade", () => {
    const repository = new ProgressRepository(null);
    const service = new ProgressService(repository);
    service.recordAnswer(question("q1"), 0);
    assert.equal(service.storageAvailable, false);
    assert.equal(service.summary().answered, 1);
    assert.equal(repository.load().respostas.q1.correta, true);
  });
});
