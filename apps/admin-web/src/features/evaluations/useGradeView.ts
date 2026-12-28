import { useAdmin } from "../../layouts/AdminLayout";

/** Droits et liens de l’administration pour les écrans de notes partagés. */
export function useGradeView() {
  const { profile, canEditEvaluations, canValidateGrades, canPublishGrades, canOverrideGrades, canReadStudents, accounts } = useAdmin();
  return {
    accounts,
    access: { actorId: profile.id, canEdit: canEditEvaluations, canCancel: canEditEvaluations, canValidate: canValidateGrades,
      canPublish: canPublishGrades, canCorrect: canOverrideGrades },
    studentLink: canReadStudents ? (id: string) => "/etudiants/" + id : undefined,
  };
}
