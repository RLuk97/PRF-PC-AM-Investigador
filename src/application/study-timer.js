/**
 * Caso de uso: timer de estudo de 10 minutos.
 *
 * Ao zerar, chama `onFinish` (a apresentação abre o mini-quiz do
 * assunto). O agendador é injetável para testes sem espera real.
 */

export const STUDY_TIMER_SECONDS = 10 * 60;

export class StudyTimer {
  constructor({
    durationSeconds = STUDY_TIMER_SECONDS,
    onTick = () => {},
    onFinish = () => {},
    setIntervalFn = (fn, ms) => setInterval(fn, ms),
    clearIntervalFn = (id) => clearInterval(id),
  } = {}) {
    this.durationSeconds = durationSeconds;
    this.remainingSeconds = durationSeconds;
    this.onTick = onTick;
    this.onFinish = onFinish;
    this.setIntervalFn = setIntervalFn;
    this.clearIntervalFn = clearIntervalFn;
    this.intervalId = null;
  }

  get isRunning() {
    return this.intervalId !== null;
  }

  get progressPercent() {
    return (this.remainingSeconds / this.durationSeconds) * 100;
  }

  start() {
    if (this.isRunning) return;
    this.intervalId = this.setIntervalFn(() => this.tick(), 1000);
  }

  pause() {
    if (!this.isRunning) return;
    this.clearIntervalFn(this.intervalId);
    this.intervalId = null;
  }

  toggle() {
    if (this.isRunning) this.pause();
    else this.start();
    return this.isRunning;
  }

  stop() {
    this.pause();
  }

  tick() {
    this.remainingSeconds -= 1;
    this.onTick(this.remainingSeconds);
    if (this.remainingSeconds <= 0) {
      this.stop();
      this.onFinish();
    }
  }
}

export function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
