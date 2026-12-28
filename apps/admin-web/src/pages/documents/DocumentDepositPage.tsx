import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, FileInput, Input, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { DocumentLinkFields } from "../../features/documents/DocumentLinkFields";
import { documentFormats } from "@university/mocks/documents/documentModels";
import { documentEntityAccess } from "@university/mocks/documents/documentPermissions";
import { mockDocuments, type LinkInput } from "@university/mocks/documents/mockDocuments";
import { useAdmin } from "../../layouts/AdminLayout";

export function DocumentDepositPage() {
  const rights = useAdmin();
  const { profile, canReadDocuments, canReadConfidentialDocuments } = rights;
  const allowed = documentEntityAccess(rights);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [recordLink, setRecordLink] = useState<LinkInput>(() => ({
    type: allowed.includes("student") ? "student" : allowed[0],
    id: allowed.includes("student") ? params.get("etudiant") ?? "" : "", role: "owner",
  }));
  const [typeId, setTypeId] = useState("");
  const [file, setFile] = useState<File>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const types = mockDocuments.types().filter((item) => item.active && !item.generationOnly && (!item.confidential || canReadConfidentialDocuments));
  const type = types.find(({ id }) => id === typeId);
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: "/documents" }, { label: "Dépôt" }]} />
    <PageHeader title="Déposer un document" description="Choisissez le dossier et vérifiez les formats autorisés pour ce type de pièce." />
    <Panel title="Pièce à déposer">
      <form className="ui-form" onSubmit={async (event) => {
        event.preventDefault();
        if (saving || !file) return;
        const form = new FormData(event.currentTarget);
        setSaving(true); setError("");
        try {
          const record = await mockDocuments.deposit({ typeId, title: field(form, "title"), description: field(form, "description"),
            expiry: field(form, "expiry"), links: [recordLink] }, file, profile.id, { read: canReadDocuments, confidential: canReadConfidentialDocuments });
          navigate("/documents/" + record.id);
        } catch (failure) { setError((failure as Error).message); }
        finally { setSaving(false); }
      }}>
        <Input label="Titre du document" name="title" required maxLength={140} />
        <Select label="Type de document" value={typeId} onChange={(event) => setTypeId(event.target.value)} required>
          <option value="">Choisir un type</option>{types.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </Select>
        <DocumentLinkFields value={recordLink} onChange={setRecordLink} allowed={allowed} />
        <Input label="Date d’expiration" name="expiry" type="date" required={type?.requiresExpiry} />
        <Textarea label="Description" name="description" rows={2} maxLength={800} />
        <FileInput label="Fichier" accept={type?.formats.join(",")} required disabled={!type || saving} onChange={(event) => setFile(event.target.files?.[0])} />
        {type && <small>{type.formats.map((value) => documentFormats[value]).join(", ")} · {type.maxKiB} Kio maximum
          {type.requiresValidation ? " · Vérification requise" : ""}{type.confidential ? " · Accès confidentiel" : ""}</small>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-inline"><Link className="ui-button ui-button--outline" to="/documents">Retour au registre</Link>
          <Button type="submit" disabled={!type || !file} isLoading={saving}>Déposer le document</Button></div>
      </form>
    </Panel>
  </div>;
}
