import { useState } from "react";
import { Input, Select, Textarea } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { scopeKey } from "@university/mocks/teaching/offerModels";
import { ExamFormDialog } from "./ExamFormDialog";
import { examOffers, linkedEvaluations, mockExams } from "@university/mocks/exams/mockExams";
import type { ExamPaper, ExamPeriod } from "@university/mocks/exams/examModels";

export function PaperEditor({ examId, period, yearId, actorId, paper, onChange, onClose }: {
  examId: string; period: ExamPeriod; yearId: string; actorId: string; paper?: ExamPaper;
  onChange: (paper: ExamPaper) => void; onClose: () => void;
}) {
  const offers = examOffers(yearId);
  const [offerId, setOfferId] = useState(paper?.offerId ?? "");
  const [target, setTarget] = useState(paper?.targetKey ?? "");
  const [evaluation, setEvaluation] = useState(paper?.evaluationId ?? "");
  const offer = offers.find(({ id }) => id === offerId);
  const evaluations = linkedEvaluations(offer, target);
  return <ExamFormDialog title={paper ? "Modifier la planification" : "Nouvelle épreuve"} onClose={onClose} onSave={(form) => onChange(mockExams.savePaper(examId, {
    label: field(form, "label"), offerId, targetKey: target, evaluationId: evaluation, date: field(form, "date"),
    start: field(form, "start"), end: field(form, "end"), instructions: field(form, "instructions"),
  }, actorId, paper))}>
    <Input label="Intitulé" name="label" defaultValue={paper?.label} required maxLength={120} />
    <Select label="Enseignement" value={offerId} onChange={(event) => { setOfferId(event.target.value); setTarget(""); setEvaluation(""); }} required>
      <option value="">Choisir un enseignement</option>
      {offers.map((item) => <option key={item.id} value={item.id}>{item.subjectLabel} · {item.levelLabel} · {item.id}</option>)}
    </Select>
    <Select label="Public" value={target} onChange={(event) => { setTarget(event.target.value); setEvaluation(""); }}>
      <option value="">Tous les groupes de l’enseignement</option>
      {offer?.targets.map((item) => <option key={scopeKey(item)} value={scopeKey(item)}>{item.label}</option>)}
    </Select>
    <Select label="Évaluation associée" value={evaluation} onChange={(event) => setEvaluation(event.target.value)}>
      <option value="">Aucune évaluation associée</option>
      {evaluations.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
    </Select>
    <div className="admin-settings-fields">
      <Input label="Date de l’épreuve" name="date" type="date" min={period.start} max={period.end} defaultValue={paper?.date ?? period.start} required />
      <Input label="Heure de début" name="start" type="time" defaultValue={paper?.start ?? "08:00"} required />
      <Input label="Heure de fin" name="end" type="time" defaultValue={paper?.end ?? "10:00"} required />
    </div>
    <Textarea label="Consignes et matériel autorisé" name="instructions" maxLength={1000} defaultValue={paper?.instructions} />
  </ExamFormDialog>;
}
