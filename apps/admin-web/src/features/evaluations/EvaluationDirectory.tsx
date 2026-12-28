import { Link, useSearchParams } from "react-router-dom";
import { BookOpenCheck, ClipboardList, Lock } from "lucide-react";
import { Badge, Breadcrumb, DataTable, EmptyState, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";
import { evaluationStatuses, isReleased, type Evaluation } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";

export function EvaluationDirectory({ mode }: { mode: "evaluations" | "grades" | "results" }) {
  const { canEditEvaluations } = useAdmin();
  const [params, setParams] = useSearchParams();
  const evaluations = mockEvaluations.list();
  const pool = evaluations.filter((item) => mode === "evaluations" || (mode === "grades" ? item.rows.length > 0 && item.status !== "cancelled" : isReleased(item)));
  const status = params.get("statut") ?? "";
  const year = params.get("annee") ?? "";
  const offer = params.get("enseignement") ?? "";
  const query = params.get("q") ?? "";
  const visible = pool.filter((item) => (!status || item.status === status) && (!year || item.yearId === year)
    && (!offer || item.offerId === offer) && normalizeSearch([item.title, item.subject, item.typeLabel, item.program, item.id].join(" ")).includes(normalizeSearch(query)));
  const columns: Column<Evaluation>[] = [
    { id: "title", label: "Évaluation", render: (item) => <div className="ui-item-copy">
      <Link className="admin-curriculum-link" to={"/evaluations/" + item.id + (mode === "evaluations" ? "" : "/notes")}>{item.title}</Link>
      <small>{item.typeLabel} · {item.subject}</small></div> },
    { id: "public", label: "Public", render: (item) => <div className="ui-item-copy">
      <strong>{item.program} · {item.level}</strong><small>{item.targets.map(({ label }) => label).join(", ")}</small></div> },
    { id: "period", label: "Date", render: (item) => <div className="ui-item-copy"><strong>{academicDate(item.date)}</strong><small>{item.yearId} · {item.period}</small></div> },
    { id: "completion", label: "Saisie", render: (item) => item.rows.length ? item.rows.filter(({ status }) => status !== "pending").length + " / " + item.rows.length : "—" },
    { id: "status", label: "Statut", render: (item) => <Badge variant={isReleased(item) ? "success" : item.status === "review" ? "warning" : "default"}>
      {evaluationStatuses[item.status]}
    </Badge> },
  ];
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const titles = { evaluations: "Évaluations", grades: "Saisie et validation des notes", results: "Résultats publiés" };
  const title = titles[mode];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: title }]} />
    <PageHeader title={title}
      description={mode === "evaluations" ? "Préparez les évaluations et leurs barèmes à partir des enseignements." :
        mode === "grades" ? "Retrouvez les feuilles de notes et leur état de validation." : "Consultez les notes rendues publiques et les évaluations verrouillées."}
      action={mode === "evaluations" && canEditEvaluations && <Link className="ui-button ui-button--primary"
        to={"/evaluations/nouvelle" + (offer ? "?enseignement=" + encodeURIComponent(offer) : "")}>Nouvelle évaluation</Link>} />
    <nav className="ui-inline" aria-label="Rubriques des évaluations">
      <Link className="ui-button ui-button--outline ui-button--sm" to="/evaluations">Évaluations</Link>
      <Link className="ui-button ui-button--outline ui-button--sm" to="/notes">Feuilles de notes</Link>
      <Link className="ui-button ui-button--outline ui-button--sm" to="/notes/publiees">Notes publiées</Link>
      <Link className="ui-button ui-button--outline ui-button--sm" to="/resultats">Résultats semestriels</Link>
    </nav>
    <section className="ui-metrics admin-configuration-metrics" aria-label="État des évaluations">
      <ConfigurationMetric label="Évaluations affichées" value={String(visible.length)} icon={ClipboardList} tone="ink" />
      <ConfigurationMetric label="À vérifier" value={String(visible.filter(({ status }) => status === "review").length)} icon={BookOpenCheck} />
      <ConfigurationMetric label="Verrouillées" value={String(visible.filter(({ status }) => status === "locked").length)} icon={Lock} />
    </section>
    <Panel title="Liste des évaluations">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une évaluation" value={query} onChange={(event) => filter("q", event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => filter("annee", event.target.value)}>
          <option value="">Toutes les années</option>
          {[...new Set(evaluations.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(evaluationStatuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
      </div>
      {offer && <button type="button" className="ui-button ui-button--ghost" onClick={() => filter("enseignement", "")}>Afficher tous les enseignements</button>}
      {visible.length ? <DataTable key={params.toString()} caption={title} columns={columns} rows={visible} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune évaluation pour cette sélection" />}
    </Panel>
  </div>;
}
