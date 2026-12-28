import { useState } from "react";
import { Alert, Badge, Button, DataTable, EmptyState, Input, Panel, SearchInput, Select, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { formatMark } from "@university/mocks/attendance/attendanceModels";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { teacherName } from "@university/mocks/teachers/teacherModels";
import { ExamFormDialog } from "./ExamFormDialog";
import { examAttendance } from "@university/mocks/exams/examAttendance";
import { copyStatuses, type ExamCopy } from "@university/mocks/exams/examExecutionModels";
import type { ExamPaper } from "@university/mocks/exams/examModels";
import { executionEvaluations, mockExamExecution } from "@university/mocks/exams/mockExamExecution";

export function PaperCopies({ paper, active, onChange }: { paper: ExamPaper; active: boolean; onChange: (paper: ExamPaper) => void }) {
  const { profile, canEditExams, canEditEvaluations } = useAdmin();
  const [setup, setSetup] = useState(false);
  const [target, setTarget] = useState<ExamCopy>();
  const [query, setQuery] = useState("");
  const { collection } = paper;
  const sheet = examAttendance(paper.id);
  const canPrepare = active && canEditExams && canEditEvaluations && sheet?.status === "validated";
  const editable = active && canEditExams && !collection?.reviewed && !collection?.transmitted;
  const candidates = new Map(paper.candidates.map(({ studentId, name }) => [studentId, name]));
  const evaluations = setup ? executionEvaluations(paper) : [];
  const teachers = setup ? mockTeachers.list().teachers.filter(({ status }) => status === "active") : [];
  const visible = collection?.copies.filter(({ studentId, code }) =>
    normalizeSearch([studentId, candidates.get(studentId), code].join(" ")).includes(normalizeSearch(query))) ?? [];
  const columns: Column<ExamCopy>[] = [
    { id: "candidate", label: "Candidat", render: ({ studentId }) => <div className="ui-item-copy"><strong>{candidates.get(studentId)}</strong><small>{studentId}</small></div> },
    { id: "code", label: "Code de copie", render: ({ code }) => code },
    { id: "attendance", label: "Émargement", render: ({ studentId }) => {
      const mark = sheet?.rows.find((entry) => entry.studentId === studentId);
      return mark ? formatMark(mark) : "—";
    } },
    { id: "receipt", label: "Réception", render: ({ status, receipt }) => <div className="ui-item-copy"><Badge variant={status === "received" ? "success" : "default"}>
      {copyStatuses[status]}</Badge>{receipt?.detail && <small>{receipt.detail}</small>}</div> },
  ];
  if (editable) columns.push({ id: "action", label: "Action", render: (row) => !row.grade &&
    <Button size="sm" variant="outline" aria-label={"Réception de " + candidates.get(row.studentId)} onClick={() => setTarget(row)}>Réception</Button> });

  return <Panel title="Réception des copies"
    action={!collection && canPrepare && <Button onClick={() => setSetup(true)}>Préparer les copies</Button>}>
    {collection ? <>
      <p>{collection.anonymous ? "Correction par code anonyme" : "Correction nominative"} · {collection.copies.filter(({ status }) => status !== "pending").length} / {collection.copies.length} réceptions saisies</p>
      <SearchInput label="Rechercher une copie" value={query} onChange={(event) => setQuery(event.target.value)} />
      <DataTable key={query} caption="Registre des copies" rows={visible} columns={columns} rowKey={({ code }) => code} />
    </> : <EmptyState title="Aucun registre de copies" description={sheet?.status === "validated"
      ? "Les copies seront créées à partir de la liste des candidats validée." : "Validez l’émargement pour préparer les copies."} />}
    {setup && <ExamFormDialog title="Préparer les copies" onClose={() => setSetup(false)}
      onSave={(form) => onChange(mockExamExecution.prepareCopies(paper.id, paper.revision, field(form, "evaluation"),
        field(form, "corrector"), form.has("anonymous"), profile.id))}>
      {!evaluations.length && <Alert tone="info">Créez une évaluation liée à cet enseignement dans Pédagogie → Évaluations.</Alert>}
      <Select label="Évaluation destinataire" name="evaluation" defaultValue={paper.evaluationId} required>
        <option value="">Choisir une évaluation</option>
        {evaluations.map(({ id, title, maxScore }) => <option key={id} value={id}>{title} · sur {maxScore}</option>)}
      </Select>
      <Select label="Correcteur" name="corrector" required>
        <option value="">Choisir un correcteur</option>
        {teachers.map((teacher) => <option key={teacher.id} value={teacher.id}>{teacherName(teacher)}</option>)}
      </Select>
      <label className="ui-inline"><input name="anonymous" type="checkbox" defaultChecked /> Masquer les noms dans la correction</label>
    </ExamFormDialog>}
    {target && <ExamFormDialog title={"Réception · " + candidates.get(target.studentId)} onClose={() => setTarget(undefined)}
      onSave={(form) => onChange(mockExamExecution.recordReceipt(paper.id, paper.revision, target.code,
        field(form, "status") as Exclude<ExamCopy["status"], "pending">, field(form, "reason"), profile.id))}>
      <Select label="Statut de la copie" name="status" defaultValue={target.status === "pending" ? "received" : target.status} required>
        {Object.entries(copyStatuses).filter(([value]) => value !== "pending").map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Input label="Observation" name="reason" maxLength={240} defaultValue={target.receipt?.detail} helperText="Motif obligatoire pour une copie non remise, perdue ou annulée." />
    </ExamFormDialog>}
  </Panel>;
}
