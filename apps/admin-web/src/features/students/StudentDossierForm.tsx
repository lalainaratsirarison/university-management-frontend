import { useState } from "react";
import { Alert, Badge, Button, Input, Select, Toggle } from "@university/ui";
import { mockAcademicStructure, programsForEnrollment } from "@university/mocks/academic-structure/mockAcademicStructure";
import { enrollmentYears } from "@university/mocks/students/annualEnrollment";
import type { Student } from "@university/mocks/students/models";
import type { NewStudent, StudentIdentity } from "@university/mocks/students/studentInputs";

type Submission = StudentIdentity & Pick<NewStudent, "faculty" | "year" | "level"> & { suspended: boolean };

export function StudentDossierForm({ student, pending, error, onCancel, onSave }: {
  student?: Student;
  pending: boolean;
  error?: string;
  onCancel: () => void;
  onSave: (input: Submission) => void;
}) {
  const years = enrollmentYears();
  const [structure] = useState(mockAcademicStructure.list);
  const programs = programsForEnrollment(structure);
  const [programId, setProgramId] = useState("");
  const levels = programs.find(({ id }) => id === programId)?.levels.filter(({ archived }) => !archived) ?? [];
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? "");
    onSave({
      name: student ? read("name") : read("firstName") + " " + read("lastName"), email: read("email"),
      birthDate: read("birthDate"), city: read("city"), phone: read("phone"), scholarship: fields.has("scholarship"),
      faculty: read("faculty"), year: read("year"), level: Number(read("level")), suspended: fields.has("suspended"),
    });
  }}>
    {student ? <>
      <div><Badge>{student.id}</Badge></div>
      <Input name="name" label="Nom complet" defaultValue={student.name} required maxLength={120} disabled={pending} />
    </> : <div className="admin-settings-fields">
      <Input name="firstName" label="Prénom" required maxLength={60} disabled={pending} />
      <Input name="lastName" label="Nom" required maxLength={59} disabled={pending} />
    </div>}
    <Input name="email" label="E-mail universitaire" type="email" defaultValue={student?.email} required maxLength={254} disabled={pending} />
    <div className="admin-settings-fields">
      <Input name="birthDate" label="Date de naissance" type="date" defaultValue={student?.birthDate} disabled={pending} />
      <Input name="phone" label="Téléphone" type="tel" defaultValue={student?.phone ?? ""} maxLength={35} disabled={pending} />
    </div>
    <Input name="city" label="Ville de résidence" defaultValue={student?.city} maxLength={100} disabled={pending} />
    {!student && <>
      <div className="admin-settings-fields">
        <Select name="faculty" label="Formation" value={programId} onChange={(event) => setProgramId(event.target.value)} required disabled={pending}>
          <option value="" disabled>Choisir une formation</option>
          {programs.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </Select>
        <Select name="year" label="Année universitaire" defaultValue={years[0] ?? ""} required disabled={pending || !years.length}>
          {!years.length && <option value="">Aucune année ouverte</option>}
          {years.map((year) => <option key={year}>{year}</option>)}
        </Select>
      </div>
      <Select key={programId} name="level" label="Niveau" defaultValue={levels[0]?.number ?? ""} disabled={pending || !levels.length} required>
        {!levels.length && <option value="">Choisir d’abord une formation</option>}
        {levels.map(({ number, label }) => <option value={number} key={number}>{label}</option>)}
      </Select>
      <p className="ui-muted">L’inscription annuelle sera créée en attente de validation.</p>
    </>}
    <Toggle name="scholarship" defaultChecked={student?.scholarship} disabled={pending}>Bourse</Toggle>
    {student && <Toggle name="suspended" defaultChecked={student.status === "suspended"} disabled={pending}>Dossier suspendu</Toggle>}
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" disabled={pending} onClick={onCancel}>Annuler</Button>
      <Button type="submit" variant="secondary" isLoading={pending} disabled={!student && (!years.length || !programs.length)}>{student ? "Enregistrer le dossier" : "Créer le dossier"}</Button>
    </div>
  </form>;
}
