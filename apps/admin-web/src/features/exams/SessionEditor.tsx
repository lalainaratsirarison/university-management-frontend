import { Input, Select, Textarea } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { field } from "../academic-structure/StructureEditor";
import { ExamFormDialog } from "./ExamFormDialog";
import { noticePolicies, type ExamSession, type NoticePolicy } from "@university/mocks/exams/examModels";
import { examSessionTypes, mockExams } from "@university/mocks/exams/mockExams";

export function SessionEditor({ session, actorId, onChange, onClose }: {
  session?: ExamSession; actorId: string; onChange: (session: ExamSession) => void; onClose: () => void;
}) {
  const years = enrollmentYears();
  const types = examSessionTypes();
  return <ExamFormDialog title={session ? "Modifier la session" : "Nouvelle session"} onClose={onClose} onSave={(form) => onChange(mockExams.saveSession({
    code: session?.code ?? field(form, "code"), label: field(form, "label"), yearId: field(form, "year"), type: field(form, "type"),
    start: field(form, "start"), end: field(form, "end"), description: field(form, "description"),
    noticePolicy: field(form, "policy") as NoticePolicy,
  }, actorId, session))}>
    {!session && <Input label="Code" name="code" maxLength={24} required />}
    <Input label="Intitulé" name="label" defaultValue={session?.label} maxLength={120} required />
    <div className="admin-settings-fields">
      <Select label="Année universitaire" name="year" defaultValue={session?.yearId ?? years[0]} required>
        {years.map((year) => <option key={year}>{year}</option>)}
      </Select>
      <Select label="Type de session" name="type" defaultValue={session?.type ?? types[0]?.code} required>
        {session && !types.some(({ code }) => code === session.type) && <option value={session.type}>{session.typeLabel}</option>}
        {types.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
      </Select>
      <Input label="Début" name="start" type="date" defaultValue={session?.start} required />
      <Input label="Fin" name="end" type="date" defaultValue={session?.end} required />
    </div>
    <Select label="Convocations" name="policy" defaultValue={session?.noticePolicy ?? "optional"}>
      {Object.entries(noticePolicies).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
    </Select>
    <Textarea label="Description" name="description" defaultValue={session?.description} maxLength={500} />
  </ExamFormDialog>;
}
