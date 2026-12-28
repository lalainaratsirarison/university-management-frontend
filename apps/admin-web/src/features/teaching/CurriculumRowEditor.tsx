import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Dialog, Input, Select, Toggle } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../academic-structure/StructureEditor";
import type { Curriculum, CurriculumRow, CurriculumRowInput, TeachingUnit } from "@university/mocks/teaching/curriculumModels";
import { semesters } from "@university/mocks/teaching/mockCurricula";
import { mockSubjects } from "@university/mocks/teaching/subjectCatalog";

export function CurriculumRowEditor({ curriculum, units, row, onSave, onClose }: {
  curriculum: Curriculum; units: TeachingUnit[]; row?: CurriculumRow;
  onSave: (input: CurriculumRowInput) => void; onClose: () => void;
}) {
  const [unitId, setUnitId] = useState(row?.unitId ?? "");
  const [error, setError] = useState("");
  const program = mockAcademicStructure.list().programs.find(({ id }) => id === curriculum.programId);
  const periods = semesters(curriculum.yearId);
  const available = units.filter(({ archived, programId }) => !archived && (!programId || programId === curriculum.programId));
  const unit = available.find(({ id }) => id === unitId);
  const subjects = mockSubjects.list().filter(({ id, archived, programId }) =>
    !archived && (!programId || programId === curriculum.programId) && unit?.subjectIds.includes(id));

  return <Dialog open title={row ? "Modifier l’EC du programme" : "Ajouter un EC au programme"} onClose={onClose}>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      try {
        onSave({ level: Number(field(data, "level")), periodId: field(data, "period"), unitId, subjectId: field(data, "subject"),
          credits: Number(field(data, "credits")), coefficient: Number(field(data, "coefficient")), hours: Number(field(data, "hours")),
          minimumGrade: Number(field(data, "grade")), mandatory: data.has("mandatory") });
      } catch (failure) { setError((failure as Error).message); }
    }}>
      <div className="admin-settings-fields">
        <Select label="Niveau" name="level" defaultValue={row?.level ?? ""} required>
          <option value="">Choisir un niveau</option>
          {program?.levels.filter(({ archived }) => !archived).map(({ number, label }) => <option key={number} value={number}>{label}</option>)}
        </Select>
        <Select label="Semestre" name="period" defaultValue={row?.periodId ?? ""} required>
          <option value="">Choisir un semestre</option>
          {periods.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Unité d’enseignement" value={unitId} required onChange={(event) => setUnitId(event.target.value)}>
          <option value="">Choisir une UE</option>
          {available.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select key={unitId} label="Élément constitutif" name="subject" defaultValue={unitId === row?.unitId ? row?.subjectId : ""} required>
          <option value="">Choisir un EC</option>
          {subjects.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Input label="Crédits ECTS" name="credits" type="number" min={0} max={60} step={0.01} defaultValue={row?.credits ?? 3} required />
        <Input label="Coefficient" name="coefficient" type="number" min={0.01} max={100} step={0.01} defaultValue={row?.coefficient ?? 1} required />
        <Input label="Volume prévu (heures)" name="hours" type="number" min={0.01} max={999} step={0.01} defaultValue={row?.hours ?? 24} required />
        <Input label="Note minimale sur 20" name="grade" type="number" min={0} max={20} step={0.01} defaultValue={row?.minimumGrade ?? 10} required />
      </div>
      <Toggle name="mandatory" defaultChecked={row?.mandatory ?? true}>Obligatoire</Toggle>
      {!periods.length && <Alert tone="info">Ajoutez un semestre au <Link to={"/annees-universitaires/" + curriculum.yearId + "/calendrier"}>calendrier de l’année</Link>.</Alert>}
      {(!available.length || (unit && !subjects.length)) && <Alert tone="info">Vérifiez les éléments constitutifs dans le <Link to="/ues">référentiel des UE</Link>.</Alert>}
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={onClose}>Annuler</Button>
        <Button type="submit" disabled={!periods.length || !subjects.length}>Enregistrer l’EC</Button></div>
    </form>
  </Dialog>;
}
