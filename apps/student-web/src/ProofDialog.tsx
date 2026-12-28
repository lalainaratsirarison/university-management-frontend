import { useState, type FormEvent } from "react";
import { Alert, Button, Dialog, FileInput, Select, Textarea } from "@university/ui";
import { proofTypes, type AbsenceProof } from "@university/mocks/attendance/attendanceModels";
import { readProofFile } from "@university/mocks/attendance/ProofAttachment";
import { submitStudentProof, type StudentAbsence } from "@university/mocks/portals/studentPortal";
import { field } from "../../shared/formField";
import { usePortalSession } from "../../shared/session/PortalSession";
import { sessionLabel } from "./studentRecords";
import { useStudent } from "./useStudent";

function failureMessage(failure: unknown) {
  if (failure instanceof DOMException && failure.name === "QuotaExceededError") {
    return "L’espace de stockage du navigateur est plein. Choisissez une pièce plus légère ou déposez le motif seul.";
  }
  return failure instanceof Error ? failure.message : "Le justificatif n’a pas pu être déposé.";
}

export function ProofDialog({ candidates, initial, onClose, onSubmitted }: {
  candidates: readonly StudentAbsence[];
  initial?: StudentAbsence;
  onClose: () => void;
  onSubmitted: () => void;
}) {
  const student = useStudent();
  const { accountId } = usePortalSession();
  const [chosen, setChosen] = useState(initial);
  const [file, setFile] = useState<File>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const current = candidates.find(({ occurrence }) => occurrence.id === chosen?.occurrence.id);
  // L’absence choisie reste affichée si un autre portail la modifie : la sélection ne change pas sans prévenir.
  const options = chosen && !current ? [chosen, ...candidates] : candidates;
  const refusal = current?.proofs[0]?.decision;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !accountId) return;
    const form = new FormData(event.currentTarget);
    setSaving(true);
    setError("");
    try {
      const attachment = file && await readProofFile(file);
      submitStudentProof(student.id, accountId, { occurrenceId: field(form, "absence"), attachment,
        type: field(form, "type") as AbsenceProof["type"], reason: field(form, "reason") });
      onSubmitted();
    } catch (failure) {
      setError(failureMessage(failure));
    } finally {
      setSaving(false);
    }
  }

  return <Dialog title="Déposer un justificatif" open onClose={() => { if (!saving) onClose(); }}>
    <form className="ui-form" onSubmit={(event) => { void submit(event); }}>
      <Select label="Absence concernée" name="absence" required value={chosen?.occurrence.id ?? ""}
        onChange={(event) => {
          setChosen(options.find(({ occurrence }) => occurrence.id === event.target.value));
          setError("");
        }}>
        <option value="">{options.length ? "Choisir une absence" : "Aucune absence à justifier"}</option>
        {options.map(({ occurrence, exam }) => <option key={occurrence.id} value={occurrence.id}>
          {(exam ? "Examen · " : "") + sessionLabel(occurrence)}
        </option>)}
      </Select>
      {refusal && <Alert>Dernier refus : {refusal}</Alert>}
      <Select label="Type de justificatif" name="type">
        {Object.entries(proofTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
      <Textarea label="Motif" name="reason" rows={3} maxLength={400} required />
      <FileInput label="Pièce justificative" accept="application/pdf,image/png,image/jpeg"
        helperText="Facultatif · PDF, PNG ou JPEG · 512 Ko maximum" onChange={(event) => setFile(event.target.files?.[0])} />
      {error ? <Alert tone="danger">{error}</Alert>
        : chosen && !current && <Alert tone="danger">Cette absence n’est plus à justifier.</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" disabled={saving} onClick={onClose}>Annuler</Button>
        <Button type="submit" disabled={!options.length} isLoading={saving}>Déposer le justificatif</Button></div>
    </form>
  </Dialog>;
}
