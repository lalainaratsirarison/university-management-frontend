import { Link } from "react-router-dom";
import { DataTable, EmptyState, type Column } from "@university/ui";
import type { Student } from "@university/mocks/students/models";

const columns: Column<Student>[] = [
  { id: "name", label: "Étudiant", render: (student) => <Link to={"/etudiants/" + student.id}>{student.name}</Link> },
  { id: "id", label: "Matricule", render: (student) => <code>{student.id}</code> },
];

export function StructureRoster({ students, baseline = 0 }: { students: readonly Student[]; baseline?: number }) {
  return <>
    {baseline > 0 && <p className="ui-muted">{baseline} places occupées dans les données de départ de la démonstration.</p>}
    {students.length ? <DataTable caption="Dossiers étudiants affectés" rows={students} columns={columns} rowKey={({ id }) => id} />
      : <EmptyState title="Aucun dossier étudiant affecté" />}
  </>;
}
