import { useState } from "react";
import { Alert, Badge, Button, DataTable, Input, Panel, SearchInput, Select, type Column } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { ExamFormDialog } from "./ExamFormDialog";
import { activeCandidates, type ExamCandidate, type ExamPaper } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";

export function PaperCandidates({ paper, actorId, editable, onChange }: {
  paper: ExamPaper; actorId: string; editable: boolean; onChange: (paper: ExamPaper) => void;
}) {
  const [dialog, setDialog] = useState<"refresh" | "add" | "validate">();
  const [excluded, setExcluded] = useState<ExamCandidate>();
  const [query, setQuery] = useState("");
  const eligible = mockStudents.list().filter((student) => student.status !== "suspended"
    && student.enrollments.some(({ year, status }) => year === paper.yearId && (status === "active" || status === "completed"))
    && !paper.candidates.some(({ studentId, excluded: skip }) => studentId === student.id && !skip));
  const visible = paper.candidates.filter(({ studentId, name }) => normalizeSearch(name + " " + studentId).includes(normalizeSearch(query)));
  const columns: Column<ExamCandidate>[] = [
    { id: "candidate", label: "Candidat", render: ({ name, studentId }) => <div className="ui-item-copy"><strong>{name}</strong><small>{studentId}</small></div> },
    { id: "place", label: "Salle et place", render: ({ roomId, seat }) => seat ? (paper.rooms.find((room) => room.roomId === roomId)?.label ?? roomId) + " · " + seat : "—" },
    { id: "status", label: "Dossier", render: ({ reason, excluded: skip }) => <div className="ui-item-copy">
      <Badge variant={skip ? "warning" : "default"}>{skip ? "Exclu" : reason ? "Admission exceptionnelle" : "Éligible"}</Badge>
      {reason && <small>{reason}</small>}</div> },
  ];
  if (editable) columns.push({ id: "action", label: "Action", render: (row) => !row.excluded && <Button variant="outline" size="sm"
    onClick={() => setExcluded(row)} aria-label={"Exclure " + row.name}>Exclure</Button> });
  return <Panel title="Candidats" action={<Badge variant={paper.rosterValidated ? "success" : "default"}>{paper.rosterValidated ? "Liste validée" : "À vérifier"}</Badge>}>
    <p>{activeCandidates(paper).length} candidats éligibles</p>
    {editable && <div className="ui-inline">
      <Button variant="outline" onClick={() => setDialog("refresh")}>Charger les inscrits</Button>
      <Button variant="outline" onClick={() => setDialog("add")}>Ajouter un candidat</Button>
      <Button disabled={paper.rosterValidated || !activeCandidates(paper).length} onClick={() => setDialog("validate")}>Valider la liste</Button>
    </div>}
    <SearchInput label="Rechercher un candidat" value={query} onChange={(event) => setQuery(event.target.value)} />
    <DataTable key={query} caption="Liste des candidats" columns={columns} rows={visible} rowKey={({ studentId }) => studentId} />
    {dialog === "refresh" && <ExamFormDialog title="Charger les inscrits" submit="Confirmer" onClose={() => setDialog(undefined)}
      onSave={() => onChange(mockExams.loadCandidates(paper.id, paper.revision, actorId))}>
      <p>Le public sera actualisé depuis les inscriptions. Les décisions exceptionnelles seront conservées et le placement sera réinitialisé.</p>
    </ExamFormDialog>}
    {dialog === "validate" && <ExamFormDialog title="Valider la liste" submit="Confirmer" onClose={() => setDialog(undefined)}
      onSave={() => onChange(mockExams.validateRoster(paper.id, paper.revision, actorId))}>
      <p>Confirmez la liste des {activeCandidates(paper).length} candidats autorisés.</p>
    </ExamFormDialog>}
    {dialog === "add" && <ExamFormDialog title="Ajouter un candidat" onClose={() => setDialog(undefined)}
      onSave={(form) => onChange(mockExams.changeCandidate(paper.id, paper.revision, field(form, "student"), false, field(form, "reason"), actorId))}>
      {!eligible.length && <Alert tone="info">Aucun autre étudiant inscrit dans cette année.</Alert>}
      <Select label="Étudiant" name="student" required>
        <option value="">Choisir un étudiant</option>
        {eligible.map(({ id, name }) => <option key={id} value={id}>{name} · {id}</option>)}
      </Select>
      <Input label="Motif" name="reason" maxLength={240} required />
    </ExamFormDialog>}
    {excluded && <ExamFormDialog title={"Exclure " + excluded.name} onClose={() => setExcluded(undefined)}
      onSave={(form) => onChange(mockExams.changeCandidate(paper.id, paper.revision, excluded.studentId, true, field(form, "reason"), actorId))}>
      <Input label="Motif" name="reason" maxLength={240} required />
    </ExamFormDialog>}
  </Panel>;
}
