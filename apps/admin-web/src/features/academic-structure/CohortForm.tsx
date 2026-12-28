import { useState } from "react";
import { Alert, Button, Input, Select } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { programsForEnrollment, type CohortInput } from "@university/mocks/academic-structure/mockAcademicStructure";
import { cohortStatuses, type AcademicStructure, type Cohort, type CohortStatus } from "@university/mocks/academic-structure/structureModels";
import { field } from "./StructureEditor";

export function CohortForm({ structure, cohort, onSave, onCancel }: {
  structure: AcademicStructure;
  cohort?: Cohort;
  onSave: (data: CohortInput) => void;
  onCancel: () => void;
}) {
  const [programId, setProgramId] = useState(cohort?.programId ?? "");
  const [error, setError] = useState("");
  const years = enrollmentYears();
  const eligible = programsForEnrollment(structure);
  const program = structure.programs.find(({ id }) => id === programId);

  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      onSave({
        code: field(data, "code"), label: field(data, "label"), year: field(data, "year"),
        programId, level: Number(field(data, "level")), schedule: field(data, "schedule"),
        capacity: Number(field(data, "capacity")), status: field(data, "status") as CohortStatus,
      });
    } catch (failure) { setError((failure as Error).message); }
  }}>
    <div className="admin-settings-fields">
      <Input name="code" label="Code" required disabled={Boolean(cohort)} defaultValue={cohort?.code} maxLength={20} />
      <Input name="label" label="Intitulé" required defaultValue={cohort?.label} maxLength={120} />
      <Select name="year" label="Année universitaire" defaultValue={cohort?.year ?? years[0] ?? ""} disabled={Boolean(cohort)} required>
        {!years.length && <option value="">Aucune année ouverte</option>}
        {years.map((year) => <option key={year}>{year}</option>)}
      </Select>
      <Select name="program" label="Formation" value={programId} disabled={Boolean(cohort)} required onChange={(event) => setProgramId(event.target.value)}>
        <option value="">Choisir une formation</option>
        {(cohort && program ? [program] : eligible).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </Select>
      <Select key={programId} name="level" label="Niveau" defaultValue={cohort?.level ?? ""} disabled={Boolean(cohort)} required>
        <option value="">Choisir un niveau</option>
        {program?.levels.filter((entry) => !entry.archived || entry.number === cohort?.level).map(({ number, label }) =>
          <option key={number} value={number}>{label}</option>)}
      </Select>
      <Input name="capacity" label="Capacité" type="number" min={1} max={9999} defaultValue={cohort?.capacity ?? 60} required />
    </div>
    <div className="admin-settings-fields">
      <Input name="schedule" label="Créneau habituel" defaultValue={cohort?.schedule} maxLength={120} />
      <Select name="status" label="Statut de la classe" defaultValue={cohort?.status ?? "planned"} required>
        {Object.entries(cohortStatuses).filter(([status]) => cohort || status === "planned" || status === "active")
          .map(([status, label]) => <option key={status} value={status}>{label}</option>)}
      </Select>
    </div>
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" onClick={onCancel}>Annuler</Button>
      <Button type="submit" disabled={!cohort && (!years.length || !eligible.length)}>{cohort ? "Enregistrer la classe" : "Créer la classe"}</Button>
    </div>
  </form>;
}
