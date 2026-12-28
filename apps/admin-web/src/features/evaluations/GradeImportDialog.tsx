import { useState } from "react";
import { Alert, Badge, Button, DataTable, Dialog, FileInput, type Column } from "@university/ui";
import { gradeCsv, type GradeImportRow } from "@university/mocks/evaluations/gradeCsv";
import { scoreLabel, type Evaluation, type GradeInput } from "@university/mocks/evaluations/evaluationModels";

export function GradeImportDialog({ item, onClose, onImport }: { item: Evaluation; onClose: () => void; onImport: (rows: GradeInput[], rejected: number) => void }) {
  const [file, setFile] = useState<File>();
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<GradeImportRow[]>([]);
  const [error, setError] = useState("");
  const valid = rows.flatMap(({ input }) => input ? [input] : []);
  const rejected = rows.length - valid.length;
  const columns: Column<GradeImportRow>[] = [
    { id: "line", label: "Ligne", render: ({ line }) => line },
    { id: "matricule", label: "Matricule", render: ({ matricule }) => matricule || "—" },
    { id: "result", label: "Résultat", render: ({ input, problem }) =>
      input ? <Badge variant="success">{scoreLabel(input, item.maxScore)}</Badge> : <span>{problem}</span> },
  ];
  return <Dialog title="Importer un fichier de notes" open onClose={() => { if (!loading) onClose(); }}>
    <div className="ui-stack">
      <p>Fichier CSV UTF-8. Colonnes <code>matricule</code> et <code>note</code>. Les colonnes <code>statut</code> et <code>commentaire</code> sont facultatives.</p>
      <FileInput label="Fichier CSV" accept=".csv,text/csv" disabled={loading} onChange={(event) => {
        setFile(event.target.files?.[0]); setRows([]); setError("");
      }} />
      {error && <Alert tone="danger">{error}</Alert>}
      {!!rows.length && <>
        <Alert tone={rejected ? "info" : "success"}>{valid.length} ligne(s) valide(s) · {rejected} rejet(s)</Alert>
        <DataTable caption="Aperçu de l’import des notes" columns={columns} rows={rows} rowKey={({ line }) => line} />
      </>}
      <div className="ui-dialog-actions">
        <Button variant="outline" disabled={loading} onClick={onClose}>Annuler</Button>
        <Button variant="outline" disabled={!file} isLoading={loading} onClick={async () => {
          if (!file) return;
          setLoading(true); setRows([]); setError("");
          try {
            if (file.size > 512 * 1024 || !file.name.toLowerCase().endsWith(".csv")) throw new Error("Choisissez un CSV de 512 Ko maximum.");
            const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
            setRows(gradeCsv(text, item));
          } catch (failure) { setError((failure as Error).message); }
          finally { setLoading(false); }
        }}>Prévisualiser le fichier</Button>
        <Button disabled={!valid.length || loading} onClick={() => {
          try { onImport(valid, rejected); } catch (failure) { setError((failure as Error).message); }
        }}>Importer les lignes valides</Button>
      </div>
    </div>
  </Dialog>;
}
