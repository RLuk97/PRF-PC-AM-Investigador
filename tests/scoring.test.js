import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { resultMessage, scoreSession } from "../src/domain/scoring.js";

const prfQuestion = (id, correta = 0) => ({
  id,
  trilha: "prf",
  materia: "Legislação de Trânsito",
  opcoes: ["Certo", "Errado"],
  correta,
});

const pcamQuestion = (id, correta = 1) => ({
  id,
  trilha: "pcam",
  materia: "Língua Portuguesa",
  opcoes: ["A", "B", "C", "D", "E"],
  correta,
});

describe("scoreSession — regra Cebraspe (PRF)", () => {
  it("nota é acertos menos erros; branco vale zero", () => {
    const questions = [prfQuestion("q1"), prfQuestion("q2"), prfQuestion("q3"), prfQuestion("q4")];
    const result = scoreSession(questions, { q1: 0, q2: 0, q3: 1 }); // q4 em branco

    assert.equal(result.correct, 2);
    assert.equal(result.wrong, 1);
    assert.equal(result.blank, 1);
    assert.equal(result.score, 1);
    assert.equal(result.prfOnly, true);
    assert.equal(result.percent, 50);
  });

  it("nota pode ficar negativa", () => {
    const result = scoreSession([prfQuestion("q1")], { q1: 1 });
    assert.equal(result.score, -1);
  });
});

describe("scoreSession — PC-AM e sessões mistas", () => {
  it("nota é o número de acertos", () => {
    const questions = [pcamQuestion("q1"), pcamQuestion("q2"), pcamQuestion("q3")];
    const result = scoreSession(questions, { q1: 1, q2: 0 });

    assert.equal(result.score, 1);
    assert.equal(result.prfOnly, false);
    assert.equal(result.percent, 33);
  });

  it("sessão mista não usa a regra acertos − erros", () => {
    const result = scoreSession([prfQuestion("q1"), pcamQuestion("q2")], { q1: 1, q2: 1 });
    assert.equal(result.prfOnly, false);
    assert.equal(result.score, 1);
  });

  it("agrupa o desempenho por matéria", () => {
    const questions = [pcamQuestion("q1"), pcamQuestion("q2")];
    const result = scoreSession(questions, { q1: 1, q2: 1 });
    assert.deepEqual(result.bySubject.get("Língua Portuguesa"), { total: 2, correct: 2 });
  });

  it("sessão vazia não quebra", () => {
    const result = scoreSession([], {});
    assert.equal(result.total, 0);
    assert.equal(result.percent, 0);
    assert.equal(result.score, 0);
  });
});

describe("resultMessage", () => {
  it("faixas de desempenho", () => {
    assert.match(resultMessage(90), /aprovado/);
    assert.match(resultMessage(60), /Bom caminho/);
    assert.match(resultMessage(40), /Base em construção/);
    assert.match(resultMessage(10), /Todo aprovado/);
  });
});
