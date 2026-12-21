import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ALL_QUESTIONS,
  MODULES_BY_ID,
  PCAM_QUESTIONS,
  PRF_QUESTIONS,
  QUESTIONS_BY_ID,
  STUDY_MODULES,
  TWELVE_WEEK_CYCLE,
  WEEK_TEMPLATE,
} from "../src/data/index.js";
import { questionsForModule } from "../src/domain/questions.js";

describe("banco de questões", () => {
  it("tem exatamente 150 questões PC-AM e 150 itens PRF", () => {
    assert.equal(PCAM_QUESTIONS.length, 150);
    assert.equal(PRF_QUESTIONS.length, 150);
    assert.equal(ALL_QUESTIONS.length, 300);
  });

  it("PC-AM é múltipla escolha A–E; PRF é certo/errado", () => {
    assert.ok(PCAM_QUESTIONS.every((q) => q.trilha === "pcam" && q.opcoes.length === 5));
    assert.ok(
      PRF_QUESTIONS.every(
        (q) => q.trilha === "prf" && q.opcoes.length === 2 && q.opcoes[0] === "Certo",
      ),
    );
  });

  it("toda questão tem enunciado, gabarito válido e comentário", () => {
    for (const question of ALL_QUESTIONS) {
      assert.ok(question.enunciado.length > 0, question.id);
      assert.ok(question.comentario.length > 0, question.id);
      assert.ok(question.correta >= 0 && question.correta < question.opcoes.length, question.id);
      assert.ok(question.materia.length > 0, question.id);
    }
  });

  it("ids são únicos e indexáveis", () => {
    assert.equal(new Set(ALL_QUESTIONS.map((q) => q.id)).size, 300);
    assert.equal(QUESTIONS_BY_ID.size, 300);
  });
});

describe("módulos de estudo e cronograma", () => {
  it("tem 17 módulos com teoria e pegadinhas", () => {
    assert.equal(STUDY_MODULES.length, 17);
    assert.equal(MODULES_BY_ID.size, 17);
    for (const studyModule of STUDY_MODULES) {
      assert.ok(studyModule.topicos.length > 0, studyModule.id);
      assert.ok(studyModule.pegadinhas.length > 0, studyModule.id);
      assert.ok(studyModule.fontes.length > 0, studyModule.id);
    }
  });

  it("todo módulo tem questões suficientes para o mini-quiz de 5", () => {
    for (const studyModule of STUDY_MODULES) {
      const pool = questionsForModule(studyModule, ALL_QUESTIONS);
      assert.ok(pool.length >= 5, `${studyModule.id}: pool com ${pool.length}`);
    }
  });

  it("semana modelo soma 2h por dia e o ciclo tem 12 semanas", () => {
    assert.equal(WEEK_TEMPLATE.length, 7);
    for (const day of WEEK_TEMPLATE) {
      const minutes = day.blocos.reduce((sum, block) => sum + block.minutos, 0);
      assert.equal(minutes, 120, day.dia);
    }
    assert.equal(TWELVE_WEEK_CYCLE.length, 12);
  });

  it("blocos do cronograma apontam para módulos existentes", () => {
    for (const day of WEEK_TEMPLATE) {
      for (const block of day.blocos) {
        if (block.moduloId) assert.ok(MODULES_BY_ID.has(block.moduloId), block.moduloId);
      }
    }
  });
});
