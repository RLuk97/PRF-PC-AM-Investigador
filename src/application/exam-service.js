/**
 * Casos de uso das sessões de questões: montar treinos, simulados,
 * mini-quizzes de módulo e revisões; e fechar uma sessão registrando
 * respostas (no simulado) e o histórico.
 */

import { filterQuestions, questionsForModule, shuffle, trackLabel } from "../domain/questions.js";
import { scoreSession } from "../domain/scoring.js";
import { QuizSession, SESSION_MODES } from "../domain/session.js";

export const MODULE_QUIZ_SIZE = 5;

export class ExamService {
  constructor({ questions, progressService, random = Math.random }) {
    this.questions = questions;
    this.progressService = progressService;
    this.random = random;
  }

  /** Treino ou simulado da Seção de Provas. `amount` null = todas. */
  buildExamSession({ track, subject, amount, mode }) {
    const pool = shuffle(filterQuestions(this.questions, { track, subject }), this.random);
    const selected = amount === null ? pool : pool.slice(0, amount);
    const modeLabel = mode === SESSION_MODES.EXAM ? "Simulado" : "Treino";
    return new QuizSession({
      title: `${modeLabel} ${trackLabel(track)}${subject ? ` · ${subject}` : ""}`,
      questions: selected,
      mode,
      returnLabel: "Voltar às provas",
    });
  }

  /** Mini-quiz de fixação com questões do assunto estudado. */
  buildModuleQuiz(studyModule) {
    const pool = shuffle(questionsForModule(studyModule, this.questions), this.random);
    return new QuizSession({
      title: `Mini-quiz · ${studyModule.titulo}`,
      questions: pool.slice(0, MODULE_QUIZ_SIZE),
      mode: SESSION_MODES.TRAINING,
      returnLabel: "Voltar à teoria",
    });
  }

  buildReviewSession(title, questions, returnLabel) {
    return new QuizSession({
      title,
      questions: shuffle(questions, this.random),
      mode: SESSION_MODES.TRAINING,
      returnLabel,
    });
  }

  /**
   * Fecha a sessão: no simulado, registra as respostas no progresso
   * (no treino elas já foram registradas ao revelar cada gabarito) e
   * grava a entrada no histórico. Retorna o resultado pontuado.
   */
  finishSession(session) {
    if (session.mode === SESSION_MODES.EXAM) {
      for (const question of session.questions) {
        const choice = session.choiceFor(question.id);
        if (choice !== undefined) this.progressService.recordAnswer(question, choice);
      }
    }

    const result = scoreSession(session.questions, session.answers);
    this.progressService.registerSessionResult({
      data: new Date().toISOString(),
      titulo: session.title,
      total: result.total,
      acertos: result.correct,
      erros: result.wrong,
      emBranco: result.blank,
      nota: result.score,
      prf: result.prfOnly,
    });
    return result;
  }
}
