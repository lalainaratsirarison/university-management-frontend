import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { BookOpen, CalendarClock, Clock } from "lucide-react";
import { Alert, Avatar, Badge, Breadcrumb, Card, EmptyState, PageHeader, Panel } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { TeacherAvailability } from "../../features/teachers/TeacherAvailability";
import { formatHours, teacherName, teacherStatuses, teacherTypes } from "@university/mocks/teachers/teacherModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function TeacherDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { profile, canEditTeachers, canReadAccounts, canReadOffers, accounts } = useAdmin();
  const [data, setData] = useState(mockTeachers.list);
  const teacher = data.teachers.find((entry) => entry.id === id);
  if (!teacher) return <EmptyState title="Enseignant introuvable" action={<Link to="/enseignants">Voir les enseignants</Link>} />;
  const structure = mockAcademicStructure.list();
  const department = structure.departments.find(({ id }) => id === teacher.departmentId);
  const name = teacherName(teacher);
  const currentYear = activeAcademicYear();
  const open = data.assignments.filter(({ teacherId, yearId, closedAt }) => teacherId === teacher.id && yearId === currentYear && !closedAt);
  const history = data.history.filter(({ teacherId }) => teacherId === teacher.id);
  const account = accounts.find(({ id }) => id === teacher.accountId);

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Enseignants", to: "/enseignants" }, { label: name }]} />
    <Card tone="ink" className="ui-panel admin-teacher-hero">
      <div className="ui-inline"><Avatar name={name} /><Badge variant={teacherStatuses[teacher.status].tone}>{teacherStatuses[teacher.status].label}</Badge>
        <Badge>{teacher.id}</Badge></div>
      <PageHeader title={name} description={[teacher.title, department?.label].filter(Boolean).join(" · ")}
        action={<div className="ui-inline">
          {canEditTeachers && <Link className="ui-button ui-button--outline" to="modifier">Modifier la fiche</Link>}
          <Link className="ui-button ui-button--primary" to="affectations">Voir les affectations</Link>
          {canReadOffers && <Link className="ui-button ui-button--outline" to={"/enseignements?enseignant=" + teacher.id}>Voir les enseignements</Link>}
        </div>} />
    </Card>
    {typeof state?.message === "string" && <Alert tone="success">{state.message}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="Charge pédagogique prévue">
      <ConfigurationMetric label="Charge prévue" value={formatHours(open.reduce((sum, { hours }) => sum + hours, 0))} detail={currentYear} icon={Clock} />
      <ConfigurationMetric label="Affectations ouvertes" value={String(open.length)} icon={BookOpen} />
      <ConfigurationMetric label="Disponibilités par semaine" value={String(teacher.availability.length)} icon={CalendarClock} />
    </section>
    <div className="admin-structure-grid">
      <Panel title="Informations professionnelles">
        <dl className="admin-record-values">
          <div><dt>E-mail</dt><dd>{teacher.email}</dd></div><div><dt>Téléphone</dt><dd>{teacher.phone || "—"}</dd></div>
          <div><dt>Type de contrat</dt><dd>{teacherTypes[teacher.type]}</dd></div>
          <div><dt>Spécialité</dt><dd>{teacher.specialty || "—"}</dd></div>
          {canReadAccounts && <div><dt>Compte utilisateur</dt><dd>{account ? <Link to={"/utilisateurs/" + account.id}>{account.email}</Link>
            : teacher.accountId ? "Compte indisponible" : "Aucun compte rattaché"}</dd></div>}
        </dl>
      </Panel>
      <TeacherAvailability teacher={teacher} actorId={profile.id} canEdit={canEditTeachers} onChange={setData} />
    </div>
    <Panel title="Historique administratif">
      {history.length ? <ol className="admin-structure-list">{history.map((entry) => <li key={entry.id}>
        <div className="ui-item-copy"><strong>{entry.action}</strong><small>{entry.detail}</small></div>
        <time dateTime={entry.at}>{new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.at))}</time>
      </li>)}</ol> : <EmptyState title="Aucune modification enregistrée" />}
    </Panel>
  </div>;
}
