import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countViews, FilterBar, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { normalizeSearch } from "@university/mocks/roles/models";
import { DocumentNavigation } from "./DocumentNavigation";
import { DocumentStatusBadge, DocumentTable } from "./DocumentTable";
import { documentCategories, documentStatus, documentStatuses } from "@university/mocks/documents/documentModels";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";

export function DocumentDirectory({ queue = false }: { queue?: boolean }) {
  const { canReadDocuments, canReadConfidentialDocuments, canDepositDocuments } = useAdmin();
  const records = mockDocuments.list({ read: canReadDocuments, confidential: canReadConfidentialDocuments });
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const student = params.get("etudiant");
  const scoped = records.filter((item) => !student || item.links.some(({ studentId }) => studentId === student));
  const awaitingReview = (item: typeof scoped[number]) => item.versions[0].status === "pending" || item.versions[0].status === "generated";
  const filtered = scoped.filter((item) => (!category || item.category === category) && (!queue || (!item.archived && awaitingReview(item)))
    && normalizeSearch([item.title, item.reference, item.typeName, ...item.links.map(({ label }) => label)].join(" ")).includes(normalizeSearch(query)));
  const rows = filtered.filter((item) => !status || documentStatus(item) === status);
  const [current, setCurrent] = useState<string>();
  const shown = rows.find(({ id }) => id === current) ?? rows[0];
  const title = queue ? "Documents à vérifier" : "Gestion des documents";
  return <div className="ui-list-page">
    <PageHeader title={title}
      action={!queue && canDepositDocuments && <Link className="ui-button ui-button--primary"
        to={"/documents/depot" + (student ? "?etudiant=" + encodeURIComponent(student) : "")}>Déposer un document</Link>} />
    <DocumentNavigation />
    {!queue && <ListViews label="Statut du document" value={status} onChange={setStatus} views={countViews(filtered, documentStatuses, documentStatus)} />}
    <FilterBar result={rows.length + (rows.length > 1 ? " documents" : " document")}
      onReset={query || category || status || student ? () => { setQuery(""); setCategory(""); setStatus(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher un document" value={query} onChange={(event) => setQuery(event.target.value)} />}>
      <Select label="Catégorie" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">Toutes les catégories</option>
        {Object.entries(documentCategories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
    </FilterBar>
    <ListLayout preview={shown && <ListPreview label="Aperçu du document" name={shown.title} detail={shown.reference} facts={[
      ["Type", shown.typeName], ["Catégorie", documentCategories[shown.category]], ["Dossier", shown.links.find(({ role }) => role === "owner")?.label ?? "Aucun"],
      ["Version", "V" + shown.versions[0].number], ["Accès", shown.confidential ? "Confidentiel" : "Standard"], ["Statut", <DocumentStatusBadge record={shown} />],
    ]} action={<Link to={"/documents/" + shown.id} className="ui-button ui-button--outline">Ouvrir le document</Link>} />}>
      <DocumentTable key={[query, category, status, student].join("|")} rows={rows} caption={queue ? "Documents à vérifier" : "Registre des documents"}
        selected={shown?.id} onSelect={({ id }) => setCurrent(id)} />
    </ListLayout>
  </div>;
}
