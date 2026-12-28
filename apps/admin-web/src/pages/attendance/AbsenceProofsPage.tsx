import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, FileInput, PageHeader, Panel, Select, Textarea, type Column } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { AttendanceLinks } from "../../features/attendance/AttendanceNavigation";
import { proofStatuses, proofTypes, type AbsenceProof, type Attachment } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { readProofFile } from "@university/mocks/attendance/ProofAttachment";
import { useAdmin } from "../../layouts/AdminLayout";

export function AbsenceProofsPage() {
  const { profile, canEditAttendance, canReviewAbsenceProofs, canReadStudents, canReadExams } = useAdmin();
  const actor = { id: profile.id, roles: profile.roles };
  const [data, setData] = useState(mockAttendance.list);
  const [status, setStatus] = useState("");
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<AbsenceProof>();
  const [file, setFile] = useState<File>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const candidates = data.sheets.filter(({ status }) => status === "closed" || status === "validated")
    .flatMap((sheet) => sheet.rows.filter(({ status }) => status === "absent").map((row) => ({ sheet, row })))
    .filter(({ sheet, row }) => !data.proofs.some(({ occurrenceId, studentId, status }) => occurrenceId === sheet.occurrence.id
      && studentId === row.studentId && status !== "rejected"));
  const sheetOf = (proof: AbsenceProof) => data.sheets.find(({ occurrence }) => occurrence.id === proof.occurrenceId);
  const nameOf = (proof: AbsenceProof) => sheetOf(proof)?.rows.find(({ studentId }) => studentId === proof.studentId)?.name ?? proof.studentId;
  const rows = data.proofs.filter((entry) => !status || status === entry.status);
  const columns: Column<AbsenceProof>[] = [
    { id: "student", label: "Étudiant", render: (entry) => canReadStudents ? <Link to={"/etudiants/" + entry.studentId}>{nameOf(entry)}</Link> : nameOf(entry) },
    { id: "course", label: "Séance", render: (entry) => {
      const sheet = sheetOf(entry);
      return sheet && <div className="ui-item-copy">{sheet.examPaperId
        ? canReadExams ? <Link to={"/examens/epreuves/" + sheet.examPaperId + "/emargement"}>{sheet.occurrence.subject}</Link> : sheet.occurrence.subject
        : <Link to={"/presences/seances/" + entry.occurrenceId}>{sheet.occurrence.subject}</Link>}
        <small>{academicDate(sheet.occurrence.date)}</small></div>;
    } },
    { id: "type", label: "Type", render: ({ type }) => proofTypes[type] },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "approved" ? "success" : status === "rejected" ? "danger" : "warning"}>
      {proofStatuses[status]}
    </Badge> },
    { id: "detail", label: "Action", render: (entry) => <Button variant="outline" size="sm"
      aria-label={"Consulter le justificatif de " + nameOf(entry)} onClick={() => { setError(""); setSelected(entry); }}>Consulter</Button> },
  ];
  const resetCreate = () => { setFile(undefined); setCreating(false); setError(""); };

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Présences", to: "/presences" }, { label: "Justificatifs" }]} />
    <PageHeader title="Justificatifs d’absence" description="Enregistrez les justificatifs et rendez une décision motivée."
      action={canEditAttendance && <Button onClick={() => { setError(""); setCreating(true); }}>Nouveau justificatif</Button>} />
    <AttendanceLinks />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Justificatifs enregistrés">
      <Select label="Statut du justificatif" value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="">Tous les statuts</option>
        {Object.entries(proofStatuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
      {rows.length ? <DataTable key={status} caption="Justificatifs d’absence" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucun justificatif pour cette sélection" />}
    </Panel>
    {creating && <Dialog title="Nouveau justificatif" open onClose={() => { if (!saving) resetCreate(); }}>
      <form className="ui-form" onSubmit={async (event) => {
        event.preventDefault();
        if (saving) return;
        const form = new FormData(event.currentTarget);
        const [occurrenceId, studentId] = field(form, "absence").split("|");
        setSaving(true); setError("");
        try {
          const attachment: Attachment | undefined = file ? await readProofFile(file) : undefined;
          setData(mockAttendance.submitProof({ occurrenceId, studentId, reason: field(form, "reason"),
            type: field(form, "type") as AbsenceProof["type"], attachment }, actor));
          resetCreate(); setMessage("Justificatif enregistré.");
        } catch (failure) { setError((failure as Error).message); }
        finally { setSaving(false); }
      }}>
        <Select label="Absence concernée" name="absence" defaultValue="" required disabled={saving}>
          <option value="">{candidates.length ? "Choisir une absence" : "Aucune absence à justifier"}</option>
          {candidates.map(({ sheet, row }) => <option key={sheet.occurrence.id + "|" + row.studentId}
            value={sheet.occurrence.id + "|" + row.studentId}>
            {row.name} · {sheet.occurrence.subject} · {academicDate(sheet.occurrence.date)}
          </option>)}
        </Select>
        <Select label="Type de justificatif" name="type" disabled={saving}>
          {Object.entries(proofTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Textarea label="Motif" name="reason" rows={3} maxLength={400} required disabled={saving} />
        <FileInput label="Pièce justificative" accept="application/pdf,image/png,image/jpeg" disabled={saving}
          onChange={(event) => setFile(event.target.files?.[0])} />
        <small className="ui-muted">{file?.name ?? "PDF, PNG ou JPEG · 512 Ko maximum"}</small>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" disabled={saving} onClick={resetCreate}>Annuler</Button>
          <Button type="submit" disabled={!candidates.length} isLoading={saving}>Enregistrer le justificatif</Button></div>
      </form>
    </Dialog>}
    {selected && <Dialog title={"Justificatif · " + nameOf(selected)} open onClose={() => setSelected(undefined)}>
      <p>{selected.reason}</p>
      {selected.attachment && <p><a href={selected.attachment.content} download={selected.attachment.name}>Télécharger {selected.attachment.name}</a></p>}
      {selected.decision && <p>{proofStatuses[selected.status]} · {selected.decision}</p>}
      {canReviewAbsenceProofs && selected.status === "pending" ? <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        const decision = submitter?.value === "approved" ? "approved" : "rejected";
        try {
          setData(mockAttendance.reviewProof(selected.id, decision, field(new FormData(event.currentTarget), "decision"), actor));
          setSelected(undefined); setMessage(decision === "approved" ? "Justificatif accepté." : "Justificatif refusé.");
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Textarea label="Motif de la décision" name="decision" required maxLength={400} rows={3} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button type="submit" variant="outline" value="rejected">Refuser le justificatif</Button>
          <Button type="submit" value="approved">Accepter le justificatif</Button></div>
      </form> : <Button variant="outline" onClick={() => setSelected(undefined)}>Fermer</Button>}
    </Dialog>}
  </div>;
}
