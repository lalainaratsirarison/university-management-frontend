import { useSearchParams, Link } from "react-router-dom";
import { Badge, Breadcrumb, DataTable, EmptyState, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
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
  const rows = offers.filter((entry) => (!year || year === entry.yearId) && (!program || program === entry.programId)
    && (!status || status === entry.status) && (!cohortId || entry.targets.some((target) => target.cohortId === cohortId))
    && (!teacherId || entry.team.some((teacher) => teacher.teacherId === teacherId))
    && normalizeSearch([entry.subjectLabel, entry.id, entry.subjectId, entry.levelLabel,
      ...entry.targets.map(({ label }) => label), ...entry.team.map(({ name }) => name)].join(" ")).includes(normalizeSearch(query)));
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
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Enseignements" }]} />
    <PageHeader title="Enseignements" description="Retrouvez les enseignements par année, formation et statut."
      action={canEditOffers && <Link className="ui-button ui-button--primary" to="nouveau">Nouvel enseignement</Link>} />
    <Panel title="Offre pédagogique">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un enseignement" value={query} onChange={(event) => filter("q", event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => filter("annee", event.target.value)}>
          <option value="">Toutes les années</option>
          {[...new Set(offers.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Formation" value={program} onChange={(event) => filter("formation", event.target.value)}>
          <option value="">Toutes les formations</option>
          {[...new Map(offers.map(({ programId, programLabel }) => [programId, programLabel]))].map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(offerStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>
      {(cohortId || teacherId) && <Link to="/enseignements">Afficher tous les enseignements</Link>}
      {rows.length ? <DataTable caption="Liste des enseignements" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucun enseignement pour cette sélection" />}
    </Panel>
  </div>;
}
