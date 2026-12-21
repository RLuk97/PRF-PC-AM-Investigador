/**
 * Apresentação: navegação por abas (hash routing simples), barra de
 * estatísticas do topo e ações globais (data-acao / data-abrir-modulo).
 *
 * As views recebem um contexto (`ctx`) com serviços e callbacks de
 * navegação; nenhuma view conhece o roteador diretamente.
 */

import { wrongQuestions } from "../domain/progress.js";
import { downloadTextFile, readJsonFile } from "../infrastructure/file-transfer.js";
import { scrollToTop, showToast } from "./dom.js";
import { renderExams } from "./views/exams-view.js";
import { renderHome } from "./views/home-view.js";
import { renderProgress } from "./views/progress-view.js";
import { renderQuiz } from "./views/quiz-view.js";
import { renderSchedule } from "./views/schedule-view.js";
import { renderStudyList, renderStudyModule } from "./views/study-view.js";

const TABS = [
  { route: "inicio", icon: "🏠", label: "Início" },
  { route: "estudo", icon: "📚", label: "Estudo" },
  { route: "provas", icon: "📝", label: "Provas" },
  { route: "cronograma", icon: "🗓️", label: "Cronograma" },
  { route: "progresso", icon: "📈", label: "Progresso" },
];

const ROUTES = {
  inicio: renderHome,
  estudo: renderStudyList,
  provas: renderExams,
  cronograma: renderSchedule,
  progresso: renderProgress,
};

const ACTION_ROUTES = {
  "ir-estudo": "estudo",
  "ir-provas": "provas",
  "ir-cronograma": "cronograma",
  "ir-progresso": "progresso",
};

export class App {
  constructor({ root, tabBar, topStats, importInput, data, progressService, examService }) {
    this.root = root;
    this.tabBar = tabBar;
    this.topStats = topStats;
    this.importInput = importInput;
    this.data = data;
    this.progressService = progressService;
    this.examService = examService;
    this.currentRoute = "inicio";
    this.cleanups = [];
  }

  start() {
    this.tabBar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-aba]");
      if (button) this.navigate(button.dataset.aba);
    });
    this.root.addEventListener("click", (event) => this.handleGlobalAction(event));
    this.importInput.addEventListener("change", () => this.handleImportFile());
    window.addEventListener("hashchange", () => {
      const route = window.location.hash.replace("#/", "");
      if (ROUTES[route] && route !== this.currentRoute) this.navigate(route, { updateHash: false });
    });

    const initialRoute = window.location.hash.replace("#/", "");
    this.navigate(ROUTES[initialRoute] ? initialRoute : "inicio", { updateHash: false });
  }

  navigate(route, { updateHash = true } = {}) {
    this.runCleanups();
    this.currentRoute = route;
    if (updateHash) window.location.hash = `/${route}`;
    this.refreshChrome();
    ROUTES[route](this.context());
    scrollToTop();
  }

  /** Re-renderiza abas e estatísticas do topo a partir do progresso. */
  refreshChrome() {
    this.tabBar.innerHTML = TABS.map(
      (tab) => `<button type="button" data-aba="${tab.route}"${
        tab.route === this.currentRoute ? ' class="ativo" aria-current="page"' : ""
      }><span class="ic" aria-hidden="true">${tab.icon}</span>${tab.label}</button>`,
    ).join("");

    const summary = this.progressService.summary();
    this.topStats.innerHTML = `
      <div class="ts"><b>${summary.answered}</b><span>questões</span></div>
      <div class="ts"><b>${summary.answered ? `${summary.percent}%` : "—"}</b><span>acertos</span></div>
      <div class="ts"><b>${summary.blocksDone}</b><span>blocos feitos</span></div>`;
  }

  context() {
    return {
      root: this.root,
      data: this.data,
      progressService: this.progressService,
      examService: this.examService,
      navigate: (route) => this.navigate(route),
      openModule: (moduleId) => this.openModule(moduleId),
      startSession: (session, onReturn) => this.startSession(session, onReturn),
      refreshChrome: () => this.refreshChrome(),
      onCleanup: (cleanup) => this.cleanups.push(cleanup),
      bindScheduleBlocks: (rerender) => this.bindScheduleBlocks(rerender),
    };
  }

  openModule(moduleId) {
    const studyModule = this.data.modulesById.get(moduleId);
    if (!studyModule) return;
    this.runCleanups();
    this.currentRoute = "estudo";
    window.location.hash = "/estudo";
    this.refreshChrome();
    renderStudyModule(this.context(), studyModule);
  }

  startSession(session, onReturn) {
    this.runCleanups();
    renderQuiz(this.context(), session, () => {
      this.runCleanups();
      onReturn();
      scrollToTop();
    });
    scrollToTop();
  }

  bindScheduleBlocks(rerender) {
    this.root.querySelectorAll("[data-check]").forEach((button) => {
      button.addEventListener("click", () => {
        const [dayIndex, blockIndex] = button.dataset.check.split(":").map(Number);
        this.progressService.toggleScheduleBlock(dayIndex, blockIndex);
        this.refreshChrome();
        rerender();
      });
    });
  }

  runCleanups() {
    for (const cleanup of this.cleanups.splice(0)) cleanup();
  }

  handleGlobalAction(event) {
    const openModuleButton = event.target.closest("[data-abrir-modulo]");
    if (openModuleButton) {
      this.openModule(openModuleButton.dataset.abrirModulo);
      return;
    }

    const button = event.target.closest("[data-acao]");
    if (!button) return;
    const action = button.dataset.acao;

    if (ACTION_ROUTES[action]) this.navigate(ACTION_ROUTES[action]);
    else if (action === "ir-erros") this.startErrorReview();
    else if (action === "exportar") this.exportProgress();
    else if (action === "importar") this.importInput.click();
  }

  startErrorReview() {
    const errors = wrongQuestions(this.progressService.progress, this.data.questionsById);
    if (errors.length === 0) {
      showToast("🎉 Nenhum erro pendente para revisar!");
      return;
    }
    this.currentRoute = "provas";
    this.refreshChrome();
    this.startSession(
      this.examService.buildReviewSession("Revisão dos meus erros", errors, "Voltar às provas"),
      () => this.navigate("provas"),
    );
  }

  exportProgress() {
    downloadTextFile(
      "progresso-prf-pcam.json",
      this.progressService.exportAsJson(),
      "application/json",
    );
    showToast("💾 Progresso exportado. Guarde esse arquivo!");
  }

  async handleImportFile() {
    const [file] = this.importInput.files;
    this.importInput.value = "";
    if (!file) return;
    try {
      const imported = this.progressService.importFromJson(await readJsonFile(file));
      if (!imported) throw new Error("formato inválido");
      showToast("✅ Progresso importado com sucesso!");
      this.navigate(this.currentRoute);
    } catch {
      showToast("⚠️ Esse arquivo não é um progresso válido deste app.");
    }
  }
}
