import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Download, FileUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, Card, DataTable, EmptyState, FileInput, PageHeader, Panel, Select, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import type { Student } from "@university/mocks/students/models";
import { csvColumns, detectMapping, mappingIsValid, parseStudentCsv, previewStudents, requiredColumns, studentCsvTemplate,
  type CsvFile, type CsvMapping, type PreviewRow } from "@university/mocks/students/studentCsv";

type ReportRow = PreviewRow & { student?: Student };
const fieldKeys = Object.keys(csvColumns) as (keyof CsvMapping)[];

function downloadCsv(name: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function StudentImport({ students }: { students: readonly Student[] }) {
  const { profile, canManageEnrollments } = useAdmin();
  const client = useQueryClient();
  const [file, setFile] = useState<{ name: string; csv: CsvFile }>();
  const [mapping, setMapping] = useState<CsvMapping>({});
  const [filter, setFilter] = useState<"all" | "valid" | "errors">("all");
  const [report, setReport] = useState<ReportRow[]>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [inputVersion, setInputVersion] = useState(0);
  const request = useRef(0);
  const preview = file && mappingIsValid(mapping) ? previewStudents(file.csv, mapping, students) : [];
  const rows: ReportRow[] = report ?? preview;
  const valid = rows.filter((row) => !row.errors.length);
  const rejected = rows.length - valid.length;
  const visible = rows.filter((row) => filter === "all" || (filter === "valid") === !row.errors.length);
  const submit = useMutation({
    mutationFn: (entries: PreviewRow[]) => {
      if (!canManageEnrollments) throw new Error("Vous ne pouvez pas importer de dossiers étudiants.");
      return mockStudents.importStudents(entries.filter((row) => !row.errors.length), profile.id);
    },
    onSuccess: async (results, entries) => {
      const byLine = new Map(results.map((result) => [result.line, result]));
      setReport(entries.map((row) => ({ ...row, ...byLine.get(row.line) })));
      await client.invalidateQueries({ queryKey: studentsKey });
    },
  });

  function clear() {
    request.current++;
    setFile(undefined);
    setMapping({});
    setFilter("all");
    setReport(undefined);
    setError("");
    setLoading(false);
    setInputVersion((version) => version + 1);
    submit.reset();
  }

  async function load(next: File) {
    if (submit.isPending) return;
    clear();
    const ticket = request.current;
    setLoading(true);
    try {
      if (!/\.csv$/i.test(next.name) || next.size > 10 * 1024 * 1024) throw new Error("Choisissez un fichier CSV de 10 Mo maximum.");
      const body = new TextDecoder("utf-8", { fatal: true }).decode(await next.arrayBuffer());
      const csv = parseStudentCsv(body);
      if (ticket !== request.current) return;
      setFile({ name: next.name, csv });
      setMapping(detectMapping(csv.headers));
    } catch (failure) {
      if (ticket === request.current) setError(failure instanceof TypeError ? "Le fichier doit être encodé en UTF-8."
        : failure instanceof Error ? failure.message : "Impossible de lire le fichier.");
    } finally {
      if (ticket === request.current) setLoading(false);
    }
  }

  const columns: Column<ReportRow>[] = [
    { id: "line", label: "Ligne", render: (row) => row.line },
    { id: "name", label: "Étudiant", render: (row) => row.student
      ? <Link to={"/etudiants/" + row.student.id}>{row.student.name}</Link> : row.input.name || "—" },
    { id: "email", label: "E-mail universitaire", render: (row) => row.input.email || "—" },
    { id: "formation", label: "Formation", render: (row) => row.formation || "—" },
    { id: "status", label: "Résultat", render: (row) => row.errors.length
      ? <div className="ui-item-copy"><Badge variant="danger">{report ? "Rejetée" : "Erreur"}</Badge><small>{row.errors.join(" ")}</small></div>
      : <Badge variant="success">{row.student ? "Importée" : "Valide"}</Badge> },
  ];

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Étudiants", to: "/etudiants" }, { label: "Import CSV" }]} />
    <PageHeader title="Import en masse d’étudiants" description="Associez les colonnes, contrôlez les lignes puis importez les dossiers valides."
      action={<Button variant="outline" onClick={() => downloadCsv("modele-etudiants.csv", studentCsvTemplate)}>
        <Download size={17} aria-hidden="true" /> Télécharger le modèle CSV
      </Button>} />
    <div className="admin-student-import-grid">
      <div className="ui-dashboard">
        <Card className="ui-panel admin-student-drop" onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
          event.preventDefault();
          const next = event.dataTransfer.files[0];
          if (next) void load(next);
        }}>
          <FileUp size={29} aria-hidden="true" />
          <h2>Déposer un fichier CSV</h2>
          <p className="ui-muted">UTF-8, séparateur virgule ou point-virgule, 10 Mo maximum.</p>
          <FileInput key={inputVersion} label="Parcourir les fichiers" accept=".csv,text/csv" disabled={submit.isPending}
            onChange={(event) => { const next = event.target.files?.[0]; if (next) void load(next); }} />
          {loading && <span role="status">Lecture du fichier…</span>}
          {error && <Alert tone="danger">{error}</Alert>}
        </Card>
        {file && <Card tone="ink" className="ui-panel">
          <div className="ui-panel-header"><strong className="admin-student-filename">{file.name}</strong>
            <Button variant="primary" size="sm" disabled={submit.isPending} onClick={clear}>Retirer le fichier</Button>
          </div>
          <span>{file.csv.rows.length} lignes de données</span>
        </Card>}
      </div>
      <Panel title="Correspondance des colonnes">
        {file ? <>
          <div className="admin-settings-fields">
            {fieldKeys.map((key) => {
              const required = requiredColumns.some((column) => column === key);
              return <Select key={key} label={csvColumns[key].label} disabled={Boolean(report) || submit.isPending}
                value={mapping[key] ?? ""} onChange={(event) => {
                  const value = event.target.value;
                  setMapping((previous) => {
                    const next = { ...previous };
                    if (value === "") delete next[key];
                    else next[key] = Number(value);
                    return next;
                  });
                  setFilter("all");
                }}>
                <option value="">{required ? "Choisir une colonne" : "Ignorer"}</option>
                {file.csv.headers.map((header, index) => <option value={index} key={index}>{index + 1} · {header}</option>)}
              </Select>;
            })}
          </div>
          {!mappingIsValid(mapping) && <Alert>Associez prénom, nom, e-mail et formation à quatre colonnes distinctes. Une colonne ne peut servir qu’une fois.</Alert>}
        </> : <p>Chargez un fichier pour afficher les colonnes détectées.</p>}
      </Panel>
    </div>
    {rows.length > 0 && <Panel title={report ? "Rapport d’importation" : "Aperçu des données"}>
      <div className="ui-inline" role="group" aria-label="Filtrer les lignes">
        <Button variant={filter === "all" ? "primary" : "outline"} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>Toutes ({rows.length})</Button>
        <Button variant={filter === "valid" ? "primary" : "outline"} aria-pressed={filter === "valid"} onClick={() => setFilter("valid")}>
          {report ? "Importées" : "Valides"} ({valid.length})
        </Button>
        <Button variant={filter === "errors" ? "primary" : "outline"} aria-pressed={filter === "errors"} onClick={() => setFilter("errors")}>
          {report ? "Rejetées" : "Erreurs"} ({rejected})
        </Button>
      </div>
      {visible.length ? <DataTable key={filter + ":" + Boolean(report)} caption="Lignes du fichier étudiant" rows={visible} columns={columns}
        rowKey={(row) => row.line} pageSize={10} /> : <EmptyState title="Aucune ligne pour ce filtre" />}
      <div className="ui-panel-header">
        <span role="status">{valid.length} {report ? "dossiers importés" : "lignes valides"} · {rejected} {report ? "lignes rejetées" : "lignes avec erreur"}</span>
        {report ? <Link className="ui-button ui-button--outline" to="/etudiants">Voir les étudiants</Link> :
          <Button variant="secondary" disabled={!valid.length} isLoading={submit.isPending}
            onClick={() => submit.mutate(preview)}>{valid.length === 1 ? "Importer la ligne valide" : "Importer les " + valid.length + " lignes valides"}</Button>}
      </div>
      {submit.error && <Alert tone="danger">{submit.error.message}</Alert>}
    </Panel>}
  </div>;
}
