/**
 * Seção de Provas: configuração do treino/simulado (concurso, modo,
 * matéria e quantidade) e atalho para refazer os erros.
 */

import { subjectCounts } from "../../domain/questions.js";
import { wrongQuestions } from "../../domain/progress.js";
import { escapeHtml, showToast } from "../dom.js";

export function renderExams(ctx) {
  const { root, data, progressService, examService } = ctx;
  let track = "pcam";
  let mode = "treino";

  root.innerHTML = `
    <h2 class="titulo">Seção de Provas 📝</h2>
    <p class="sub">150 questões PC-AM (A–E, estilo FGV) e 150 itens PRF (certo/errado, estilo Cebraspe).
    No <strong>treino</strong> você vê o gabarito comentado na hora; no <strong>simulado</strong>, só no final — e na PRF cada erro anula um acerto.</p>
    <div class="card">
      <label class="rotulo">Concurso</label>
      <div class="seg" id="seg-trilha">
        <button type="button" data-v="pcam" class="ativo">PC-AM Investigador</button>
        <button type="button" data-v="prf">PRF</button></div>
      <div style="height:14px"></div><label class="rotulo">Modo</label>
      <div class="seg" id="seg-modo">
        <button type="button" data-v="treino" class="ativo">Treino (gabarito na hora)</button>
        <button type="button" data-v="simulado">Simulado (gabarito no fim)</button></div>
      <div class="grid duas" style="margin-top:14px">
        <div><label class="rotulo" for="sel-materia">Matéria</label><select id="sel-materia"></select></div>
        <div><label class="rotulo" for="sel-qtd">Quantidade</label><select id="sel-qtd">
          <option value="10">10 questões</option><option value="20" selected>20 questões</option>
          <option value="30">30 questões</option><option value="50">50 questões</option>
          <option value="todas">Todas (150)</option></select></div>
      </div>
      <div class="linha-botoes"><button class="btn amarelo" id="comecar-prova">▶ Começar</button>
      <button class="btn fantasma" id="refazer-erros">🔁 Refazer meus erros</button></div>
    </div>
    <div class="grid duas">
      <div class="card"><h3>🚓 PC-AM Investigador</h3><p>Distribuição do edital 2021: Português 20 ·
      Penal/Processual/Leg. Especial 28 · Administrativo 18 · Constitucional 18 · Administração 18 ·
      Contabilidade 18 · RLM 10 · Informática 10 · Geografia e História do AM 10.</p></div>
      <div class="card"><h3>🛣️ PRF</h3><p>Distribuição do edital 2021: Legislação de Trânsito 38 · Português 22 ·
      Inglês 10 · Informática 9 · Administrativo 9 · Constitucional 9 · RLM 8 · Ética 7 · Penal 7 ·
      Processual Penal 7 · Leg. Especial 7 · Física 6 · Geopolítica 6 · Direitos Humanos 5.</p></div>
    </div>`;

  const subjectSelect = root.querySelector("#sel-materia");

  function refreshSubjects() {
    const counts = subjectCounts(data.allQuestions, track);
    subjectSelect.innerHTML =
      '<option value="">Todas as matérias (150)</option>' +
      [...counts.entries()]
        .map(([subject, count]) => `<option value="${escapeHtml(subject)}">${escapeHtml(subject)} (${count})</option>`)
        .join("");
  }

  function bindSegmentedControl(id, onChange) {
    const element = root.querySelector(id);
    element.addEventListener("click", (event) => {
      const button = event.target.closest("[data-v]");
      if (!button) return;
      element.querySelectorAll("button").forEach((item) => item.classList.remove("ativo"));
      button.classList.add("ativo");
      onChange(button.dataset.v);
    });
  }

  bindSegmentedControl("#seg-trilha", (value) => {
    track = value;
    refreshSubjects();
  });
  bindSegmentedControl("#seg-modo", (value) => {
    mode = value;
  });
  refreshSubjects();

  root.querySelector("#comecar-prova").addEventListener("click", () => {
    const subject = subjectSelect.value || null;
    const amountValue = root.querySelector("#sel-qtd").value;
    const session = examService.buildExamSession({
      track,
      subject,
      amount: amountValue === "todas" ? null : Number(amountValue),
      mode,
    });
    ctx.startSession(session, () => renderExams(ctx));
  });

  root.querySelector("#refazer-erros").addEventListener("click", () => {
    const errors = wrongQuestions(progressService.progress, data.questionsById);
    if (errors.length === 0) {
      showToast("🎉 Você não tem erros pendentes. Continue assim!");
      return;
    }
    ctx.startSession(
      examService.buildReviewSession("Revisão dos meus erros", errors, "Voltar às provas"),
      () => renderExams(ctx),
    );
  });
}
