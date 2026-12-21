import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ExamService } from "../src/application/exam-service.js";
import { ProgressService } from "../src/application/progress-service.js";
import { StudyTimer, formatClock } from "../src/application/study-timer.js";
import { ALL_QUESTIONS, STUDY_MODULES } from "../src/data/index.js";
import { shuffle } from "../src/domain/questions.js";
import { QuizSession, SESSION_MODES } from "../src/domain/session.js";
import { ProgressRepository } from "../src/infrastructure/progress-repository.js";

describe("QuizSession", () => {
  const questions = [
    { id: "q1", trilha: "prf", materia: "Trânsito", opcoes: ["Certo", "Errado"], correta: 0 },
    { id: "q2", trilha: "prf", materia: "Trânsito", opcoes: ["Certo", "Errado"], correta: 1 },
  ];

  it("navega, responde e identifica erros", () => {
    const session = new QuizSession({
      title: "Treino",
      questions,
      mode: SESSION_MODES.TRAINING,
      returnLabel: "Voltar",
    });
    session.select(0);
    session.reveal();
    assert.equal(session.showsAnswerKey, true);
    session.next();
    assert.equal(session.isLast, true);
    assert.equal(session.showsAnswerKey, false);
    session.select(0); // errou a q2
    assert.deepEqual(session.wrongQuestions().map((q) => q.id), ["q2"]);
    session.previous(true);
    assert.equal(session.index, 0);
    assert.equal(session.showsAnswerKey, true);
  });

  it("simulado nunca revela gabarito durante a sessão", () => {
    const session = new QuizSession({
      title: "Simulado",
      questions,
      mode: SESSION_MODES.EXAM,
      returnLabel: "Voltar",
    });
    session.select(0);
    session.reveal();
    assert.equal(session.showsAnswerKey, false);
  });
});

describe("ExamService", () => {
  function makeService() {
    const progressService = new ProgressService(new ProgressRepository(null));
    // random fixo => embaralhamento determinístico nos testes
    return { progressService, examService: new ExamService({ questions: ALL_QUESTIONS, progressService, random: () => 0.5 }) };
  }

  it("mini-quiz de módulo tem 5 questões do assunto", () => {
    const { examService } = makeService();
    const transito = STUDY_MODULES.find((m) => m.id === "transito");
    const session = examService.buildModuleQuiz(transito);
    assert.equal(session.total, 5);
    assert.ok(session.questions.every((q) => q.materia === "Legislação de Trânsito"));
  });

  it("simulado PRF registra respostas e histórico ao finalizar", () => {
    const { progressService, examService } = makeService();
    const session = examService.buildExamSession({
      track: "prf",
      subject: null,
      amount: 10,
      mode: SESSION_MODES.EXAM,
    });
    assert.equal(session.total, 10);
    for (const q of session.questions) session.answers[q.id] = q.correta;

    const result = examService.finishSession(session);
    assert.equal(result.score, 10);
    assert.equal(progressService.summary().answered, 10);
    assert.equal(progressService.progress.historico.length, 1);
    assert.equal(progressService.progress.historico[0].nota, 10);
  });

  it("shuffle não altera o array original", () => {
    const original = [1, 2, 3];
    shuffle(original, () => 0);
    assert.deepEqual(original, [1, 2, 3]);
  });
});

describe("StudyTimer", () => {
  it("conta até zerar e dispara onFinish uma única vez", () => {
    let tickFn = null;
    let finishes = 0;
    const timer = new StudyTimer({
      durationSeconds: 3,
      onFinish: () => { finishes += 1; },
      setIntervalFn: (fn) => { tickFn = fn; return 1; },
      clearIntervalFn: () => {},
    });
    timer.start();
    assert.equal(timer.isRunning, true);
    tickFn(); tickFn();
    assert.equal(timer.remainingSeconds, 1);
    assert.equal(finishes, 0);
    tickFn();
    assert.equal(timer.remainingSeconds, 0);
    assert.equal(finishes, 1);
    assert.equal(timer.isRunning, false);
  });

  it("pausar e retomar com toggle", () => {
    const timer = new StudyTimer({
      durationSeconds: 600,
      setIntervalFn: () => 1,
      clearIntervalFn: () => {},
    });
    assert.equal(timer.toggle(), true);
    assert.equal(timer.toggle(), false);
  });

  it("formatClock formata mm:ss", () => {
    assert.equal(formatClock(600), "10:00");
    assert.equal(formatClock(65), "01:05");
    assert.equal(formatClock(0), "00:00");
  });
});
