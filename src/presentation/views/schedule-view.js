/**
 * Tela do cronograma de 2h/dia e o componente de blocos de um dia
 * (reutilizado na tela inicial).
 */

import { isBlockDone, todayIndex, weekCompletion } from "../../domain/schedule.js";
import { progressBar, scheduleBlock } from "../components.js";
import { escapeHtml } from "../dom.js";

function blockActionAttribute(block) {
  if (block.moduloId) return `data-abrir-modulo="${block.moduloId}"`;
  if (block.acao === "simulado" || block.acao === "questoes") return 'data-acao="ir-provas"';
  if (block.acao === "erros") return 'data-acao="ir-erros"';
  return "";
}

export function scheduleDayBlocks(ctx, day, dayIndex) {
  const { progress } = ctx.progressService;
  return day.blocos
    .map((block, blockIndex) =>
      scheduleBlock({
        block,
        done: isBlockDone(progress, progress.semanaAtual, dayIndex, blockIndex),
        dayIndex,
        blockIndex,
        actionAttribute: blockActionAttribute(block),
      }),
    )
    .join("");
}

export function renderSchedule(ctx) {
  const { root, data, progressService } = ctx;
  const { progress } = progressService;
  const today = todayIndex();
  const completion = weekCompletion(progress, data.weekTemplate);
  const currentCycleWeek = data.twelveWeekCycle[progress.semanaAtual - 1];

  const weekOptions = data.twelveWeekCycle
    .map(
      (week) =>
        `<option value="${week.semana}"${week.semana === progress.semanaAtual ? " selected" : ""}>Semana ${week.semana} — ${escapeHtml(week.foco)}</option>`,
    )
    .join("");

  const days = data.weekTemplate
    .map(
      (day, dayIndex) => `<div class="card dia${dayIndex === today ? " hoje" : ""}">
        <h3>${escapeHtml(day.dia)}${dayIndex === today ? ' <span class="chip amarelo">hoje</span>' : ""}</h3>
        ${scheduleDayBlocks(ctx, day, dayIndex)}
      </div>`,
    )
    .join("");

  const cycleItems = data.twelveWeekCycle
    .map(
      (week) => `<div class="semana-item${week.semana === progress.semanaAtual ? " atual" : ""}">
        <span class="n">${week.semana}</span>
        <span><b>${escapeHtml(week.foco)}</b><span>${escapeHtml(week.meta)}</span></span>
      </div>`,
    )
    .join("");

  root.innerHTML = `
    <h2 class="titulo">Cronograma de 2h por dia 🗓️</h2>
    <p class="sub">Dias úteis e sábado: <strong>50 + 50 + 20 min</strong>. Domingo: simulado curto (60) +
    revisão de erros (40) + planejamento (20). Marque cada bloco ao concluir — fica salvo neste navegador.</p>
    <div class="card"><label class="rotulo" for="sel-semana">Semana do ciclo</label>
      <select id="sel-semana">${weekOptions}</select>
      <p style="margin:12px 0 6px"><strong>Meta da semana:</strong> ${escapeHtml(currentCycleWeek.meta)}</p>
      <p class="progresso-txt">${completion.done} de ${completion.total} blocos concluídos nesta semana</p>
      ${progressBar(completion.percent)}
    </div>
    ${days}
    <div class="card"><h3>Ciclo de 12 semanas</h3>${cycleItems}
      <p class="sub" style="margin-top:12px">Terminou a semana 12? Recomece o ciclo subindo a dificuldade:
      mais simulados completos e revisão só dos erros. E não esqueça o treino físico 3× por semana — os dois concursos têm TAF.</p>
    </div>`;

  root.querySelector("#sel-semana").addEventListener("change", (event) => {
    progressService.setCurrentWeek(Number(event.target.value));
    renderSchedule(ctx);
  });
  ctx.bindScheduleBlocks(() => renderSchedule(ctx));
}
