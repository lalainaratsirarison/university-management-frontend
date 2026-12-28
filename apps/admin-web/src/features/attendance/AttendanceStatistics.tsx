import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Breadcrumb, Button, DataTable, Dialog, EmptyState, Input, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { activeAcademicYear, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { field } from "../academic-structure/StructureEditor";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { attendanceRate, type Attendance } from "@university/mocks/students/models";
import { useAdmin } from "../../layouts/AdminLayout";
import { AttendanceLinks } from "./AttendanceNavigation";
import { attendanceMetrics, mockAttendance } from "@university/mocks/attendance/mockAttendance";

interface Row { studentId: string; name: string; program: string; stats: Attendance }

export function AttendanceStatistics({ alerts = false }: { alerts?: boolean }) {
  const { profile, canReviewAbsenceProofs, canReadStudents } = useAdmin();
  const actor = { id: profile.id, roles: profile.roles };
  const [data, setData] = useState(mockAttendance.list);
  const [year, setYear] = useState(activeAcademicYear() ?? mockAcademicYears.list()[0].id);
  const [query, setQuery] = useState("");
  const [configuring, setConfiguring] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const students = mockStudents.list();
  const metrics = attendanceMetrics(data, year);
  const rows: Row[] = [...metrics].flatMap(([studentId, stats]) => {
    const student = students.find(({ id }) => id === studentId);
    const program = student?.enrollments.find((row) => row.year === year)?.program ?? "—";
    const name = student?.name ?? studentId;
    if (alerts && (attendanceRate(stats) ?? 100) >= data.thresholds.minimumRate && stats.unjustified < data.thresholds.maximumAbsences) return [];
    return normalizeSearch([name, program, studentId].join(" ")).includes(normalizeSearch(query)) ? [{ studentId, name, program, stats }] : [];
  });
  const columns: Column<Row>[] = [
    { id: "student", label: "Étudiant", render: ({ name, studentId, program }) => <div className="ui-item-copy">
      <strong>{canReadStudents ? <Link to={"/etudiants/" + studentId}>{name}</Link> : name}</strong><small>{program}</small></div> },
    { id: "sessions", label: "Séances", render: ({ stats }) => stats.classes },
    { id: "rate", label: "Assiduité", render: ({ stats }) => (attendanceRate(stats) ?? "—") + " %" },
    { id: "unjustified", label: "Absences injustifiées", render: ({ stats }) => stats.unjustified },
    { id: "justified", label: "Absences justifiées", render: ({ stats }) => stats.justified },
  ];
  const title = alerts ? "Alertes et seuils d’assiduité" : "Statistiques d’assiduité";

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Présences", to: "/presences" }, { label: title }]} />
    <PageHeader title={title} description="Consultez les résultats issus des appels validés pour l’année choisie."
      action={alerts && canReviewAbsenceProofs && <Button onClick={() => { setError(""); setConfiguring(true); }}>Configurer les seuils</Button>} />
    <AttendanceLinks />
    {saved && <Alert tone="success">Seuils enregistrés.</Alert>}
    <Panel title={alerts ? "Étudiants sous les seuils" : "Indicateurs par étudiant"}>
      {alerts && <p>Assiduité inférieure à {data.thresholds.minimumRate} % ou au moins {data.thresholds.maximumAbsences} absence(s) injustifiée(s).</p>}
      <div className="admin-settings-fields">
        <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
          {mockAcademicYears.list().map(({ id }) => <option key={id}>{id}</option>)}
        </Select>
        <SearchInput label="Rechercher un étudiant" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {rows.length ? <DataTable key={year + query} caption={title} rows={rows} columns={columns} rowKey={({ studentId }) => studentId} />
        : <EmptyState title={alerts ? "Aucune alerte pour cette sélection" : "Aucun appel validé pour cette sélection"} />}
    </Panel>
    {configuring && <Dialog title="Configurer les seuils d’assiduité" open onClose={() => setConfiguring(false)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
          setData(mockAttendance.saveThresholds({ minimumRate: Number(field(form, "rate")), maximumAbsences: Number(field(form, "absences")) }, actor));
          setConfiguring(false); setSaved(true);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Input name="rate" label="Taux d’assiduité minimal (%)" type="number" min={0} max={100} required defaultValue={data.thresholds.minimumRate} />
        <Input name="absences" label="Seuil d’absences injustifiées" type="number" min={1} max={999} required defaultValue={data.thresholds.maximumAbsences} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setConfiguring(false)}>Annuler</Button>
          <Button type="submit">Enregistrer les seuils</Button></div>
      </form>
    </Dialog>}
  </div>;
}
