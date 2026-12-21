/**
 * Estado de uma sessão de questões (treino, simulado ou mini-quiz).
 *
 * No modo "treino" o gabarito é revelado questão a questão; no
 * "simulado", só no resultado final. Módulo puro: a navegação e a
 * persistência ficam nas camadas de aplicação/apresentação.
 */

export const SESSION_MODES = { TRAINING: "treino", EXAM: "simulado" };

export class QuizSession {
  constructor({ title, questions, mode, returnLabel }) {
    this.title = title;
    this.questions = questions;
    this.mode = mode;
    this.returnLabel = returnLabel;
    this.index = 0;
    this.answers = {};
    this.revealed = false;
    this.startedAt = Date.now();
  }

  get total() {
    return this.questions.length;
  }

  get current() {
    return this.questions[this.index];
  }

  get answeredCount() {
    return Object.keys(this.answers).length;
  }

  get isFirst() {
    return this.index === 0;
  }

  get isLast() {
    return this.index === this.total - 1;
  }

  get showsAnswerKey() {
    return this.mode === SESSION_MODES.TRAINING && this.revealed;
  }

  choiceFor(questionId) {
    return this.answers[questionId];
  }

  select(choice) {
    this.answers[this.current.id] = choice;
  }

  reveal() {
    this.revealed = true;
  }

  next() {
    if (!this.isLast) {
      this.index += 1;
      this.revealed = false;
    }
  }

  /**
   * Volta uma questão. `wasRecorded` indica se a questão anterior já
   * teve a resposta registrada (treino), para reexibir o gabarito.
   */
  previous(wasRecorded) {
    if (!this.isFirst) {
      this.index -= 1;
      this.revealed =
        this.mode === SESSION_MODES.TRAINING &&
        this.choiceFor(this.current.id) !== undefined &&
        Boolean(wasRecorded);
    }
  }

  wrongQuestions() {
    return this.questions.filter((question) => {
      const choice = this.choiceFor(question.id);
      return choice !== undefined && choice !== question.correta;
    });
  }
}
