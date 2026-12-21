/**
 * Ponto único de acesso aos dados embutidos do app.
 * Os arquivos desta pasta contêm apenas dados puros (sem lógica).
 */
import { PCAM_QUESTIONS } from "./questions-pcam.js";
import { PRF_QUESTIONS } from "./questions-prf.js";
import { STUDY_MODULES } from "./study-modules.js";
import { TWELVE_WEEK_CYCLE, WEEK_TEMPLATE } from "./schedule.js";

export { PCAM_QUESTIONS, PRF_QUESTIONS, STUDY_MODULES, TWELVE_WEEK_CYCLE, WEEK_TEMPLATE };

export const ALL_QUESTIONS = [...PCAM_QUESTIONS, ...PRF_QUESTIONS];

export const QUESTIONS_BY_ID = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));

export const MODULES_BY_ID = new Map(STUDY_MODULES.map((module) => [module.id, module]));
