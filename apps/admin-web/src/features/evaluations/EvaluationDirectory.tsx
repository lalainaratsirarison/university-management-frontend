import { Link, useSearchParams } from "react-router-dom";
import { Badge, countViews, DataTable, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { normalizeSearch } from "@university/mocks/roles/models";
import { SectionLinks } from "../../layouts/SectionLinks";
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
  const filtered = pool.filter((item) => (!year || item.yearId === year)
    && (!offer || item.offerId === offer) && normalizeSearch([item.title, item.subject, item.typeLabel, item.program, item.id].join(" ")).includes(normalizeSearch(query)));
  const visible = filtered.filter((entry) => !status || entry.status === status);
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
  return <div className="ui-list-page">
    <PageHeader title={title}
      action={mode === "evaluations" && canEditEvaluations && <Link className="ui-button ui-button--primary"
        to={"/evaluations/nouvelle" + (offer ? "?enseignement=" + encodeURIComponent(offer) : "")}>Nouvelle évaluation</Link>} />
    <SectionLinks label="Rubriques des évaluations" links={[["/evaluations", "Évaluations"], ["/notes", "Feuilles de notes"],
      ["/notes/publiees", "Notes publiées"], ["/resultats", "Résultats semestriels"]]} />
    <ListViews label="Statut de l’évaluation" value={status} onChange={(value) => filter("statut", value)}
      views={countViews(filtered, evaluationStatuses, (entry) => entry.status, "Toutes")} />
    <FilterBar result={visible.length + (visible.length > 1 ? " évaluations" : " évaluation")}
      onReset={[...params].length ? () => setParams({}, { replace: true }) : undefined}
      search={<SearchInput label="Rechercher une évaluation" value={query} onChange={(event) => filter("q", event.target.value)} />}>
      <Select label="Année universitaire" value={year} onChange={(event) => filter("annee", event.target.value)}>
        <option value="">Toutes les années</option>
        {[...new Set(evaluations.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {visible.length ? <DataTable key={params.toString()} caption={title} columns={columns} rows={visible} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune évaluation pour cette sélection" />}
    </ListLayout>
  </div>;
}
