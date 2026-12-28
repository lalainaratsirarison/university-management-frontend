import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, PageHeader, Panel, Textarea } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { field } from "../../features/academic-structure/StructureEditor";
import { DocumentLinkFields } from "../../features/documents/DocumentLinkFields";
import { DocumentStatusBadge } from "../../features/documents/DocumentTable";
import { DocumentVersionDialog } from "../../features/documents/DocumentVersionDialog";
import { DocumentVersions } from "../../features/documents/DocumentVersions";
import { documentCategories, documentStatus, entityTypes, linkRoles } from "@university/mocks/documents/documentModels";
import { documentEntityAccess } from "@university/mocks/documents/documentPermissions";
import { allowedSources } from "@university/mocks/documents/documentSources";
import { mockDocuments, type LinkInput } from "@university/mocks/documents/mockDocuments";
import { studentDate } from "@university/mocks/students/models";
import { useAdmin } from "../../layouts/AdminLayout";

const actionNames = { validated: "Valider le document", rejected: "Rejeter le document", publish: "Publier le document",
  archive: "Archiver le document", link: "Associer un dossier" } as const;

export function DocumentDetailPage() {
  const { id } = useParams();
  return <DocumentDetail id={id ?? ""} key={id} />;
}

function DocumentDetail({ id }: { id: string }) {
  const rights = useAdmin();
  const { profile, canDepositDocuments, canReviewDocuments, canArchiveDocuments, canPublishDocuments } = rights;
  const access = { read: rights.canReadDocuments, confidential: rights.canReadConfidentialDocuments };
  const allowed = documentEntityAccess(rights);
  const [action, setAction] = useState<keyof typeof actionNames | "version">();
  const [message, setMessage] = useState("");
  const [link, setLink] = useState<LinkInput>({ type: allowed.includes("student") ? "student" : allowed[0], id: "", role: "source" });
  const record = mockDocuments.list(access).find((item) => item.id === id);
  if (!record) return <EmptyState title="Document indisponible" description="Vérifiez la référence et vos droits d’accès."
    action={<Link to="/documents">Retour au registre</Link>} />;
  const current = record.versions[0];
  const officialProtected = record.official && record.versions.some(({ status }) => status === "validated" || status === "published");
  const generated = record.generatedFrom;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: "/documents" }, { label: record.reference }]} />
    <PageHeader title={record.title} description={record.reference + " · " + record.typeName}
      context={<div className="ui-inline"><DocumentStatusBadge record={record} />{record.confidential && <Badge>Confidentiel</Badge>}</div>}
      action={!record.archived && <div className="ui-inline">
        {canReviewDocuments && (current.status === "pending" || current.status === "generated") && <>
          <Button onClick={() => setAction("validated")}>Valider le document</Button>
          <Button variant="outline" onClick={() => setAction("rejected")}>Rejeter le document</Button>
        </>}
        {canPublishDocuments && generated && documentStatus(record) === "validated" && <Button onClick={() => setAction("publish")}>Publier le document</Button>}
        {canDepositDocuments && !officialProtected && !generated && <Button variant="outline" onClick={() => setAction("version")}>Nouvelle version</Button>}
        {canArchiveDocuments && <Button variant="ghost" onClick={() => setAction("archive")}>Archiver</Button>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Informations documentaires">
      <dl className="admin-record-values">
        <div><dt>Catégorie</dt><dd>{documentCategories[record.category]}</dd></div>
        <div><dt>Version actuelle</dt><dd>V{current.number}</dd></div>
        <div><dt>Déposé par</dt><dd>{current.uploadedBy}</dd></div>
        {current.expiry && <div><dt>Expire le</dt><dd>{academicDate(current.expiry)}</dd></div>}
        {record.official && <div><dt>Pièce officielle</dt><dd>{officialProtected ? "Version validée conservée" : "En cours de vérification"}</dd></div>}
      </dl>
      {record.description && <p>{record.description}</p>}
      {record.archived && <p>Motif de l’archivage · {record.archived.reason}</p>}
      {officialProtected && !generated && !record.archived && canDepositDocuments && <p>Pour remplacer cette pièce officielle, déposez un nouveau document.</p>}
      {generated && <dl className="admin-record-values">
        <div><dt>Modèle utilisé</dt><dd>{generated.templateName} · {generated.templateCode} · V{generated.templateVersion}</dd></div>
        <div><dt>Source métier</dt><dd>{allowedSources(rights).includes(generated.kind) ? <Link to={generated.to}>{generated.label}</Link> : generated.label}</dd></div>
      </dl>}
    </Panel>
    <Panel title="Dossiers liés" action={canDepositDocuments && !record.archived &&
      <Button variant="outline" onClick={() => setAction("link")}>Associer un dossier</Button>}>
      <ul className="admin-structure-list">{record.links.map((item) => <li key={item.type + "|" + item.id}>
        {item.to && allowed.includes(item.type) ? <Link to={item.to}>{item.label}</Link> : <strong>{item.label}</strong>}
        <span>{entityTypes[item.type]} · {linkRoles[item.role]}</span></li>)}</ul>
    </Panel>
    <DocumentVersions record={record} actorId={profile.id} access={access} />
    <Panel title="Historique des opérations">
      <ol className="admin-structure-list">{record.history.map((item, index) => <li key={item.at + ":" + index}>
        <div className="ui-item-copy"><strong>{item.label}</strong><small>{item.detail}</small></div>
        <span>{studentDate.format(new Date(item.at))} · {item.actorId}</span></li>)}</ol>
    </Panel>
    {action === "version" && <DocumentVersionDialog record={record} actorId={profile.id} access={access}
      onClose={() => setAction(undefined)} onSave={() => setMessage("Nouvelle version déposée.")} />}
    {action && action !== "version" && <AdminFormDialog title={actionNames[action]} submit="Confirmer"
      onClose={() => setAction(undefined)} onSave={(form) => {
        const reason = field(form, "reason");
        if (action === "link") {
          mockDocuments.addLink(id, record.revision, link, profile.id, access);
          setLink({ ...link, id: "" });
        } else if (action === "archive") mockDocuments.archive(id, record.revision, reason, profile.id, access);
        else if (action === "publish") mockDocuments.publish(id, record.revision, profile.id, access, rights);
        else mockDocuments.review(id, record.revision, action, reason, profile.id, access);
        setMessage("Dossier documentaire mis à jour.");
      }}>
      {action === "link" ? <DocumentLinkFields value={link} onChange={setLink} allowed={allowed} /> :
        action === "publish" ? <p>Le PDF validé sera marqué comme publié dans le registre.</p> :
          <Textarea label={action === "validated" ? "Observation" : "Motif"} name="reason" required={action !== "validated"} maxLength={250} />}
    </AdminFormDialog>}
  </div>;
}
