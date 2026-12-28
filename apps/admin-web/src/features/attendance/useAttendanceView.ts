import { useAdmin } from "../../layouts/AdminLayout";

/** Droits et liens de l’administration pour la feuille d’appel partagée. */
export function useAttendanceView() {
  const { profile, canEditAttendance, canValidateAttendance, canCorrectAttendance, canReadStudents, accounts } = useAdmin();
  return {
    accounts,
    access: { actor: { id: profile.id, roles: profile.roles }, canRecord: canEditAttendance, canCancel: canEditAttendance,
      canValidate: canValidateAttendance, canCorrect: canCorrectAttendance, canReadProofs: true },
    studentLink: canReadStudents ? (id: string) => "/etudiants/" + id : undefined,
  };
}
