import { CalendarCheck, CalendarX, Clock3, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, DataTable, EmptyState, Metric, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { formatMark } from "@university/mocks/attendance/attendanceModels";
import { studentAttendance, type StudentAbsence } from "@university/mocks/portals/studentPortal";
import { attendanceRate } from "@university/mocks/students/models";
import { PortalPage } from "../../../shared/PortalPage";
import { studentNavigation } from "../layouts/studentNavigation";
import { ProofBadge } from "../ProofBadge";
import { canJustify, plural, sessionLabel, studentYear } from "../studentRecords";
import { useStudent } from "../useStudent";

const proofsPath = studentNavigation.attendance.to + "/justificatifs";

function markLabel({ status, minutes, proofs }: StudentAbsence, studentId: string) {
  if (status === "absent" && proofs.some((proof) => proof.status === "approved")) return "Absence justifiée";
  return formatMark({ studentId, status, minutes });
}

export function AttendancePage() {
  const student = useStudent();
  const year = studentYear(student);
  const { stats, late, thresholds, entries } = studentAttendance(student.id, year);
  const rate = stats && attendanceRate(stats);
  const belowRate = rate !== null && rate < thresholds.minimumRate;
  const tooManyAbsences = stats !== null && stats.unjustified >= thresholds.maximumAbsences;
  const columns: Column<StudentAbsence>[] = [
    { id: "session", label: "Séance", render: ({ occurrence, exam }) => <div className="ui-item-copy student-cell">
      <strong>{occurrence.subject}</strong>
      <small>{exam && "Examen · "}{academicDate(occurrence.date)} · {occurrence.start}–{occurrence.end}</small></div> },
    { id: "mark", label: "Présence", render: (entry) => <div className="ui-inline">
      <span>{markLabel(entry, student.id)}</span>{entry.provisional && <Badge variant="warning">Provisoire</Badge>}</div> },
    { id: "proof", label: "Justificatif", render: (entry) => {
      const [latest] = entry.proofs;
      return <div className="ui-stack student-cell">
        {latest ? <div><ProofBadge status={latest.status} /></div> : !canJustify(entry) && "—"}
        {latest?.decision && <small>{latest.decision}</small>}
        {canJustify(entry) && <Link to={proofsPath + "?absence=" + encodeURIComponent(entry.occurrence.id)}
          aria-label={"Justifier l’absence : " + sessionLabel(entry.occurrence)}>{latest ? "Déposer à nouveau" : "Justifier"}</Link>}
      </div>;
    } },
  ];

  return <PortalPage title="Assiduité">
    {stats ? <section className="ui-metrics" aria-label="Indicateurs">
      <Metric label="Taux d’assiduité" value={rate === null ? "—" : rate + " %"} icon={ListChecks}
        tone={belowRate ? "danger" : "success"} note={belowRate ? "Sous le seuil" : "Seuil respecté"} />
      <Metric label="Séances" value={String(stats.classes)} icon={CalendarCheck} />
      <Metric label="Absences" value={String(stats.justified + stats.unjustified)} icon={CalendarX}
        tone={tooManyAbsences ? "danger" : undefined} note={stats.unjustified + " non " + (stats.unjustified > 1 ? "justifiées" : "justifiée")} />
      <Metric label="Retards" value={String(late)} icon={Clock3} />
    </section> : <Panel title="Taux d’assiduité">
      <EmptyState title="Aucun appel validé pour le moment" description="Le taux s’affichera après la validation d’un appel de cours." />
    </Panel>}
    <p className="ui-muted">Année {year}. Seuils de l’établissement : au moins {thresholds.minimumRate} % d’assiduité et moins de{" "}
      {plural(thresholds.maximumAbsences, "absence")} non {thresholds.maximumAbsences > 1 ? "justifiées" : "justifiée"}.
      Les indicateurs ne comptent que les appels de cours validés, hors examens.</p>
    <Panel title="Absences et retards" action={<Link to={proofsPath}>Mes justificatifs</Link>}>
      {entries.length ? <DataTable caption="Absences et retards" rows={entries} columns={columns} rowKey={({ occurrence }) => occurrence.id} />
        : <EmptyState title="Aucune absence ni aucun retard" />}
    </Panel>
  </PortalPage>;
}
