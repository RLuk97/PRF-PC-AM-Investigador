/**
 * Seção de Estudo: lista de matérias com busca e a tela de teoria de um
 * módulo, com o timer de 10 minutos que dispara o mini-quiz ao zerar
 * (também iniciável manualmente).
 */

import { MODULE_QUIZ_SIZE } from "../../application/exam-service.js";
import { StudyTimer, formatClock } from "../../application/study-timer.js";
import { questionsForModule } from "../../domain/questions.js";
import { escapeHtml, onClickAll, scrollToTop, showToast } from "../dom.js";

export function renderStudyList(ctx, filter = "") {
  const { root, data, progressService } = ctx;
  const modules = data.studyModules.filter(
    (module) => !filter || module.titulo.toLowerCase().includes(filter.toLowerCase()),
  );

  const cards = modules.length
    ? modules
        .map((module) => {
          const studied = progressService.progress.estudados[module.id];
          return `<button type="button" class="modulo" data-modulo="${module.id}">
            <span class="num">${data.studyModules.indexOf(module) + 1}</span><span>
            <h3>${escapeHtml(module.titulo)}</h3><p>${escapeHtml(module.resumo)}</p>
            <span class="meta"><span class="chip">${escapeHtml(module.selo)}</span>
            <span class="chip">${module.topicos.length} tópicos</span>
            ${studied ? '<span class="chip verde">✓ já estudado</span>' : ""}
            </span></span></button>`;
        })
        .join("")
    : '<div class="card vazio"><span class="big">🔍</span>Nenhuma matéria com esse nome.</div>';

  root.innerHTML = `
    <h2 class="titulo">Seção de Estudo 📚</h2>
    <p class="sub">Teoria resumida das ${data.studyModules.length} matérias dos dois editais.
    Abra um assunto, estude com o timer de 10 minutos e feche com o mini-quiz de fixação.</p>
    <input class="busca" id="busca-modulo" type="search" placeholder="Buscar matéria…"
      value="${escapeHtml(filter)}" aria-label="Buscar matéria">
    <div class="grid duas" id="lista-modulos">${cards}</div>`;

  const search = root.querySelector("#busca-modulo");
  search.addEventListener("input", () => {
    const { value, selectionStart } = search;
    renderStudyList(ctx, value);
    const nextSearch = root.querySelector("#busca-modulo");
    nextSearch.focus();
    nextSearch.setSelectionRange(selectionStart, selectionStart);
  });
  onClickAll(root, "[data-modulo]", (button) => ctx.openModule(button.dataset.modulo));
}

export function renderStudyModule(ctx, studyModule) {
  const { root, data, progressService, examService } = ctx;
  progressService.markModuleStudied(studyModule.id);
  const poolSize = questionsForModule(studyModule, data.allQuestions).length;
  const quizSize = Math.min(MODULE_QUIZ_SIZE, poolSize);

  const topics = studyModule.topicos
    .map(
      (topic) => `<div class="topico"><h4>${escapeHtml(topic.titulo)}</h4><div>${escapeHtml(topic.texto)}</div></div>`,
    )
    .join("");
  const pitfalls = studyModule.pegadinhas
    .map((pitfall) => `<li>${escapeHtml(pitfall)}</li>`)
    .join("");

  root.innerHTML = `
    <button class="voltar" data-acao="ir-estudo">← Todas as matérias</button>
    <h2 class="titulo">${escapeHtml(studyModule.titulo)}</h2>
    <p class="sub"><span class="chip">${escapeHtml(studyModule.selo)}</span> &nbsp;${escapeHtml(studyModule.resumo)}</p>
    <div class="card timer-card"><div class="timer-flex">
      <div class="relogio" id="relogio">10:00</div>
      <div><strong>⏱️ Timer de estudo</strong>
      <p>Leia a teoria abaixo com calma. Quando o timer zerar, o mini-quiz de 5 questões deste assunto abre automaticamente. Terminou antes? Inicie o quiz manualmente.</p></div>
    </div><div class="barra"><i id="timer-barra" style="width:100%"></i></div>
    <div class="linha-botoes">
      <button class="btn amarelo" id="timer-btn">▶ Iniciar timer</button>
      <button class="btn fantasma" id="quiz-btn">✍️ Iniciar mini-quiz agora (${quizSize} questões)</button>
    </div></div>
    <div class="card"><h3>Teoria resumida</h3>${topics}
      <div class="pegadinhas"><h4>⚠️ Pegadinhas de banca</h4><ul>${pitfalls}</ul></div>
    </div>
    <div class="linha-botoes" style="margin-bottom:10px">
      <button class="btn amarelo" id="quiz-btn-2">✍️ Fazer o mini-quiz de fixação</button>
      <button class="btn fantasma" data-acao="ir-estudo">Voltar às matérias</button>
    </div>`;
  scrollToTop();

  const clock = root.querySelector("#relogio");
  const bar = root.querySelector("#timer-barra");
  const timerButton = root.querySelector("#timer-btn");

  const startQuiz = () => {
    timer.stop();
    ctx.startSession(examService.buildModuleQuiz(studyModule), () =>
      renderStudyModule(ctx, studyModule),
    );
  };

  const timer = new StudyTimer({
    onTick: () => paint(),
    onFinish: () => {
      showToast(`⏰ 10 minutos! Hora do mini-quiz de ${studyModule.titulo}`);
      startQuiz();
    },
  });
  ctx.onCleanup(() => timer.stop());

  function paint() {
    clock.textContent = formatClock(timer.remainingSeconds);
    bar.style.width = `${timer.progressPercent}%`;
  }

  timerButton.addEventListener("click", () => {
    timerButton.textContent = timer.toggle() ? "⏸ Pausar timer" : "▶ Continuar timer";
  });
  root.querySelector("#quiz-btn").addEventListener("click", startQuiz);
  root.querySelector("#quiz-btn-2").addEventListener("click", startQuiz);

  // O timer começa a contar ao abrir o assunto.
  timer.start();
  timerButton.textContent = "⏸ Pausar timer";
}
