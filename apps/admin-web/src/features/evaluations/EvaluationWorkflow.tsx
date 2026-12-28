import { useState } from "react";
import { Alert, Button, Dialog, Input } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { useAdmin } from "../../layouts/AdminLayout";
import { evaluationTransitions, type Evaluation, type EvaluationStatus } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";

const actions: Record<EvaluationStatus, string> = {
  draft: "Brouillon", entry: "Ouvrir la saisie", review: "Soumettre à vérification", validated: "Valider les notes",
  published: "Publier les notes", locked: "Verrouiller les notes", cancelled: "Annuler l’évaluation",
};

export function EvaluationWorkflow({ item, unsaved, onChange }: {
  item: Evaluation; unsaved?: boolean; onChange: (item: Evaluation, message: string) => void;
}) {
  const { profile, canEditEvaluations, canValidateGrades, canPublishGrades } = useAdmin();
  const [selected, setSelected] = useState<EvaluationStatus>();
  const [error, setError] = useState("");
  const allowed: readonly EvaluationStatus[] = evaluationTransitions[item.status];
  const options = allowed.filter((next) => {
    if (next === "entry") return item.status === "draft" ? canEditEvaluations : canValidateGrades;
    if (next === "review" || next === "cancelled") return canEditEvaluations;
    if (next === "validated") return canValidateGrades;
    return canPublishGrades;
  });
  const label = (status: EvaluationStatus) => status === "entry" && item.status !== "draft" ? "Renvoyer en saisie" : actions[status];
  const reasonRequired = selected === "cancelled" || (selected === "entry" && item.status !== "draft");
  return <>
    <div className="ui-inline">{options.map((status) => <Button key={status} variant={status === "cancelled" ? "outline" : "primary"}
      disabled={unsaved} onClick={() => { setError(""); setSelected(status); }}>{label(status)}</Button>)}</div>
    {selected && <Dialog title={label(selected)} open onClose={() => setSelected(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        try {
          onChange(mockEvaluations.transition(item.id, item.revision, selected, profile.id, field(new FormData(event.currentTarget), "reason")),
            selected === "published" ? "Notes publiées." : selected === "locked" ? "Notes verrouillées." : "État de l’évaluation mis à jour.");
          setSelected(undefined);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        {reasonRequired ? <Input label="Motif" name="reason" maxLength={200} required /> :
          <p>{selected === "entry" ? "La feuille de notes sera créée à partir des inscriptions du public sélectionné." :
            "Le changement d’état sera enregistré dans le journal de l’évaluation."}</p>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setSelected(undefined)}>Revenir à l’évaluation</Button>
          <Button type="submit" variant={selected === "cancelled" ? "danger" : "primary"}>Confirmer</Button></div>
      </form>
    </Dialog>}
  </>;
}
