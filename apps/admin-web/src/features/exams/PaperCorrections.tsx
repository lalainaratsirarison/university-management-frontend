import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, DataTable, EmptyState, Input, Panel, Select, Textarea, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { justified } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { resultStatuses, scoreFormat, type ResultStatus } from "@university/mocks/evaluations/evaluationModels";
import { ExamFormDialog } from "./ExamFormDialog";
import { copyStatuses, type ExamCopy } from "@university/mocks/exams/examExecutionModels";
import type { ExamPaper } from "@university/mocks/exams/examModels";
import { mockExamExecution } from "@university/mocks/exams/mockExamExecution";

const actions = { review: "Valider les corrections", reopen: "Rouvrir les corrections", transfer: "Transmettre à la feuille de notes" } as const;

export function PaperCorrections({ paper, active, onChange }: { paper: ExamPaper; active: boolean; onChange: (paper: ExamPaper) => void }) {
  const { profile, canReadEvaluations, canEditEvaluations, canValidateGrades, canEditExams } = useAdmin();
  const [selected, setSelected] = useState<ExamCopy>();
  const [action, setAction] = useState<keyof typeof actions>();
  const { collection } = paper;
  if (!canReadEvaluations) return <EmptyState title="Accès aux corrections réservé" />;
  if (!collection) return <EmptyState title="Préparez les copies pour commencer la correction" />;
  const editable = active && canEditExams && canEditEvaluations && !collection.reviewed && !collection.transmitted;
  const validate = active && canValidateGrades && !collection.transmitted;
  const corrected = collection.copies.filter(({ grade }) => grade).length;
  const rows = [...collection.copies].sort((a, b) => a.code.localeCompare(b.code));
  const columns: Column<ExamCopy>[] = [
    { id: "code", label: "Copie", render: ({ code, studentId }) => <div className="ui-item-copy">
      <strong>{code}</strong>{!collection.anonymous && <small>{paper.candidates.find((candidate) => candidate.studentId === studentId)?.name}</small>}
    </div> },
    { id: "receipt", label: "Réception", render: ({ status }) => copyStatuses[status] },
    { id: "grade", label: "Résultat", render: ({ grade }) => {
      if (!grade) return "À corriger";
      return grade.status === "scored" && grade.rawScore !== null ? scoreFormat.format(grade.rawScore) + " / " + collection.maxScore : resultStatuses[grade.status];
    } },
  ];
  if (editable) columns.push({ id: "action", label: "Action", render: (row) => row.status !== "pending" &&
    <Button variant="outline" size="sm" aria-label={"Corriger " + row.code} onClick={() => setSelected(row)}>Corriger</Button> });
  return <Panel title="Correction des copies" action={<Badge variant={collection.transmitted ? "success" : "default"}>
    {collection.transmitted ? "Résultats transmis" : collection.reviewed ? "Corrections validées" : corrected + " / " + rows.length + " corrigées"}
  </Badge>}>
    <p>{collection.corrector.name} · Barème sur {collection.maxScore} · {collection.anonymous ? "Correction par code anonyme" : "Correction nominative"}</p>
    <DataTable caption="Copies à corriger" rows={rows} columns={columns} rowKey={({ code }) => code} />
    <div className="ui-inline">
      {validate && !collection.reviewed && <Button disabled={corrected !== rows.length} onClick={() => setAction("review")}>{actions.review}</Button>}
      {validate && collection.reviewed && <>
        <Button variant="outline" onClick={() => setAction("reopen")}>{actions.reopen}</Button>
        <Button onClick={() => setAction("transfer")}>{actions.transfer}</Button>
      </>}
      {collection.transmitted && <Link className="ui-button ui-button--outline" to={"/evaluations/" + collection.evaluationId + "/notes"}>Ouvrir la feuille de notes</Link>}
    </div>
    {selected && <CorrectionEditor paper={paper} copy={selected} maxScore={collection.maxScore} onClose={() => setSelected(undefined)} onChange={onChange} />}
    {action && <ExamFormDialog title={actions[action]} submit="Confirmer" onClose={() => setAction(undefined)} onSave={(form) => {
      if (action === "review") onChange(mockExamExecution.review(paper.id, paper.revision, profile.id));
      else if (action === "reopen") onChange(mockExamExecution.reopen(paper.id, paper.revision, field(form, "reason"), profile.id));
      else onChange(mockExamExecution.transfer(paper.id, paper.revision, profile.id));
    }}>
      {action === "reopen" ? <Input label="Motif de la réouverture" name="reason" maxLength={240} required /> :
        <p>{action === "review" ? "Les corrections seront verrouillées avant transfert." : "Les résultats seront réassociés aux candidats et versés dans la feuille de notes en saisie."}</p>}
    </ExamFormDialog>}
  </Panel>;
}

function CorrectionEditor({ paper, copy, maxScore, onClose, onChange }: {
  paper: ExamPaper; copy: ExamCopy; maxScore: number; onClose: () => void; onChange: (paper: ExamPaper) => void;
}) {
  const { profile } = useAdmin();
  const attendance = mockAttendance.list();
  const roll = attendance.sheets.find(({ examPaperId }) => examPaperId === paper.id);
  const mark = roll?.rows.find(({ studentId }) => studentId === copy.studentId);
  const absent = mark?.status === "absent";
  const approved = roll && mark && justified(attendance.proofs, roll.occurrence.id, mark);
  const choices: ResultStatus[] = copy.status === "received" ? ["scored"] :
    absent ? ["scored", ...(approved ? ["justified" as const] : ["absent" as const, "justified" as const]), "exempt"] : ["scored", "exempt"];
  const preferred = copy.status === "received" || !absent ? "scored" : approved ? "justified" : "absent";
  const [status, setStatus] = useState<ResultStatus>(copy.grade && choices.includes(copy.grade.status) ? copy.grade.status : preferred);
  return <ExamFormDialog title={"Correction · " + copy.code} onClose={onClose} onSave={(form) => onChange(mockExamExecution.recordGrade(paper.id, paper.revision, copy.code, {
    status, rawScore: status === "scored" ? Number(field(form, "score")) : null, comment: field(form, "comment"),
  }, profile.id))}>
    <Select label="Résultat" value={status} onChange={(event) => setStatus(event.target.value as ResultStatus)}>
      {choices.map((id) => <option key={id} value={id}>{resultStatuses[id]}</option>)}
    </Select>
    {status === "scored" && <Input label={"Note sur " + maxScore} name="score" type="number" min={0} max={maxScore} step={0.01}
      defaultValue={copy.grade?.rawScore ?? ""} required />}
    <Textarea label={copy.status === "received" ? "Observation" : "Motif du résultat"} name="comment" maxLength={240}
      defaultValue={copy.grade?.comment} required={copy.status !== "received"} rows={3} />
  </ExamFormDialog>;
}
