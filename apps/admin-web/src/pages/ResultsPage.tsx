import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, PageHeader, Panel, Select } from "@university/ui";
import { calculateSemester, semesterScopes } from "@university/mocks/results/calculateSemester";
import { mockResults } from "@university/mocks/results/mockResults";
import { ResultRuleFields } from "../features/results/ResultRuleFields";
import { ResultsNavigation } from "../features/results/ResultsNavigation";
import { SemesterTable } from "../features/results/ResultTables";
import { defaultRule } from "@university/mocks/results/resultModels";
import { useAdmin } from "../layouts/AdminLayout";

export function ResultsPage() {
  const { profile, canValidateGrades } = useAdmin();
  const navigate = useNavigate();
  const scopes = semesterScopes();
  const [selected, setSelected] = useState(scopes[0]?.id ?? "");
  const [rule, setRule] = useState(defaultRule);
  const [error, setError] = useState("");
  const scope = scopes.find(({ id }) => id === selected);
  const jury = mockResults.list().juries.find((entry) => entry.scope.id === selected);
  const rows = scope ? (jury?.rows ?? calculateSemester(selected, rule).rows) : [];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Résultats" }]} />
    <PageHeader title="Résultats semestriels" description="Préparez les moyennes, les crédits et les décisions de chaque promotion à partir des notes publiées."
      action={<Link className="ui-button ui-button--outline" to="/notes/publiees">Notes publiées par évaluation</Link>} />
    <ResultsNavigation />
    {scopes.length ? <Panel title="Préparation par promotion">
      <div className="admin-settings-fields">
        <Select label="Promotion et semestre" value={selected} onChange={(event) => { setSelected(event.target.value); setError(""); }}>
          {scopes.map((entry) => <option key={entry.id} value={entry.id}>{entry.program} · {entry.level} · {entry.cohort} · {entry.period} · {entry.year} · Programme V{entry.version}</option>)}
        </Select>
        {!jury && <ResultRuleFields rule={rule} onChange={setRule} />}
      </div>
      {error && <Alert tone="danger">{error}</Alert>}
      {jury ? <Link className="ui-button ui-button--primary" to={"/jurys/" + jury.id}>Ouvrir le jury · V{jury.version}</Link> :
        canValidateGrades && <Button onClick={() => {
          try {
            const prepared = mockResults.prepare(selected, rule, profile.id);
            navigate("/jurys/" + prepared.id);
          } catch (failure) { setError((failure as Error).message); }
        }}>Préparer la délibération</Button>}
    </Panel> : <EmptyState title="Aucune promotion avec un programme et des inscriptions pour ce semestre" />}
    {!!rows.length && <Panel title={jury ? "Dernière version de la délibération" : "Aperçu du calcul"}>
      {!jury && <p>Règles de démonstration · {rows.filter(({ ready }) => !ready).length} dossier(s) incomplet(s)</p>}
      <SemesterTable key={selected} rows={rows} />
    </Panel>}
  </div>;
}
