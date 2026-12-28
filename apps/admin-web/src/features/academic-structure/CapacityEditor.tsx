import { Input } from "@university/ui";
import type { CapacityInput } from "@university/mocks/academic-structure/mockAcademicStructure";
import type { Group, Wave } from "@university/mocks/academic-structure/structureModels";
import { field, StructureEditor } from "./StructureEditor";

export function CapacityEditor({ title, unit, onClose, onSave }: {
  title: string;
  unit?: Wave | Group;
  onClose: () => void;
  onSave: (input: CapacityInput) => void;
}) {
  return <StructureEditor title={title} unit={unit} onClose={onClose} onSave={(data) =>
    onSave({ code: field(data, "code"), label: field(data, "label"), capacity: Number(field(data, "capacity")), archived: data.has("archived") })}>
    <Input name="capacity" label="Capacité" type="number" min={1} max={9999} defaultValue={unit?.capacity ?? 20} required />
  </StructureEditor>;
}
