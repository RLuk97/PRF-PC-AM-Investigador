/**
 * Regras do cronograma de 2h/dia. Módulo puro.
 */

/** Índice do dia na semana modelo: segunda = 0 … domingo = 6. */
export function todayIndex(date = new Date()) {
  const day = date.getDay();
  return day === 0 ? 6 : day - 1;
}

/** Chave estável de um bloco concluído, ex.: "s3-d1-b0". */
export function blockKey(week, dayIndex, blockIndex) {
  return `s${week}-d${dayIndex}-b${blockIndex}`;
}

export function isBlockDone(progress, week, dayIndex, blockIndex) {
  return Boolean(progress.blocos[blockKey(week, dayIndex, blockIndex)]);
}

/** Quantos blocos da semana atual já foram marcados, de quantos no total. */
export function weekCompletion(progress, weekTemplate) {
  let done = 0;
  let total = 0;
  weekTemplate.forEach((day, dayIndex) => {
    day.blocos.forEach((_, blockIndex) => {
      total += 1;
      if (isBlockDone(progress, progress.semanaAtual, dayIndex, blockIndex)) done += 1;
    });
  });
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}
