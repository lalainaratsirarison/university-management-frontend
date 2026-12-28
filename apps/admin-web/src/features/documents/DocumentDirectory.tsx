import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Clock3, FileCheck2, Files } from "lucide-react";
import { Breadcrumb, PageHeader, Panel, SearchInput, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { DocumentNavigation } from "./DocumentNavigation";
import { DocumentTable } from "./DocumentTable";
import { documentCategories, documentStatus, documentStatuses } from "@university/mocks/documents/documentModels";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";

export function DocumentDirectory({ queue = false }: { queue?: boolean }) {
  const { canReadDocuments, canReadConfidentialDocuments, canDepositDocuments } = useAdmin();
  const records = mockDocuments.list({ read: canReadDocuments, confidential: canReadConfidentialDocuments });
  const [params] = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const student = params.get("etudiant");
  const scoped = records.filter((item) => !student || item.links.some(({ studentId }) => studentId === student));
  const awaitingReview = (item: typeof scoped[number]) => item.versions[0].status === "pending" || item.versions[0].status === "generated";
  const rows = scoped.filter((item) => (!category || item.category === category)
    && (queue ? !item.archived && awaitingReview(item) : !status || documentStatus(item) === status)
    && normalizeSearch([item.title, item.reference, item.typeName, ...item.links.map(({ label }) => label)].join(" ")).includes(normalizeSearch(query)));
  const title = queue ? "Documents à vérifier" : "Gestion des documents";
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: queue ? "/documents" : undefined }, ...(queue ? [{ label: "Vérifications" }] : [])]} />
    <PageHeader title={title} description={queue ? "Consultez les pièces déposées et enregistrez une décision depuis leur fiche." :
      "Retrouvez les pièces par dossier, suivez les vérifications et consultez les versions conservées."}
      action={!queue && canDepositDocuments && <Link className="ui-button ui-button--primary"
        to={"/documents/depot" + (student ? "?etudiant=" + encodeURIComponent(student) : "")}>Déposer un document</Link>} />
    <DocumentNavigation />
    {!queue && <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs documentaires">
      <ConfigurationMetric tone="ink" label="Documents" value={String(scoped.length)} icon={Files} />
      <ConfigurationMetric label="À vérifier" value={String(scoped.filter((item) => !item.archived && awaitingReview(item)).length)} icon={Clock3} />
      <ConfigurationMetric label="Validés ou publiés" value={String(scoped.filter((item) => ["validated", "published"].includes(documentStatus(item))).length)} icon={FileCheck2} />
    </section>}
    <Panel title={queue ? "File de vérification" : "Registre des documents"}>
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un document" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Catégorie" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">Toutes les catégories</option>
          {Object.entries(documentCategories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        {!queue && <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(documentStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>}
      </div>
      <DocumentTable key={[query, category, status, student].join("|")} rows={rows} caption={queue ? "Documents à vérifier" : "Registre des documents"} />
    </Panel>
  </div>;
}
