/**
 * Tela de progresso: desempenho por matéria, histórico de sessões,
 * erros para revisar, favoritas, backup e zona de perigo.
 */

import {
  favoriteQuestions,
  performanceBySubject,
  wrongQuestions,
} from "../../domain/progress.js";
import { backupCard, statCard, subjectPerformanceRows } from "../components.js";
import { escapeHtml, showToast } from "../dom.js";

function performanceCard(ctx) {
  const performance = performanceBySubject(
    ctx.progressService.progress,
    ctx.data.questionsById,
  );
  const content = performance.size
    ? subjectPerformanceRows(performance)
    : '<div class="vazio"><span class="big">🌱</span>Responda suas primeiras questões na Seção de Provas para ver o desempenho aqui.</div>';
  return `<div class="card"><h3>Desempenho por matéria</h3>${content}</div>`;
}

function historyCard(history) {
  if (!history.length) return "";
  const items = history
    .slice(0, 10)
    .map((entry) => {
      const date = new Date(entry.data).toLocaleDateString("pt-BR");
      const score = entry.prf ? entry.nota : `${Math.round((entry.acertos / entry.total) * 100)}%`;
      const blank = entry.emBranco ? `, ${entry.emBranco} em branco` : "";
      return `<div class="semana-item"><span class="n">${score}</span>
        <span><b>${escapeHtml(entry.titulo)}</b><span>${date} · ${entry.acertos} acertos, ${entry.erros} erros${blank} de ${entry.total}</span></span></div>`;
    })
    .join("");
  return `<div class="card"><h3>Histórico de sessões</h3>${items}</div>`;
}

export function renderProgress(ctx) {
  const { root, data, progressService, examService } = ctx;
  const { progress } = progressService;
  const summary = progressService.summary();
  const errors = wrongQuestions(progress, data.questionsById);
  const favorites = favoriteQuestions(progress, data.questionsById);

  root.innerHTML = `
    <h2 class="titulo">Meu progresso 📈</h2>
    <p class="sub">Tudo salvo automaticamente neste navegador, neste aparelho — sem conta e sem servidor.</p>
    <div class="grid tres">
      ${statCard(`${summary.answered}<span style="font-size:16px;color:var(--muted)">/300</span>`, "questões respondidas")}
      ${statCard(summary.answered ? `${summary.percent}%` : "—", "de acertos")}
      ${statCard(summary.blocksDone, "blocos do cronograma")}
    </div>
    ${performanceCard(ctx)}
    ${historyCard(progress.historico)}
    <div class="grid duas">
      <div class="card"><h3>🔁 Erros para revisar (${errors.length})</h3>
        ${errors.length
          ? '<p>Refaça até acertar — é assim que o erro vira ponto na prova.</p><div class="linha-botoes"><button class="btn amarelo" data-acao="ir-erros">Refazer erros agora</button></div>'
          : "<p>Nenhum erro pendente. 🎉</p>"}
      </div>
      <div class="card"><h3>★ Favoritas (${favorites.length})</h3>
        ${favorites.length
          ? '<p>Questões que você marcou com estrela durante os treinos.</p><div class="linha-botoes"><button class="btn amarelo" id="fazer-favoritas">Treinar favoritas</button></div>'
          : "<p>Toque na estrela ☆ de uma questão para guardá-la aqui.</p>"}
      </div>
    </div>
    ${backupCard({ storageAvailable: progressService.storageAvailable })}
    <div class="card"><h3>Zona de perigo</h3><p>Apaga respostas, favoritas, blocos marcados e histórico salvos neste navegador. Não tem volta — exporte antes se quiser guardar.</p>
      <div class="linha-botoes"><button class="btn perigo" id="zerar">🗑️ Zerar meu progresso</button></div></div>`;

  root.querySelector("#fazer-favoritas")?.addEventListener("click", () => {
    ctx.startSession(
      examService.buildReviewSession("Minhas favoritas", favorites, "Voltar ao progresso"),
      () => renderProgress(ctx),
    );
  });

  const resetButton = root.querySelector("#zerar");
  resetButton.addEventListener("click", () => {
    if (resetButton.dataset.confirmando) {
      progressService.reset();
      ctx.refreshChrome();
      showToast("Progresso zerado. Bons estudos do zero! 🌱");
      renderProgress(ctx);
      return;
    }
    resetButton.dataset.confirmando = "1";
    resetButton.textContent = "⚠️ Tem certeza? Toque de novo para apagar tudo";
    setTimeout(() => {
      if (resetButton.isConnected) {
        delete resetButton.dataset.confirmando;
        resetButton.textContent = "🗑️ Zerar meu progresso";
      }
    }, 4000);
  });
}
