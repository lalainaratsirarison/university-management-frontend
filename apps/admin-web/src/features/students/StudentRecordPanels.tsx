import { CalendarDays, FileText, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { Badge, Button, DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { attendanceRate, enrolledLevel, studentDate, studentNumber, type Enrollment, type Student, type StudentDocument, type StudentGrade } from "@university/mocks/students/models";
import { EnrollmentStatusBadge } from "./StudentBadges";

const gradeColumns: Column<StudentGrade>[] = [
  { id: "course", label: "Unité d’enseignement", render: (entry) => <div className="ui-item-copy"><strong>{entry.course}</strong>
    <small className="ui-muted">{entry.code} · {entry.credits} ECTS</small></div> },
  { id: "weight", label: "Coeff.", render: (entry) => entry.weight },
  { id: "grade", label: "Note / 20", render: (entry) => <strong>{studentNumber.format(entry.grade)}</strong> },
  { id: "status", label: "Statut", render: (entry) => <Badge variant={entry.grade >= 10 ? "success" : "warning"}>{entry.grade >= 10 ? "Validée" : "Non validée"}</Badge> },
];

const enrollmentColumns: Column<Enrollment>[] = [
  { id: "year", label: "Année académique", render: (entry) => <strong>{entry.year}</strong> },
  { id: "program", label: "Formation", render: (entry) => <div className="ui-item-copy">
    <span>{entry.program}</span>{entry.curriculum && <small>Programme V{entry.curriculum.version}</small>}
  </div> },
  { id: "level", label: "Niveau", render: enrolledLevel },
  { id: "group", label: "Groupe", render: (entry) => entry.assignment ? entry.assignment.classId + " · " + entry.group : entry.group ?? "À attribuer" },
  { id: "date", label: "Date du dossier", render: (entry) => studentDate.format(new Date(entry.date)) },
  { id: "status", label: "Statut", render: (entry) => <EnrollmentStatusBadge status={entry.status} /> },
];

export function StudentContacts({ student, enrollment }: { student: Student; enrollment: Enrollment }) {
  const items = [
    { icon: Mail, label: "E-mail universitaire", value: student.email },
    { icon: Phone, label: "Téléphone", value: student.phone ?? "Non renseigné" },
    { icon: CalendarDays, label: "Date de naissance", value: student.birthDate ? studentDate.format(new Date(student.birthDate)) : "Non renseignée" },
    { icon: MapPin, label: "Ville de résidence", value: student.city || "Non renseignée" },
    { icon: UserRound, label: "Tuteur pédagogique", value: mockAcademicStructure.list().programs.find(({ id }) => id === enrollment.faculty)?.tutor || "À attribuer" },
  ];
  return <Panel title="Informations personnelles">
    <dl className="admin-student-contact-list">
      {items.map(({ icon: Icon, label, value }) => <div key={label}>
        <Icon size={18} aria-hidden="true" /><div><dt>{label}</dt><dd>{value}</dd></div>
      </div>)}
    </dl>
  </Panel>;
}

export function StudentEnrollments({ enrollments }: { enrollments: readonly Enrollment[] }) {
  return <Panel title="Historique des inscriptions">
    <DataTable caption="Historique des inscriptions de l’étudiant" columns={enrollmentColumns} rows={enrollments} rowKey={({ year }) => year} />
  </Panel>;
}

export function StudentGrades({ student, title = "Relevé de notes" }: { student: Student; title?: string }) {
  return <Panel title={title}>
    {student.grades.length ? <DataTable caption="Unités d’enseignement et notes" columns={gradeColumns} rows={student.grades}
      rowKey={({ code }) => code} /> : <EmptyState title="Aucune note disponible" description="Le dossier ne comporte encore aucune évaluation." />}
  </Panel>;
}

export function StudentAttendance({ attendance }: { attendance: Student["attendance"] }) {
  return <Panel title="Assiduité">
    {attendance ? <dl className="admin-student-attendance">
      <div><dt>Séances suivies</dt><dd>{attendance.classes - attendance.justified - attendance.unjustified} / {attendance.classes}</dd></div>
      <div><dt>Absences justifiées</dt><dd>{attendance.justified}</dd></div>
      <div><dt>Absences non justifiées</dt><dd>{attendance.unjustified}</dd></div>
      <div><dt>Taux d’assiduité</dt><dd>{attendanceRate(attendance) ?? "—"} %</dd></div>
    </dl> : <EmptyState title="Aucun relevé d’assiduité" description="Les séances suivies apparaîtront dans ce dossier." />}
  </Panel>;
}

export function StudentDocuments({ documents, onPreview, recent = false }: {
  documents: readonly StudentDocument[];
  onPreview: (document: StudentDocument) => void;
  recent?: boolean;
}) {
  return <Panel title={recent ? "Documents administratifs récents" : "Documents administratifs"}>
    {documents.length ? <ul className="admin-student-documents">
      {documents.map((document) => <li key={document.id}>
        <div className="ui-panel-header">
          <FileText size={21} aria-hidden="true" /><DocumentStatus document={document} />
        </div>
        <strong>{document.title}</strong><small className="ui-muted">{studentDate.format(new Date(document.date))}</small>
        <Button type="button" size="sm" variant="outline" aria-label={"Consulter " + document.title.toLocaleLowerCase("fr")}
          onClick={() => onPreview(document)}>Consulter</Button>
      </li>)}
    </ul> : <EmptyState title="Aucun document disponible" description="Aucune pièce n’est associée à ce dossier." />}
  </Panel>;
}

export function DocumentStatus({ document }: { document: StudentDocument }) {
  return <Badge variant={document.status === "verified" ? "success" : "warning"}>
    {document.status === "verified" ? "Vérifié" : "À vérifier"}
  </Badge>;
}
