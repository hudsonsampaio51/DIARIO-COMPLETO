// "TODAS" (opção do diário do Fund. I), uma disciplina cadastrada com o nome "Todas"
// ou um registro sem disciplina não são componentes curriculares: no boletim
// eles viram a linha única de FALTAS, sem notas.
export const isFaltasSubject = (
  subjectId: string | undefined,
  subjects: Record<string, { name: string }>
): boolean => {
  if (!subjectId || subjectId === 'default' || subjectId.trim().toUpperCase() === 'TODAS') return true;
  const name = subjects[subjectId]?.name;
  if (!name) return true;
  const normalized = name.trim().toUpperCase();
  return normalized === 'TODAS' || normalized === 'TODAS AS DISCIPLINAS' || normalized === 'FALTAS';
};
