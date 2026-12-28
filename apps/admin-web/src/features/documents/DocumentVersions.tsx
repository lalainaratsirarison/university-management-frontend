import { useEffect, useState } from "react";
import { Alert, Badge, Button, DataTable, Dialog, Panel, type Column } from "@university/ui";
import { studentDate } from "@university/mocks/students/models";
import { documentFormats, documentStatuses, type DocumentAccess, type DocumentRecord, type DocumentVersion } from "@university/mocks/documents/documentModels";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";

export function DocumentVersions({ record, access, actorId }: { record: DocumentRecord; access: DocumentAccess; actorId: string }) {
  const [preview, setPreview] = useState<{ url: string; version: DocumentVersion }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview.url);
  }, [preview]);
  async function open(version: DocumentVersion, download: boolean) {
    if (busy) return;
    setBusy(true); setError("");
    try {
      const file = await mockDocuments.file(record.id, version.id, actorId, access, download ? "Téléchargement" : "Aperçu");
      const url = URL.createObjectURL(file.blob);
      if (download) {
        const link = document.createElement("a");
        link.href = url;
        link.download = file.version.name;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
      } else setPreview({ url, version: file.version });
    } catch (failure) { setError((failure as Error).message); }
    finally { setBusy(false); }
  }
  const columns: Column<DocumentVersion>[] = [
    { id: "name", label: "Version", render: (row) => <div className="ui-item-copy"><strong>V{row.number} · {row.name}</strong>
      <small>{documentFormats[row.mime]} · {Math.ceil(row.size / 1024)} Kio · {studentDate.format(new Date(row.uploadedAt))}</small></div> },
    { id: "status", label: "Décision", render: (row) => <div className="ui-item-copy"><Badge>{documentStatuses[row.status]}</Badge>
      {row.decision && <small>{row.decision.actorId} · {studentDate.format(new Date(row.decision.at))}{row.decision.reason && " · " + row.decision.reason}</small>}</div> },
    { id: "actions", label: "Fichier", render: (row) => <div className="ui-inline">
      <Button size="sm" variant="outline" disabled={busy} aria-label={"Prévisualiser la version " + row.number} onClick={() => void open(row, false)}>Aperçu</Button>
      <Button size="sm" variant="ghost" disabled={busy} aria-label={"Télécharger la version " + row.number} onClick={() => void open(row, true)}>Télécharger</Button>
    </div> },
  ];
  return <Panel title="Versions du document">
    {error && <Alert tone="danger">{error}</Alert>}
    <DataTable rows={record.versions} columns={columns} rowKey={({ id }) => id} caption="Versions du document" />
    {preview && <Dialog open title={"Aperçu · " + preview.version.name} onClose={() => setPreview(undefined)}>
      {preview.version.mime === "application/pdf"
        ? <div className="ui-stack"><iframe className="admin-document-pdf" src={preview.url} title={"PDF · " + preview.version.name} sandbox="" />
          <a href={preview.url} target="_blank" rel="noopener noreferrer">Ouvrir le PDF dans un autre onglet</a></div>
        : <img className="admin-document-image" src={preview.url} alt={preview.version.name} />}
      <p className="admin-document-checksum">SHA-256 · <code>{preview.version.checksum}</code></p>
    </Dialog>}
  </Panel>;
}
