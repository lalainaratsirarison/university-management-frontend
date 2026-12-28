import { useQuery } from "@tanstack/react-query";
import { releasedGrades } from "@university/mocks/evaluations/mockEvaluations";
import { useStudent } from "./useStudent";

/** Notes publiées de l’étudiant connecté, de la plus récente à la plus ancienne. */
export function usePublishedGrades(): ReturnType<typeof releasedGrades> {
  const { id, enrollments } = useStudent();
  const { data } = useQuery({
    queryKey: ["student", "grades", id],
    queryFn: () => [...new Set(enrollments.map(({ year }) => year))]
      .flatMap((year) => releasedGrades(id, year))
      .sort((a, b) => b.evaluation.date.localeCompare(a.evaluation.date)),
  });
  return data ?? [];
}
