/**
 * Regras de pontuação das sessões de questões.
 *
 * PRF (Cebraspe): nota = acertos − erros; questão em branco vale 0.
 * PC-AM (FGV) e sessões mistas: nota = número de acertos.
 * Módulo puro: sem DOM, sem storage.
 */

export function isPrfOnly(questions) {
  return questions.length > 0 && questions.every((question) => question.trilha === "prf");
}

/**
 * @param {Array<object>} questions questões da sessão
 * @param {Record<string, number>} answers escolha por id da questão
 * @returns resultado com contagens, nota e desempenho por matéria
 */
export function scoreSession(questions, answers) {
  const bySubject = new Map();
  let correct = 0;
  let wrong = 0;
  let blank = 0;

  for (const question of questions) {
    const subject = bySubject.get(question.materia) ?? { total: 0, correct: 0 };
    subject.total += 1;

    const choice = answers[question.id];
    if (choice === undefined) {
      blank += 1;
    } else if (choice === question.correta) {
      correct += 1;
      subject.correct += 1;
    } else {
      wrong += 1;
    }
    bySubject.set(question.materia, subject);
  }

  const prfOnly = isPrfOnly(questions);
  const total = questions.length;

  return {
    total,
    correct,
    wrong,
    blank,
    prfOnly,
    score: prfOnly ? correct - wrong : correct,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    bySubject,
  };
}

export function resultMessage(percent) {
  if (percent >= 80) return "Nível de aprovado! Mantenha o ritmo. 🏆";
  if (percent >= 60) return "Bom caminho — revise os erros e você chega lá. 💪";
  if (percent >= 40) return "Base em construção. Volte à teoria dos assuntos errados. 📚";
  return "Todo aprovado já esteve aí. Teoria + questões todo dia, sem pular. 🌱";
}
