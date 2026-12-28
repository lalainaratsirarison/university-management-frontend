import { useState } from "react";
import { Link } from "react-router-dom";
import { useAdmin } from "../../layouts/AdminLayout";
import { Award, BadgeCheck, CalendarCheck, IdCard } from "lucide-react";
import { Alert, Avatar, Badge, Breadcrumb, Card, Dialog, PageHeader, Tabs } from "@university/ui";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { facultyForProgram, mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { attendanceMetrics, mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { formatMark, justified } from "@university/mocks/attendance/attendanceModels";
import { PublishedStudentGrades } from "../evaluations/PublishedStudentGrades";
import { StudentFinancePanel } from "../finance/StudentFinancePanel";
import { StudentDocumentsRegister } from "../documents/StudentDocumentsRegister";
import { publishedReports } from "@university/mocks/results/mockResults";
import { attendanceRate, enrolledLevel, gradeAverage, studentDate, studentNumber, type Student, type StudentDocument } from "@university/mocks/students/models";
import { StudentStatusBadge } from "./StudentBadges";
import { DocumentStatus, StudentAttendance, StudentContacts, StudentDocuments, StudentEnrollments, StudentGrades } from "./StudentRecordPanels";

export function StudentRecord({ student, returnTo, search, notice }: { student: Student; returnTo: string; search: string; notice?: string }) {
  const { canManageEnrollments, canReadAttendance, canReadEvaluations, canReadFinance } = useAdmin();
  const [document, setDocument] = useState<StudentDocument>();
  const enrollment = student.enrollments.find(({ year }) => year === activeAcademicYear()) ?? student.enrollments[0];
  if (!enrollment) return <StudentEnrollments enrollments={student.enrollments} />;
  const average = gradeAverage(student.grades);
  const calls = canReadAttendance ? mockAttendance.list() : undefined;
  const validatedAttendance = calls && attendanceMetrics(calls, enrollment.year).get(student.id);
  const attendance = validatedAttendance ?? student.attendance;
  const rate = attendance ? attendanceRate(attendance) : null;
  const records = calls?.sheets.flatMap((sheet) => {
    if (sheet.examPaperId || sheet.status !== "validated" || sheet.yearId !== enrollment.year) return [];
    const row = sheet.rows.find(({ studentId }) => studentId === student.id);
    return row ? [{ occurrence: sheet.occurrence, mark: justified(calls.proofs, sheet.occurrence.id, row) ? "Absence justifiée" : formatMark(row) }] : [];
  }) ?? [];
  const adminStatus = enrollment.status === "active" ? "À jour" : enrollment.status === "pending" ? "En attente" : "Suspendu";

  const tabs = [
    { id: "overview", label: "Vue d’ensemble", content: <div className="admin-student-overview">
      <StudentContacts student={student} enrollment={enrollment} />
      <div className="ui-dashboard">
        <StudentGrades student={student} title="Parcours académique et notes récentes" />
        <StudentDocuments documents={student.documents} onPreview={setDocument} recent />
      </div>
    </div> },
    { id: "enrollment", label: "Inscriptions", content: <StudentEnrollments enrollments={student.enrollments} /> },
    { id: "grades", label: "Relevé de notes", content: <div className="ui-stack">
      <PublishedStudentGrades studentId={student.id} yearId={enrollment.year} link={canReadEvaluations} />
      {canReadEvaluations && publishedReports(student.id).length > 0 &&
        <Link to={"/bulletins/releves/" + student.id}>Consulter le relevé des résultats publiés</Link>}
      <StudentGrades student={student} />
    </div> },
    { id: "attendance", label: "Assiduité", content: <div className="ui-stack">
      <StudentAttendance attendance={attendance} />
      {!!records.length && <ul className="admin-structure-list" aria-label="Séances validées de l’étudiant">{records.map(({ occurrence, mark }) =>
        <li key={occurrence.id}><Link to={"/presences/seances/" + occurrence.id}>{occurrence.subject}</Link>
          <span>{studentDate.format(new Date(occurrence.date))} · {mark}</span></li>)}</ul>}
    </div> },
    { id: "documents", label: "Documents administratifs", content: <div className="ui-stack">
      <StudentDocumentsRegister studentId={student.id} enrollmentYear={student.status !== "suspended"
        && (enrollment.status === "active" || enrollment.status === "completed") ? enrollment.year : undefined} />
      <StudentDocuments documents={student.documents} onPreview={setDocument} />
    </div> },
    ...(canReadFinance ? [{ id: "finance", label: "Situation financière", content: <StudentFinancePanel studentId={student.id} /> }] : []),
  ];

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Étudiants", to: returnTo }, { label: student.name }]} />
    {notice && <Alert tone="success">{notice}</Alert>}
    <Card className="admin-student-record-header">
      <Avatar name={student.name} />
      <PageHeader title={student.name} description={enrollment.program + " · " + enrolledLevel(enrollment)}
        context={<div className="ui-inline">
          <span className="ui-inline admin-student-number"><IdCard size={17} aria-hidden="true" /> {student.id}</span>
          <StudentStatusBadge status={student.status} />
          {student.scholarship && <Badge variant="warning">Bourse</Badge>}
        </div>} />
      <div className="ui-inline admin-student-record-actions">
        {canManageEnrollments && <Link className="ui-button ui-button--outline"
          to={"/etudiants/" + student.id + "/modifier" + search}>Modifier le dossier</Link>}
        {canManageEnrollments && student.status !== "suspended" && <Link className="ui-button ui-button--secondary"
          to={"/inscriptions-annuelles?etudiant=" + student.id}>Inscription annuelle</Link>}
        <Link className="ui-button ui-button--outline" to={"/historique-academique?etudiant=" + student.id}>Historique académique</Link>
      </div>
    </Card>
    <section className="ui-metrics admin-student-record-metrics" aria-label="Indicateurs du dossier étudiant">
      <ConfigurationMetric label="Moyenne du semestre" value={average === null ? "—" : studentNumber.format(average) + " / 20"}
        icon={Award} tone="ink" />
      <ConfigurationMetric label="Crédits ECTS validés" value={student.credits + " / 180"} icon={BadgeCheck} />
      <ConfigurationMetric label="Taux d’assiduité" value={rate === null ? "—" : rate + " %"} icon={CalendarCheck} />
      <ConfigurationMetric label="Situation administrative" value={adminStatus} detail={[facultyForProgram(mockAcademicStructure.list(), enrollment.faculty)?.label, enrollment.year].filter(Boolean).join(" · ")}
        icon={IdCard} tone="coral" />
    </section>
    <div className="admin-student-tabs">
      <Tabs label="Dossier étudiant" tabs={tabs} />
    </div>
    <Dialog title={document?.title ?? "Document administratif"} open={Boolean(document)} onClose={() => setDocument(undefined)}>
      {document && <div className="ui-stack">
        <div className="ui-inline"><Badge>Document simulé</Badge><DocumentStatus document={document} /></div>
        <p>{document.description}</p>
        <dl className="admin-record-values">
          <div><dt>Étudiant</dt><dd>{student.name}</dd></div>
          <div><dt>Matricule</dt><dd>{student.id}</dd></div>
          <div><dt>Date</dt><dd>{studentDate.format(new Date(document.date))}</dd></div>
        </dl>
      </div>}
    </Dialog>
  </div>;
}
