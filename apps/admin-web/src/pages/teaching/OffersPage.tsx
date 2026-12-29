import { useSearchParams, Link } from "react-router-dom";
import { Badge, countViews, DataTable, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockOffers } from "@university/mocks/teaching/mockOffers";
import { offerStatuses, type TeachingOffer } from "@university/mocks/teaching/offerModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function OffersPage() {
  const { canEditOffers } = useAdmin();
  const [params, setParams] = useSearchParams();
  const offers = mockOffers.list();
  const query = params.get("q") ?? "";
  const year = params.get("annee") ?? "";
  const program = params.get("formation") ?? "";
  const status = params.get("statut") ?? "";
  const cohortId = params.get("classe") ?? "";
  const teacherId = params.get("enseignant") ?? "";
  const filtered = offers.filter((entry) => (!year || year === entry.yearId) && (!program || program === entry.programId) && (!cohortId || entry.targets.some((target) => target.cohortId === cohortId))
    && (!teacherId || entry.team.some((teacher) => teacher.teacherId === teacherId))
    && normalizeSearch([entry.subjectLabel, entry.id, entry.subjectId, entry.levelLabel,
      ...entry.targets.map(({ label }) => label), ...entry.team.map(({ name }) => name)].join(" ")).includes(normalizeSearch(query)));
  const rows = filtered.filter((entry) => !status || entry.status === status);
  const columns: Column<TeachingOffer>[] = [
    { id: "subject", label: "Enseignement", render: (entry) => <div className="ui-item-copy">
      <Link className="admin-curriculum-link" to={entry.id}>{entry.subjectLabel}</Link><small>{entry.id} · {entry.levelLabel}</small>
    </div> },
    { id: "period", label: "Période", render: (entry) => entry.yearId + " · " + entry.periodLabel },
    { id: "targets", label: "Public", render: ({ targets }) => targets.map(({ label }) => label).join(", ") },
    { id: "team", label: "Enseignants", render: ({ team }) => team.map(({ name }) => name).join(", ") || "À affecter" },
    { id: "hours", label: "Volume", render: ({ hours }) => hours + " h" },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "open" || status === "running" ? "success" : "default"}>{offerStatuses[status]}</Badge> },
  ];
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  return <div className="ui-list-page">
    <PageHeader title="Enseignements"
      action={canEditOffers && <Link className="ui-button ui-button--primary" to="nouveau">Nouvel enseignement</Link>} />
    <ListViews label="Statut de l’enseignement" value={status} onChange={(value) => filter("statut", value)}
      views={countViews(filtered, offerStatuses, (entry) => entry.status, "Tous")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " enseignements" : " enseignement")}
      onReset={[...params].length ? () => setParams({}, { replace: true }) : undefined}
      search={<SearchInput label="Rechercher un enseignement" value={query} onChange={(event) => filter("q", event.target.value)} />}>
      <Select label="Année universitaire" value={year} onChange={(event) => filter("annee", event.target.value)}>
        <option value="">Toutes les années</option>
        {[...new Set(offers.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
      </Select>
      <Select label="Formation" value={program} onChange={(event) => filter("formation", event.target.value)}>
        <option value="">Toutes les formations</option>
        {[...new Map(offers.map(({ programId, programLabel }) => [programId, programLabel]))].map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {rows.length ? <DataTable caption="Liste des enseignements" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucun enseignement pour cette sélection" />}
    </ListLayout>
  </div>;
}
