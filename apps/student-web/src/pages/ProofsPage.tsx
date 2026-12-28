import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, DataTable, EmptyState, PageHeader, Panel, type Column } from "@university/ui";
import { proofTypes } from "@university/mocks/attendance/attendanceModels";
import { studentAttendance, type StudentAbsence } from "@university/mocks/portals/studentPortal";
import { studentDate } from "@university/mocks/students/models";
import { studentNavigation } from "../layouts/studentNavigation";
import { ProofBadge } from "../ProofBadge";
import { ProofDialog } from "../ProofDialog";
import { canJustify, sessionLabel, studentProofs, studentYear } from "../studentRecords";
import { useStudent } from "../useStudent";

type ProofRow = ReturnType<typeof studentProofs>[number];

export function ProofsPage() {
  const student = useStudent();
  const [params, setParams] = useSearchParams();
  const { entries } = studentAttendance(student.id, studentYear(student));
  const candidates = entries.filter(canJustify);
  const proofs = studentProofs(student.id);
  const findCandidate = (id: string | null) => candidates.find(({ occurrence }) => occurrence.id === id);
  const requested = params.get("absence");
  const [deposit, setDeposit] = useState<{ initial?: StudentAbsence } | undefined>(() => {
    const initial = findCandidate(requested);
    return initial && { initial };
  });
  const [submitted, setSubmitted] = useState(false);

  function open(id: string | null) {
    setSubmitted(false);
    setDeposit({ initial: findCandidate(id) });
  }
  function close() {
    setDeposit(undefined);
    if (requested !== null) setParams((current) => { current.delete("absence"); return current; }, { replace: true });
  }

  const columns: Column<ProofRow>[] = [
    { id: "session", label: "Absence", render: ({ proof, occurrence }) => <div className="ui-item-copy student-cell">
      <strong>{occurrence?.subject ?? "Séance introuvable"}</strong>
      <small>{occurrence && studentDate.format(new Date(occurrence.date)) + " · " + occurrence.start + "–" + occurrence.end}</small>
      <small>Déposé le {new Date(proof.submittedAt).toLocaleDateString("fr-FR", { dateStyle: "medium" })}</small></div> },
    { id: "status", label: "Statut et décision", render: ({ proof, occurrence }) => {
      const entry = findCandidate(proof.occurrenceId);
      return <div className="ui-stack student-cell">
        <div><ProofBadge status={proof.status} /></div>
        {proof.decision && <span>{proof.decision}</span>}
        {occurrence && entry?.proofs[0]?.id === proof.id && <Button size="sm" variant="outline"
          aria-label={"Déposer à nouveau pour " + sessionLabel(occurrence)} onClick={() => open(proof.occurrenceId)}>Déposer à nouveau</Button>}
      </div>;
    } },
    { id: "reason", label: "Motif", render: ({ proof }) => <div className="ui-item-copy student-cell">
      <strong>{proofTypes[proof.type]}</strong><small>{proof.reason}</small>
      {proof.attachment && <a href={proof.attachment.content} download={proof.attachment.name}>{proof.attachment.name}</a>}</div> },
  ];

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Accueil", to: "/" }, studentNavigation.attendance, { label: "Justificatifs" }]} />
    <PageHeader title="Justificatifs d’absence" description="Déposez un justificatif et suivez la décision de l’administration."
      action={<Button onClick={() => open(requested)}>Déposer un justificatif</Button>} />
    {submitted && <Alert tone="success">Justificatif déposé. L’administration va l’examiner.</Alert>}
    {requested !== null && !deposit && !findCandidate(requested) && <Alert tone="danger">
      {entries.some(({ occurrence, status }) => occurrence.id === requested && status === "absent")
        ? "Un justificatif est déjà en attente ou accepté pour cette absence."
        : "Cette absence ne figure pas parmi vos absences à justifier."}
    </Alert>}
    <Panel title="Mes justificatifs">
      {proofs.length ? <DataTable caption="Mes justificatifs" rows={proofs} columns={columns} rowKey={({ proof }) => proof.id} />
        : <EmptyState title="Aucun justificatif déposé" />}
    </Panel>
    {deposit && <ProofDialog candidates={candidates} initial={deposit.initial} onClose={close}
      onSubmitted={() => { close(); setSubmitted(true); }} />}
  </div>;
}
