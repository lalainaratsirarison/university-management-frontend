import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, Dialog, Input } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { mockResults } from "@university/mocks/results/mockResults";
import { ResultRuleFields } from "./ResultRuleFields";
import type { Jury } from "@university/mocks/results/resultModels";

const labels = {
  calculate: "Recalculer les résultats", validate: "Valider le jury", reopen: "Renvoyer en préparation",
  publish: "Publier les résultats", revise: "Préparer une nouvelle version",
} as const;

export function JuryActions({ jury, onChange }: { jury: Jury; onChange: (jury: Jury) => void }) {
  const { profile, canValidateGrades, canPublishGrades } = useAdmin();
  const navigate = useNavigate();
  const [operation, setOperation] = useState<keyof typeof labels>();
  const [rule, setRule] = useState(jury.rule);
  const [error, setError] = useState("");
  const { juries } = mockResults.list();
  const latest = juries.find((item) => item.scope.id === jury.scope.id)?.id === jury.id;
  const actions: (keyof typeof labels)[] = [];
  if (jury.status === "draft" && canValidateGrades) actions.push("calculate", "validate");
  if (jury.status === "validated" && canValidateGrades) actions.push("reopen");
  if (jury.status === "validated" && canPublishGrades) actions.push("publish");
  if (jury.status === "published" && latest && canValidateGrades) actions.push("revise");

  return <>
    <div className="ui-inline">{actions.map((action) => <Button key={action} variant={action === "reopen" ? "outline" : "primary"}
      disabled={action === "validate" && jury.rows.some((row) => !row.ready)} onClick={() => { setOperation(action); setError(""); setRule(jury.rule); }}>{labels[action]}</Button>)}</div>
    {operation && <Dialog open title={labels[operation]} onClose={() => setOperation(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const input = field(new FormData(event.currentTarget), "input");
        try {
          if (operation === "revise") {
            const next = mockResults.prepare(jury.scope.id, rule, profile.id, input, jury);
            navigate("/jurys/" + next.id);
          } else if (operation === "calculate") onChange(mockResults.recalculate(jury.id, jury.revision, rule, profile.id));
          else {
            const next = operation === "validate" ? "validated" : operation === "reopen" ? "draft" : "published";
            onChange(mockResults.transition(jury.id, jury.revision, next, profile.id, input));
          }
          setOperation(undefined);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        {(operation === "calculate" || operation === "revise") && <ResultRuleFields rule={rule} onChange={setRule} />}
        {operation === "calculate" && <p>Les décisions saisies seront réinitialisées à partir du nouveau calcul.</p>}
        {operation === "validate" && <Input label="Membres du jury" name="input" required maxLength={240} defaultValue={jury.members} />}
        {(operation === "reopen" || operation === "revise") && <Input label="Motif" name="input" required maxLength={240} />}
        {operation === "publish" && <p>Les décisions de cette version pourront alimenter les bulletins de la promotion.</p>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setOperation(undefined)}>Annuler</Button><Button type="submit">Confirmer</Button></div>
      </form>
    </Dialog>}
  </>;
}
