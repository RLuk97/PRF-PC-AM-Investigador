/**
 * Componentes visuais reutilizáveis (HTML como string).
 * Recebem dados já prontos; não acessam estado global nem storage.
 */

import { escapeHtml } from "./dom.js";

export function statCard(value, label) {
  return `<div class="card stat"><b>${value}</b><span>${label}</span></div>`;
}

export function progressBar(percent) {
  return `<div class="barra clara"><i style="width:${percent}%"></i></div>`;
}

export function subjectPerformanceRows(bySubject) {
  return [...bySubject.entries()]
    .map(([subject, { total, correct }]) => {
      const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
      return `<div class="mat-linha">
        <div class="cab"><b>${escapeHtml(subject)}</b><span>${correct}/${total} · ${percent}%</span></div>
        ${progressBar(percent)}
      </div>`;
    })
    .join("");
}

/**
 * Bloco do cronograma com checkbox. `actionAttribute` é o atributo
 * data-* do botão "Abrir agora" (ou vazio quando não há destino).
 */
export function scheduleBlock({ block, done, dayIndex, blockIndex, actionAttribute }) {
  const doneClass = done ? " feito" : "";
  const openButton = actionAttribute
    ? `<button class="btn pequeno fantasma" style="margin-top:8px" ${actionAttribute}>Abrir agora →</button>`
    : "";
  return `<div class="bloco${doneClass}">
    <button type="button" class="check${doneClass}" data-check="${dayIndex}:${blockIndex}"
      aria-pressed="${done}" aria-label="Marcar bloco como feito">✓</button>
    <div class="info"><b>${escapeHtml(block.titulo)}</b><span>${escapeHtml(block.detalhe)}</span>${openButton}</div>
    <span class="chip min">${block.minutos} min</span>
  </div>`;
}

/** Card com backup do progresso e explicação de como o app é publicado. */
export function backupCard({ storageAvailable }) {
  const storageWarning = storageAvailable
    ? ""
    : "<br><strong>Atenção:</strong> este navegador bloqueou o armazenamento local, então o progresso vale só nesta sessão. Exporte o JSON para não perder.";
  return `<div class="card"><h3>💾 Seu progresso e backup</h3>
    <p>Este app roda direto no navegador, sem servidor e sem login. Cada pessoa que abrir o site
    tem o próprio progresso naquele aparelho/navegador (via <code>localStorage</code>). Se limpar os
    dados do navegador, o progresso some — por isso use <strong>Exportar progresso</strong> de vez em
    quando e guarde o arquivo JSON. Para continuar em outro aparelho, é só importar esse arquivo lá.${storageWarning}</p>
    <div class="linha-botoes">
      <button class="btn amarelo" data-acao="exportar">Exportar progresso (JSON)</button>
      <button class="btn fantasma" data-acao="importar">Importar progresso</button>
    </div></div>`;
}
