/**
 * Composition root: monta as dependências (dados → infraestrutura →
 * aplicação → apresentação) e inicia o app. Nenhuma regra de negócio
 * mora aqui.
 */

import { ExamService } from "./application/exam-service.js";
import { ProgressService } from "./application/progress-service.js";
import {
  ALL_QUESTIONS,
  MODULES_BY_ID,
  QUESTIONS_BY_ID,
  STUDY_MODULES,
  TWELVE_WEEK_CYCLE,
  WEEK_TEMPLATE,
} from "./data/index.js";
import { ProgressRepository } from "./infrastructure/progress-repository.js";
import { App } from "./presentation/app.js";

const progressService = new ProgressService(new ProgressRepository());
const examService = new ExamService({ questions: ALL_QUESTIONS, progressService });

const app = new App({
  root: document.getElementById("app"),
  tabBar: document.getElementById("tabbar"),
  topStats: document.getElementById("topstats"),
  importInput: document.getElementById("importar-arquivo"),
  data: {
    studyModules: STUDY_MODULES,
    modulesById: MODULES_BY_ID,
    allQuestions: ALL_QUESTIONS,
    questionsById: QUESTIONS_BY_ID,
    weekTemplate: WEEK_TEMPLATE,
    twelveWeekCycle: TWELVE_WEEK_CYCLE,
  },
  progressService,
  examService,
});

app.start();
