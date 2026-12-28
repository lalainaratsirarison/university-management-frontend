import { Link } from "react-router-dom";
import { Badge, DataTable, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { activeCandidates, paperStatuses, sessionStatuses, type ExamPaper, type ExamSession } from "@university/mocks/exams/examModels";

export function sessionDates(start: string, end: string) {
  return academicDate(start) + " – " + academicDate(end);
}

export function SessionTable({ rows }: { rows: ExamSession[] }) {
  const columns: Column<ExamSession>[] = [
    { id: "label", label: "Session", render: ({ id, code, label }) => <div className="ui-item-copy"><Link to={"/examens/sessions/" + id}>{label}</Link><small>{code}</small></div> },
    { id: "type", label: "Type", render: ({ typeLabel }) => typeLabel },
    { id: "date", label: "Période", render: ({ yearId, start, end }) => <div className="ui-item-copy"><strong>{sessionDates(start, end)}</strong><small>{yearId}</small></div> },
    { id: "status", label: "Statut", render: ({ status }) => <Badge>{sessionStatuses[status]}</Badge> },
  ];
  return <DataTable columns={columns} rows={rows} caption="Sessions d’examen" rowKey={({ id }) => id} />;
}

export function PapersTable({ rows }: { rows: ExamPaper[] }) {
  const columns: Column<ExamPaper>[] = [
    { id: "paper", label: "Épreuve", render: ({ id, label, subject }) => <div className="ui-item-copy"><Link to={"/examens/epreuves/" + id}>{label}</Link><small>{subject}</small></div> },
    { id: "time", label: "Créneau", render: ({ date, start, end }) => <div className="ui-item-copy"><strong>{academicDate(date)}</strong><small>{start} – {end}</small></div> },
    { id: "size", label: "Candidats", render: (paper) => activeCandidates(paper).length },
    { id: "rooms", label: "Salles", render: ({ rooms }) => rooms.map(({ label }) => label).join(", ") || "—" },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "published" ? "success" : "default"}>{paperStatuses[status]}</Badge> },
  ];
  return <DataTable columns={columns} rows={rows} caption="Épreuves" rowKey={({ id }) => id} />;
}
