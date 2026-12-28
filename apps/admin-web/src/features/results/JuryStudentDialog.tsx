import { useState } from "react";
import { Alert, Button, Dialog, Select, Textarea } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { mockResults } from "@university/mocks/results/mockResults";
import { SemesterBreakdown } from "./ResultTables";
import { decisions, type Decision, type Jury, type SemesterResult } from "@university/mocks/results/resultModels";

export function JuryStudentDialog({ jury, row, onClose, onSave }: { jury: Jury; row: SemesterResult; onClose: () => void; onSave: (jury: Jury) => void }) {
  const { profile, canValidateGrades } = useAdmin();
  const [error, setError] = useState("");
  return <Dialog open title={row.name + " · Dossier du semestre"} onClose={onClose}>
    <div className="ui-stack">
      <SemesterBreakdown row={row} sources />
      {row.suggested && <p>Décision proposée · {decisions[row.suggested]}</p>}
      {jury.status === "draft" && row.ready && canValidateGrades && <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          onSave(mockResults.saveDecision(jury.id, jury.revision, row.studentId, field(data, "decision") as Decision, field(data, "comment"), profile.id));
          onClose();
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Select label="Décision du jury" name="decision" defaultValue={row.decision ?? ""} required>
          {Object.entries(decisions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Select>
        <Textarea label="Observation ou motif" name="comment" maxLength={240} defaultValue={row.comment} helperText="Motif obligatoire si la décision diffère de la proposition." />
        {error && <Alert tone="danger">{error}</Alert>}
        <Button type="submit">Enregistrer la décision</Button>
      </form>}
    </div>
  </Dialog>;
}
