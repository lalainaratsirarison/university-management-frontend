import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, Input, PageHeader, Panel, SearchInput, type Column } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { EvaluationHistory } from "../../features/evaluations/EvaluationHistory";
import { EvaluationWorkflow } from "../../features/evaluations/EvaluationWorkflow";
import { GradeFields } from "../../features/evaluations/GradeFields";
import { GradeImportDialog } from "../../features/evaluations/GradeImportDialog";
import { evaluationStatuses, isReleased, scoreFormat, scoreLabel, type Evaluation, type GradeInput, type GradeRow } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function EvaluationGradesPage() {
  const { id } = useParams();
  return <EvaluationGrades key={id} id={id ?? ""} />;
}

function EvaluationGrades({ id }: { id: string }) {
  const { profile, canEditEvaluations, canOverrideGrades, canReadStudents } = useAdmin();
  const [item, setItem] = useState(() => mockEvaluations.list().find((entry) => entry.id === id));
  const [draft, setDraft] = useState<Record<string, GradeInput>>({});
  const [query, setQuery] = useState("");
  const [importing, setImporting] = useState(false);
  const [correcting, setCorrecting] = useState<GradeRow>();
  const [error, setError] = useState("");
  const [correctionError, setCorrectionError] = useState("");
  const [message, setMessage] = useState("");
  if (!item) return <EmptyState title="Évaluation introuvable" action={<Link to="/evaluations">Voir les évaluations</Link>} />;
  if (!item.rows.length) return <EmptyState title="La saisie n’est pas ouverte" action={<Link to={"/evaluations/" + id}>Voir l’évaluation</Link>} />;
  const editable = canEditEvaluations && item.status === "entry";
  const correctable = canOverrideGrades && isReleased(item);
  const dirty = Object.keys(draft).length > 0;
  const visible = item.rows.filter((row) => normalizeSearch(row.name + " " + row.studentId).includes(normalizeSearch(query)));
  const complete = item.rows.filter((row) => (draft[row.studentId] ?? row).status !== "pending").length;
  const maximum = item.maxScore;
  function refresh(next: Evaluation, text: string) { setItem(next); setDraft({}); setError(""); setMessage(text); }

  const columns: Column<GradeRow>[] = [
    { id: "student", label: "Étudiant", render: (row) => <div className="ui-item-copy"><strong>
      {canReadStudents ? <Link to={"/etudiants/" + row.studentId}>{row.name}</Link> : row.name}</strong><small>{row.studentId}</small></div> },
    { id: "grade", label: "Résultat", render: (row) => editable ?
      <GradeFields name={row.name} maximum={maximum} row={draft[row.studentId] ?? row} allowPending
        onChange={(next) => { setError(""); setDraft((previous) => ({ ...previous, [row.studentId]: next })); }} /> :
      <div className="ui-item-copy"><strong>{scoreLabel(row, maximum)}</strong>
        {row.normalizedScore !== null && <small>{scoreFormat.format(row.normalizedScore)} / 20</small>}
        {row.comment && <small>{row.comment}</small>}
      </div> },
  ];
  if (correctable) columns.push({ id: "action", label: "Action", render: (row) =>
    <Button variant="outline" size="sm" aria-label={"Corriger la note de " + row.name}
      onClick={() => { setCorrectionError(""); setCorrecting(row); }}>Corriger</Button> });

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Évaluations", to: "/evaluations" }, { label: item.title, to: "/evaluations/" + id }, { label: "Notes" }]} />
    <PageHeader title={"Feuille de notes · " + item.title}
      description={[academicDate(item.date), "Barème / " + maximum, item.yearId, item.period].join(" · ")}
      context={<Badge variant={isReleased(item) ? "success" : "default"}>{evaluationStatuses[item.status]}</Badge>} />
    {message && <Alert tone="success">{message}</Alert>}
    {error && <Alert tone="danger">{error}</Alert>}
    <Panel title="Résultats individuels" action={<Badge>{complete} / {item.rows.length} renseigné(s)</Badge>}>
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un étudiant" value={query} onChange={(event) => setQuery(event.target.value)} />
        {editable && <div className="ui-inline">
          <Button variant="outline" disabled={dirty} onClick={() => setImporting(true)}>Importer un CSV</Button>
          {dirty && <Button variant="ghost" onClick={() => { setDraft({}); setError(""); }}>Annuler les modifications</Button>}
          <Button disabled={!dirty} onClick={() => {
            try { refresh(mockEvaluations.saveGrades(id, item.revision, Object.values(draft), profile.id), "Notes enregistrées."); }
            catch (failure) { setError((failure as Error).message); }
          }}>Enregistrer les notes</Button>
        </div>}
      </div>
      {dirty && <p className="ui-muted">Enregistrez les modifications avant de vérifier ou d’importer des notes.</p>}
      {visible.length ? <DataTable key={query} caption="Feuille de notes" rows={visible} columns={columns} rowKey={({ studentId }) => studentId} />
        : <EmptyState title="Aucun étudiant trouvé" />}
      <EvaluationWorkflow item={item} unsaved={dirty} onChange={refresh} />
    </Panel>
    <EvaluationHistory item={item} />
    {importing && <GradeImportDialog item={item} onClose={() => setImporting(false)} onImport={(rows, rejected) => {
      const next = mockEvaluations.saveGrades(id, item.revision, rows, profile.id, true);
      refresh(next, rows.length + " ligne(s) traitée(s) · " + rejected + " rejet(s).");
      setImporting(false);
    }} />}
    {correcting && <Dialog title={"Corriger la note de " + correcting.name} open onClose={() => setCorrecting(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        try {
          refresh(mockEvaluations.correct(id, item.revision, correcting, field(new FormData(event.currentTarget), "reason"), profile.id),
            "Correction enregistrée dans le journal.");
          setCorrecting(undefined);
        } catch (failure) { setCorrectionError((failure as Error).message); }
      }}>
        <GradeFields name={correcting.name} maximum={maximum} row={correcting} onChange={(next) => setCorrecting({ ...correcting, ...next })} />
        <Input label="Motif de la correction" name="reason" maxLength={200} required />
        {correctionError && <Alert tone="danger">{correctionError}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setCorrecting(undefined)}>Annuler</Button>
          <Button type="submit">Enregistrer la correction</Button></div>
      </form>
    </Dialog>}
  </div>;
}
