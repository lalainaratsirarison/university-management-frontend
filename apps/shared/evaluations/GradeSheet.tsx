import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, FilterBar, Input, PageHeader, Panel, SearchInput, type Column } from "@university/ui";
import type { Account } from "@university/mocks/accounts/models";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { EntryBar } from "../EntryBar";
import { EvaluationHistory } from "./EvaluationHistory";
import { EvaluationWorkflow, type GradeAccess, type GradeOperations } from "./EvaluationWorkflow";
import { GradeFields } from "./GradeFields";
import { GradeImportDialog } from "./GradeImportDialog";
import { evaluationStatuses, isReleased, scoreFormat, scoreLabel, type Evaluation, type GradeInput, type GradeRow } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { normalizeSearch } from "@university/mocks/roles/models";
import { field } from "../formField";
import { useStorageChange } from "../useStorageChange";

export function GradeSheet({ id, access, accounts, operations = mockEvaluations, studentLink, detailLink }: {
  id: string;
  access: GradeAccess;
  accounts: readonly Account[];
  operations?: GradeOperations;
  studentLink?: (id: string) => string;
  detailLink?: (id: string) => string;
}) {
  const { actorId, canEdit, canCorrect } = access;
  const [item, setItem] = useState(() => mockEvaluations.list().find((entry) => entry.id === id));
  const [draft, setDraft] = useState<Record<string, GradeInput>>({});
  const [query, setQuery] = useState("");
  const [importing, setImporting] = useState(false);
  const [correcting, setCorrecting] = useState<GradeRow>();
  const [stale, setStale] = useState(false);
  const [error, setError] = useState("");
  const [correctionError, setCorrectionError] = useState("");
  const [message, setMessage] = useState("");
  const dirty = Object.keys(draft).length > 0;
  const latest = () => mockEvaluations.list().find((entry) => entry.id === id);
  useStorageChange(() => {
    const current = latest();
    // Une fenêtre ouverte est une saisie en cours : elle garde la version sur laquelle elle a été préparée.
    if (!dirty && !importing && !correcting) setItem(current);
    else if (current?.revision !== item?.revision) setStale(true);
  });
  function closeDialog() {
    setImporting(false); setCorrecting(undefined);
    if (!dirty) { setItem(latest()); setStale(false); }
  }
  if (!item) return <EmptyState title="Évaluation introuvable" action={<Link to="/evaluations">Voir les évaluations</Link>} />;
  if (!item.rows.length) return <EmptyState title="La saisie n’est pas ouverte" action={detailLink
    ? <Link to={detailLink(id)}>Voir l’évaluation</Link>
    : <EvaluationWorkflow item={item} access={access} operations={operations} onChange={refresh} />} />;
  const editable = canEdit && item.status === "entry";
  const correctable = canCorrect && isReleased(item);
  const visible = item.rows.filter((row) => normalizeSearch(row.name + " " + row.studentId).includes(normalizeSearch(query)));
  const complete = item.rows.filter((row) => (draft[row.studentId] ?? row).status !== "pending").length;
  const maximum = item.maxScore;
  function refresh(next: Evaluation, text: string) { setItem(next); setDraft({}); setStale(false); setError(""); setMessage(text); }

  const columns: Column<GradeRow>[] = [
    { id: "student", label: "Étudiant", render: (row) => <div className="ui-item-copy"><strong>
      {studentLink ? <Link to={studentLink(row.studentId)}>{row.name}</Link> : row.name}</strong><small>{row.studentId}</small></div> },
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
    <Breadcrumb items={[{ label: "Évaluations", to: "/evaluations" }, { label: item.title, to: detailLink?.(id) }, { label: "Notes" }]} />
    <PageHeader title={"Feuille de notes · " + item.title}
      description={[academicDate(item.date), "Barème / " + maximum, item.yearId, item.period].join(" · ")}
      context={<Badge variant={isReleased(item) ? "success" : "default"}>{evaluationStatuses[item.status]}</Badge>} />
    {stale && <div className="ui-inline"><Alert tone="info">Cette évaluation a été modifiée dans un autre portail.</Alert>
      <Button variant="outline" onClick={() => { setItem(latest()); setDraft({}); setStale(false); setError(""); setMessage(""); }}>Recharger la feuille</Button></div>}
    {message && <Alert tone="success">{message}</Alert>}
    {error && <Alert tone="danger">{error}</Alert>}
    <Panel className="entry-sheet" title="Résultats individuels" action={!editable && <Badge>{complete} sur {item.rows.length} renseignés</Badge>}>
      <FilterBar result={visible.length + (visible.length > 1 ? " étudiants" : " étudiant")} search={<SearchInput
        label="Rechercher un étudiant" value={query} onChange={(event) => setQuery(event.target.value)} />}>
        {editable && <Button variant="outline" disabled={dirty} onClick={() => setImporting(true)}>Importer un CSV</Button>}
      </FilterBar>
      {dirty && <p className="ui-muted">Enregistrez les modifications avant de vérifier ou d’importer des notes.</p>}
      {visible.length ? <DataTable key={query} caption="Feuille de notes" rows={visible} columns={columns} rowKey={({ studentId }) => studentId} />
        : <EmptyState title="Aucun étudiant trouvé" />}
      {editable && <EntryBar done={complete} total={item.rows.length} dirty={dirty}>
        {dirty && <Button variant="ghost" onClick={() => { setDraft({}); setError(""); }}>Annuler les modifications</Button>}
        <Button disabled={!dirty} onClick={() => {
          try { refresh(operations.saveGrades(id, item.revision, Object.values(draft), actorId), "Notes enregistrées."); }
          catch (failure) { setError((failure as Error).message); }
        }}>Enregistrer les notes</Button>
      </EntryBar>}
      <EvaluationWorkflow item={item} access={access} operations={operations} unsaved={dirty} onChange={refresh} />
    </Panel>
    <EvaluationHistory item={item} accounts={accounts} />
    {importing && <GradeImportDialog item={item} onClose={closeDialog} onImport={(rows, rejected) => {
      const next = operations.saveGrades(id, item.revision, rows, actorId, true);
      refresh(next, rows.length + " ligne(s) traitée(s) · " + rejected + " rejet(s).");
      setImporting(false);
    }} />}
    {correcting && <Dialog title={"Corriger la note de " + correcting.name} open onClose={closeDialog}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        try {
          refresh(operations.correct(id, item.revision, correcting, field(new FormData(event.currentTarget), "reason"), actorId),
            "Correction enregistrée dans le journal.");
          setCorrecting(undefined);
        } catch (failure) { setCorrectionError((failure as Error).message); }
      }}>
        <GradeFields name={correcting.name} maximum={maximum} row={correcting} onChange={(next) => setCorrecting({ ...correcting, ...next })} />
        <Input label="Motif de la correction" name="reason" maxLength={200} required />
        {correctionError && <Alert tone="danger">{correctionError}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={closeDialog}>Annuler</Button>
          <Button type="submit">Enregistrer la correction</Button></div>
      </form>
    </Dialog>}
  </div>;
}
