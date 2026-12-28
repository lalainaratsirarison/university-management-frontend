export const auditActions = {
  LOGIN_SUCCESS: { label: "Connexion réussie", module: "Authentification" },
  LOGIN_FAILED: { label: "Tentative de connexion refusée", module: "Authentification" },
  LOGOUT: { label: "Déconnexion", module: "Authentification" },
  SESSION_REVOKED: { label: "Session révoquée", module: "Sessions" },
  ACCOUNT_CREATED: { label: "Compte créé", module: "Comptes utilisateurs" },
  ACCOUNT_UPDATED: { label: "Compte modifié", module: "Comptes utilisateurs" },
  ROLE_ASSIGNED: { label: "Rôle attribué", module: "Rôles et permissions" },
  ROLE_CREATED: { label: "Rôle créé", module: "Rôles et permissions" },
  ROLE_UPDATED: { label: "Rôle modifié", module: "Rôles et permissions" },
  SETTINGS_UPDATED: { label: "Paramètres système modifiés", module: "Administration" },
  REFERENCE_CREATED: { label: "Entrée de référentiel créée", module: "Administration" },
  REFERENCE_UPDATED: { label: "Entrée de référentiel modifiée", module: "Administration" },
  REFERENCE_STATUS_CHANGED: { label: "Statut d’une entrée modifié", module: "Administration" },
  SEQUENCE_CREATED: { label: "Séquence créée", module: "Administration" },
  SEQUENCE_UPDATED: { label: "Séquence modifiée", module: "Administration" },
  SEQUENCE_RESET: { label: "Compteur réinitialisé", module: "Administration" },
  SEQUENCE_SIMULATED: { label: "Identifiant simulé", module: "Administration" },
  FLAG_CREATED: { label: "Feature flag créé", module: "Administration" },
  FLAG_UPDATED: { label: "Feature flag modifié", module: "Administration" },
  FLAG_TOGGLED: { label: "État d’un feature flag modifié", module: "Administration" },
  JOB_RUN: { label: "Tâche exécutée en simulation", module: "Administration" },
  INTEGRATION_TESTED: { label: "Connecteur testé", module: "Administration" },
  BACKUP_CREATED: { label: "Sauvegarde simulée créée", module: "Administration" },
  BACKUP_VERIFIED: { label: "Restauration testée", module: "Administration" },
  MAINTENANCE_TOGGLED: { label: "Mode maintenance modifié", module: "Administration" },
  MAINTENANCE_CLEANUP: { label: "Nettoyage simulé", module: "Administration" },
  WORKFLOW_CREATED: { label: "Workflow créé", module: "Administration" },
  WORKFLOW_STEP_UPDATED: { label: "Étape de workflow modifiée", module: "Administration" },
  WORKFLOW_STEP_DUPLICATED: { label: "Étape de workflow dupliquée", module: "Administration" },
  RETENTION_CREATED: { label: "Règle de rétention créée", module: "Administration" },
  RETENTION_UPDATED: { label: "Règle de rétention modifiée", module: "Administration" },
  RETENTION_SIMULATED: { label: "Règle de rétention simulée", module: "Administration" },
  ACADEMIC_YEAR_UPDATED: { label: "Année universitaire mise à jour", module: "Scolarité" },
  ACADEMIC_STRUCTURE_UPDATED: { label: "Structure académique mise à jour", module: "Scolarité" },
  TEACHER_UPDATED: { label: "Dossier enseignant mis à jour", module: "Pédagogie" },
  SUBJECT_UPDATED: { label: "Matière mise à jour", module: "Pédagogie" },
  CURRICULUM_UPDATED: { label: "UE ou programme mis à jour", module: "Pédagogie" },
  TEACHING_OFFER_UPDATED: { label: "Enseignement mis à jour", module: "Pédagogie" },
  TIMETABLE_UPDATED: { label: "Planning mis à jour", module: "Emploi du temps" },
  ATTENDANCE_UPDATED: { label: "Présences mises à jour", module: "Présences" },
  EVALUATION_UPDATED: { label: "Évaluation ou notes mises à jour", module: "Évaluations" },
  SEMESTER_RESULTS_UPDATED: { label: "Résultats, jury ou bulletin mis à jour", module: "Résultats" },
  EXAM_UPDATED: { label: "Organisation des examens mise à jour", module: "Examens" },
  FINANCE_UPDATED: { label: "Paramètres ou dossier financier mis à jour", module: "Scolarité financière" },
  DOCUMENT_UPDATED: { label: "Opération documentaire", module: "Documents" },
  STUDENT_CREATED: { label: "Dossier étudiant créé", module: "Scolarité" },
  STUDENT_UPDATED: { label: "Dossier étudiant modifié", module: "Scolarité" },
  STUDENTS_IMPORTED: { label: "Dossiers étudiants importés", module: "Scolarité" },
  STUDENT_ENROLLMENT_CONFIRMED: { label: "Inscription annuelle validée", module: "Scolarité" },
  PERMISSION_CHANGED: { label: "Permissions modifiées", module: "Rôles et permissions" },
} as const;

export type AuditAction = keyof typeof auditActions;
export type AuditOutcome = "success" | "recorded" | "blocked";

export interface AuditEvent {
  id: string;
  at: string;
  actorId: string | null;
  subjectId?: string;
  action: AuditAction;
  target: string;
  detail?: string;
  ip?: string;
  device?: string;
  outcome: AuditOutcome;
}

export type NewAuditEvent = Omit<AuditEvent, "id" | "at">;
