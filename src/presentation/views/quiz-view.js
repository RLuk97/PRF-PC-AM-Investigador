/**
 * Tela de uma sessão de questões (treino, simulado ou mini-quiz) e a
 * tela de resultado com gabarito comentado completo.
 */

import { isFavorite } from "../../domain/progress.js";
import { trackLabel } from "../../domain/questions.js";
import { resultMessage } from "../../domain/scoring.js";
import { SESSION_MODES } from "../../domain/session.js";
import { progressBar, subjectPerformanceRows } from "../components.js";
import { escapeHtml, onClickAll, scrollToTop } from "../dom.js";

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

function optionLetter(question, index) {
  if (question.opcoes.length === 2) return index === 0 ? "C" : "E";
  return OPTION_LETTERS[index];
}

function answerKeyLabel(question) {
  if (question.opcoes.length === 2) return question.opcoes[question.correta];
  return `${OPTION_LETTERS[question.correta]}) ${question.opcoes[question.correta]}`;
}

export function renderQuiz(ctx, session, onReturn) {
  const { root, progressService, examService } = ctx;
  const question = session.current;
  const chosen = session.choiceFor(question.id);
  const showKey = session.showsAnswerKey;
  const favorite = isFavorite(progressService.progress, question.id);

  const options = question.opcoes
    .map((option, index) => {
      let className = "opcao";
      if (showKey && index === question.correta) className += " certa";
      else if (showKey && index === chosen) className += " errada";
      else if (index === chosen) className += " sel";
      return `<button type="button" class="${className}" data-opcao="${index}"${showKey ? " disabled" : ""}>
        <span class="letra">${optionLetter(question, index)}</span><span>${escapeHtml(option)}</span></button>`;
    })
    .join("");

  let feedback = "";
  if (showKey) {
    const isCorrect = chosen === question.correta;
    feedback = `<div class="comentario ${isCorrect ? "ok" : "err"}">
      <b class="tit">${isCorrect ? "✅ Você acertou!" : "❌ Não foi dessa vez."} Gabarito: ${escapeHtml(answerKeyLabel(question))}</b>
      ${escapeHtml(question.comentario)}</div>`;
  }

  const buttons = [];
  if (session.mode === SESSION_MODES.TRAINING && !session.revealed) {
    buttons.push(
      `<button class="btn amarelo" id="responder"${chosen === undefined ? " disabled" : ""}>Responder</button>`,
    );
  }
  if (!session.isFirst) buttons.push('<button class="btn fantasma" id="anterior">← Anterior</button>');
  if (session.mode === SESSION_MODES.EXAM || session.revealed) {
    buttons.push(
      session.isLast
        ? '<button class="btn amarelo" id="finalizar">🏁 Ver resultado</button>'
        : '<button class="btn amarelo" id="proxima">Próxima →</button>',
    );
  }
  if (session.mode === SESSION_MODES.EXAM && !session.isLast) {
    buttons.push('<button class="btn fantasma" id="finalizar-agora">Finalizar agora</button>');
  }

  root.innerHTML = `
    <button class="voltar" id="sair-sessao">← ${escapeHtml(session.returnLabel)}</button>
    <h2 class="titulo">${escapeHtml(session.title)}</h2>
    <p class="progresso-txt">Questão ${session.index + 1} de ${session.total} · ${session.answeredCount} respondida(s)</p>
    <div style="margin:8px 0 16px">${progressBar(Math.round(((session.index + 1) / session.total) * 100))}</div>
    <div class="card"><div class="qmeta">
      <span class="chip">${trackLabel(question.trilha)}</span>
      <span class="chip">${escapeHtml(question.materia)}</span>
      <button type="button" class="fav${favorite ? " on" : ""}" id="fav-btn"
        aria-label="Favoritar questão" aria-pressed="${favorite}">${favorite ? "★" : "☆"}</button></div>
    <p class="enunciado">${escapeHtml(question.enunciado)}</p>
    ${options}
    ${feedback}
    <div class="linha-botoes">${buttons.join("")}</div></div>`;

  const rerender = () => renderQuiz(ctx, session, onReturn);

  root.querySelector("#sair-sessao").addEventListener("click", onReturn);
  root.querySelector("#fav-btn").addEventListener("click", () => {
    progressService.toggleFavorite(question.id);
    rerender();
  });
  onClickAll(root, "[data-opcao]", (button) => {
    session.select(Number(button.dataset.opcao));
    rerender();
  });

  root.querySelector("#responder")?.addEventListener("click", () => {
    progressService.recordAnswer(question, session.choiceFor(question.id));
    session.reveal();
    ctx.refreshChrome();
    rerender();
  });
  root.querySelector("#anterior")?.addEventListener("click", () => {
    session.previous(progressService.hasRecordedAnswer(session.questions[session.index - 1].id));
    rerender();
    scrollToTop();
  });
  root.querySelector("#proxima")?.addEventListener("click", () => {
    session.next();
    rerender();
    scrollToTop();
  });
  const finish = () => renderResult(ctx, session, examService.finishSession(session), onReturn);
  root.querySelector("#finalizar")?.addEventListener("click", finish);
  root.querySelector("#finalizar-agora")?.addEventListener("click", finish);
}

function commentedAnswerKey(session) {
  const items = session.questions
    .map((question, index) => {
      const choice = session.choiceFor(question.id);
      const mark = choice === undefined ? "⚪" : choice === question.correta ? "✅" : "❌";
      return `<div class="topico"><h4>${mark} ${index + 1}. ${escapeHtml(question.materia)}
        <span class="chip">${trackLabel(question.trilha)}</span></h4>
        <div>${escapeHtml(question.enunciado)}\n<strong>Gabarito: ${escapeHtml(answerKeyLabel(question))}</strong>\n${escapeHtml(question.comentario)}</div></div>`;
    })
    .join("");
  return `<div class="card"><h3>Gabarito comentado</h3>${items}</div>`;
}

export function renderResult(ctx, session, result, onReturn) {
  const { root, examService } = ctx;
  ctx.refreshChrome();

  const headline = result.prfOnly ? result.score : `${result.percent}%`;
  const scoreNote = result.prfOnly ? "pontos (acertos − erros, regra Cebraspe)<br>" : "";
  const blankNote = result.blank ? ` · ⚪ ${result.blank} em branco` : "";

  root.innerHTML = `
    <h2 class="titulo">Resultado — ${escapeHtml(session.title)}</h2>
    <div class="card"><div class="resultado-nota">${headline}</div>
      <p style="text-align:center" class="sub">${scoreNote}
      ✅ ${result.correct} acertos · ❌ ${result.wrong} erros${blankNote} de ${result.total} questões<br>
      ${resultMessage(result.percent)}</p>
      ${subjectPerformanceRows(result.bySubject)}
      <div class="linha-botoes">
        ${result.wrong ? '<button class="btn amarelo" id="revisar-erros-sessao">🔁 Revisar os erros desta sessão</button>' : ""}
        <button class="btn fantasma" id="voltar-sessao">${escapeHtml(session.returnLabel)}</button>
        <button class="btn fantasma" data-acao="ir-progresso">Ver meu progresso</button>
      </div></div>
    ${commentedAnswerKey(session)}`;
  scrollToTop();

  root.querySelector("#revisar-erros-sessao")?.addEventListener("click", () => {
    ctx.startSession(
      examService.buildReviewSession("Revisão dos erros", session.wrongQuestions(), session.returnLabel),
      onReturn,
    );
  });
  root.querySelector("#voltar-sessao").addEventListener("click", onReturn);
}
