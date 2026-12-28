import { Input, Select } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import type { AcademicStructure, Program } from "@university/mocks/academic-structure/structureModels";
import { field, StructureEditor } from "./StructureEditor";

export function ProgramEditor({ structure, program, actorId, onClose, onSave }: {
  structure: AcademicStructure;
  program?: Program;
  actorId: string;
  onClose: () => void;
  onSave: (next: AcademicStructure) => void;
}) {
  return <StructureEditor title={program ? "Modifier la formation" : "Nouvelle formation"} unit={program} onClose={onClose}
    onSave={(data) => onSave(mockAcademicStructure.saveUnit("programs", {
      code: field(data, "code"), label: field(data, "label"), parent: field(data, "parent"),
      tutor: field(data, "tutor"), archived: data.has("archived"),
    }, actorId, program?.id))}>
    <Select label="Département" name="parent" defaultValue={program?.departmentId ?? ""} required>
      <option value="">Choisir un département</option>
      {structure.departments.filter((item) => !item.archived || program?.departmentId === item.id).map(({ id, label, facultyId }) =>
        <option key={id} value={id}>{label} · {structure.faculties.find((faculty) => faculty.id === facultyId)?.label}</option>)}
    </Select>
    <Input label="Responsable pédagogique" name="tutor" defaultValue={program?.tutor} maxLength={120} />
  </StructureEditor>;
}
