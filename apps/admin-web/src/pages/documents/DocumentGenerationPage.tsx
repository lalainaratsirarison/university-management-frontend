import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { DocumentNavigation } from "../../features/documents/DocumentNavigation";
import { allowedSources, documentSources } from "@university/mocks/documents/documentSources";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";
import { generatedKinds, type GeneratedKind } from "@university/mocks/documents/templateModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function DocumentGenerationPage() {
  const rights = useAdmin();
  const access = { read: rights.canReadDocuments, confidential: rights.canReadConfidentialDocuments };
  const allowed = allowedSources(rights);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const requested = params.get("type") as GeneratedKind;
  const [kind, setKind] = useState<GeneratedKind>(() => allowed.includes(requested) ? requested : allowed[0]);
  const [sourceId, setSource] = useState(() => allowed.includes(requested) ? params.get("source") ?? "" : "");
  const [expiry, setExpiry] = useState("");
  const [preview, setPreview] = useState<ReturnType<typeof mockDocuments.prepare>>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const template = mockDocuments.templates().find((item) => item.kind === kind && item.status === "active");
  const sources = kind ? documentSources(kind, rights) : [];
  const input = { kind, sourceId, templateId: template?.id ?? "", expiry };
  function clearPreview() { setPreview(undefined); setError(""); }
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: "/documents" }, { label: "Génération" }]} />
    <PageHeader title="Générer un document" description="Choisissez la source métier et vérifiez l’aperçu avant de créer le PDF." />
    <DocumentNavigation />
    {allowed.length ? <Panel title="Source et modèle">
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        try { setPreview(mockDocuments.prepare(input, access, rights)); setError(""); }
        catch (failure) { setError((failure as Error).message); }
      }}>
        <div className="admin-settings-fields">
          <Select label="Document à générer" value={kind} disabled={busy} onChange={(event) => {
            setKind(event.target.value as GeneratedKind); setSource(""); clearPreview();
          }}>{allowed.map((value) => <option key={value} value={value}>{generatedKinds[value]}</option>)}</Select>
          <Select label="Source métier" value={sourceId} required disabled={busy} onChange={(event) => { setSource(event.target.value); clearPreview(); }}>
            <option value="">Choisir une source</option>{sources.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </Select>
          <Input label="Date d’expiration" type="date" value={expiry} disabled={busy} onChange={(event) => { setExpiry(event.target.value); clearPreview(); }} />
        </div>
        {template ? <p>Modèle actif · {template.name} · V{template.version}</p> : <Alert tone="info">Activez un modèle pour ce document.</Alert>}
        {!sources.length && <Alert tone="info">Aucune source éligible pour ce document.</Alert>}
        {error && <Alert tone="danger">{error}</Alert>}
        <Button type="submit" disabled={!template || !sourceId || busy}>Afficher l’aperçu</Button>
      </form>
    </Panel> : <EmptyState title="Aucune source métier accessible à ce profil" />}
    {preview && <Panel title="Aperçu du contenu" action={<Badge>Modèle V{preview.template.version}</Badge>}>
      <div className="ui-stack">
        <strong>{preview.content.heading}</strong>
        {preview.content.introduction && <p>{preview.content.introduction}</p>}
        <ul className="admin-structure-list">{preview.content.lines.map((line, index) => <li key={index}>
          {line.kind === "section" ? <strong>{line.value}</strong> : <span>{line.value}</span>}</li>)}</ul>
        {preview.content.closing && <p>{preview.content.closing}</p>}
        {preview.duplicate ? <div className="ui-inline"><p>Ce PDF est déjà dans le registre.</p>
          {preview.existing && <Link to={"/documents/" + preview.existing}>Consulter le document</Link>}</div> :
          <Button isLoading={busy} onClick={async () => {
            if (busy) return;
            setBusy(true); setError("");
            try {
              const record = await mockDocuments.generate(input, { sourceRevision: preview.source.revision,
                templateRevision: preview.template.revision, typeRevision: preview.type.revision }, rights.profile.id, access, rights);
              navigate("/documents/" + record.id);
            } catch (failure) { setError((failure as Error).message); }
            finally { setBusy(false); }
          }}>Générer le PDF</Button>}
      </div>
    </Panel>}
  </div>;
}
