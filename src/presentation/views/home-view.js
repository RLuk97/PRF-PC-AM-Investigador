/**
 * Tela inicial: resumo do progresso, blocos de hoje e atalhos para as
 * seções de Estudo e Provas.
 */

import { todayIndex } from "../../domain/schedule.js";
import { backupCard, statCard } from "../components.js";
import { escapeHtml } from "../dom.js";
import { scheduleDayBlocks } from "./schedule-view.js";

export function renderHome(ctx) {
  const { root, data, progressService } = ctx;
  const summary = progressService.summary();
  const dayIndex = todayIndex();
  const today = data.weekTemplate[dayIndex];
  const currentWeek = progressService.progress.semanaAtual;

  root.innerHTML = `
    <h2 class="titulo">Bora estudar, futuro policial 👮</h2>
    <p class="sub">Meta: <strong>PRF (lotação Amazonas)</strong> e <strong>PC-AM Investigador</strong>.
    São 2h por dia: 50 + 50 minutos de teoria e 20 de questões. Domingo é simulado e revisão.</p>
    <div class="grid tres">
      ${statCard(summary.answered, "questões respondidas")}
      ${statCard(summary.answered ? `${summary.percent}%` : "—", "de acertos")}
      ${statCard(summary.errorsPending, "erros p/ revisar")}
    </div>
    <div class="card dia hoje"><h3>📌 Hoje é ${escapeHtml(today.dia)}
      <span class="chip amarelo">semana ${currentWeek} de 12</span></h3>
      ${scheduleDayBlocks(ctx, today, dayIndex)}
      <div class="linha-botoes"><button class="btn amarelo" data-acao="ir-cronograma">Ver cronograma completo</button></div>
    </div>
    <div class="grid duas">
      <div class="card"><h3>📚 Seção de Estudo</h3><p>${data.studyModules.length}
        matérias com teoria resumida, pontos-chave e pegadinhas de banca. Ao abrir um assunto,
        o timer de <strong>10 minutos</strong> começa — quando zera, dispara um mini-quiz de 5 questões do que você estudou.</p>
        <div class="linha-botoes"><button class="btn" data-acao="ir-estudo">Começar a estudar</button></div></div>
      <div class="card"><h3>📝 Seção de Provas</h3><p><strong>150 questões PC-AM</strong> em múltipla escolha A–E (estilo FGV) e
        <strong>150 itens PRF</strong> em certo/errado (estilo Cebraspe, nota = acertos − erros), todos com gabarito comentado.</p>
        <div class="linha-botoes"><button class="btn" data-acao="ir-provas">Fazer questões</button></div></div>
    </div>
    ${backupCard({ storageAvailable: progressService.storageAvailable })}`;

  ctx.bindScheduleBlocks(() => renderHome(ctx));
}
