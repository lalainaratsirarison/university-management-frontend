import { Link } from "react-router-dom";
import { mockAcademicYears } from "../features/academic-years/mockAcademicYears";
import { mockAcademicStructure } from "../features/academic-structure/mockAcademicStructure";
import { mockAudit } from "../features/audit/mockAudit";
import { useRefreshAudit } from "../features/audit/useAudit";
import { useAdminSession } from "../features/session/AdminSessionProvider";
import { mockSessions } from "../features/session/mockSessions";
import { useRefreshSessions } from "../features/session/useSessions";
import { useAdmin } from "../layouts/AdminLayout";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Button, Dialog, PageHeader, Panel, Select, useTheme } from "@university/ui";
import { accountName } from "../features/accounts/models";
import { mockAccounts } from "../features/accounts/mockAccounts";
import { mockRoles } from "../features/roles/mockRoles";
import { mockSettings, settingsKey } from "../features/settings/mockSettings";
import { mockFeatureFlags, featureFlagsKey } from "../features/feature-flags/mockFeatureFlags";
import { mockWorkflows, workflowsKey } from "../features/workflows/mockWorkflows";
import { mockRetention, retentionKey } from "../features/retention/mockRetention";
import { mockOperations, operationsKey } from "../features/operations/mockOperations";
import { mockNumbering, numberingKey } from "../features/numbering/mockNumbering";
import { mockReferences, referencesKey } from "../features/references/mockReferences";
import { useRefreshRoles } from "../features/roles/useRoles";
import { useRefreshAccounts } from "../features/accounts/useAccounts";

export function ProfilePage() {
  const { profile, onSignOut } = useAdmin();
  const { session } = useAdminSession();
  const queryClient = useQueryClient();
  const refreshSessions = useRefreshSessions();
  const refreshAudit = useRefreshAudit();
  const { theme, setTheme } = useTheme();
  const refreshAccounts = useRefreshAccounts();
  const refreshRoles = useRefreshRoles();
  const [open, setOpen] = useState(false);
  const [reset, setReset] = useState(false);
  const mutation = useMutation({
    mutationFn: async () => {
      await mockAccounts.reset();
      mockRoles.reset();
      if (session) mockSessions.reset(session.id);
      mockSettings.reset();
      mockReferences.reset();
      mockNumbering.reset();
      mockFeatureFlags.reset();
      mockOperations.reset();
      mockWorkflows.reset();
      mockRetention.reset();
      mockAcademicYears.reset();
      mockAcademicStructure.reset();
      const [{ mockTeachers }, { mockSubjects }, { mockCurricula }, { mockOffers }, { mockSchedule }, { mockAttendance }, { mockEvaluations }, { mockResults }, { mockExams }, { mockFinance }, { mockDocuments }] = await Promise.all([
        import("../features/teachers/mockTeachers"), import("../features/teaching/subjectCatalog"), import("../features/teaching/mockCurricula"),
        import("../features/teaching/mockOffers"),
        import("../features/scheduling/mockSchedule"),
        import("../features/attendance/mockAttendance"),
        import("../features/evaluations/mockEvaluations"),
        import("../features/results/mockResults"),
        import("../features/exams/mockExams"),
        import("../features/finance/mockFinance"),
        import("../features/documents/mockDocuments"),
      ]);
      mockTeachers.reset();
      mockSubjects.reset();
      mockCurricula.reset();
      mockOffers.reset();
      mockSchedule.reset();
      mockAttendance.reset();
      mockEvaluations.reset();
      mockResults.reset();
      mockExams.reset();
      mockFinance.reset();
      await mockDocuments.reset();
      mockAudit.reset();
      const { mockStudents, studentsKey } = await import("../features/students/mockStudents");
      mockStudents.reset();
      await queryClient.invalidateQueries({ queryKey: studentsKey });
    },
    onSuccess: async () => {
      await Promise.all([
        refreshAccounts(), refreshRoles(), refreshSessions(), refreshAudit(),
        queryClient.invalidateQueries({ queryKey: settingsKey }),
        queryClient.invalidateQueries({ queryKey: referencesKey }),
        queryClient.invalidateQueries({ queryKey: numberingKey }),
        queryClient.invalidateQueries({ queryKey: featureFlagsKey }),
        queryClient.invalidateQueries({ queryKey: operationsKey }),
        queryClient.invalidateQueries({ queryKey: workflowsKey }),
        queryClient.invalidateQueries({ queryKey: retentionKey }),
      ]);
      setOpen(false);
      setReset(true);
    },
  });

  return <div className="ui-dashboard">
    <PageHeader title="Profil et préférences" description={accountName(profile)}
      action={<Button variant="outline" onClick={onSignOut}>Se déconnecter</Button>} />
    <Panel title="Apparence">
      <Select label="Thème du portail" value={theme} onChange={(event) => {
        const value = event.target.value;
        if (value === "light" || value === "dark" || value === "system") setTheme(value);
      }}>
        <option value="system">Préférence du système</option><option value="light">Clair</option><option value="dark">Sombre</option>
      </Select>
    </Panel>
    <Panel title="Sécurité">
      <div><Link className="ui-button ui-button--outline" to="/profil/sessions">Gérer mes sessions</Link></div>
    </Panel>
    {profile.roles.includes("ADMINISTRATEUR") && <Panel title="Données de démonstration">
      <p>Retrouvez les données initiales de l’aperçu.</p>
      {reset && <Alert tone="success">Les données de démonstration ont été réinitialisées.</Alert>}
      <div><Button variant="outline" onClick={() => { mutation.reset(); setReset(false); setOpen(true); }}>Réinitialiser la démonstration</Button></div>
      <Dialog open={open} onClose={() => { if (!mutation.isPending) setOpen(false); }} title="Réinitialiser la démonstration ?">
        <div className="ui-stack">
          <p>Les comptes, rôles, permissions, sessions, paramètres, référentiels, séquences, feature flags, opérations, workflows, règles de rétention, inscriptions étudiantes et événements d’audit retrouveront leur état initial. Votre session actuelle restera ouverte.</p>
          {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
          <div className="ui-dialog-actions">
            <Button variant="outline" disabled={mutation.isPending} onClick={() => setOpen(false)}>Annuler</Button>
            <Button variant="danger" isLoading={mutation.isPending} onClick={() => mutation.mutate()}>Réinitialiser</Button>
          </div>
        </div>
      </Dialog>
    </Panel>}
  </div>;
}
