import { useState } from "react";
import { Alert, Button, Input, Select } from "@university/ui";
import type { Account } from "@university/mocks/accounts/models";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../academic-structure/StructureEditor";
import { teacherAccounts } from "@university/mocks/teachers/mockTeachers";
import { teacherStatuses, teacherTypes, type Teacher, type TeacherInput } from "@university/mocks/teachers/teacherModels";

export function TeacherForm({ teacher, teachers, accounts, canLinkAccount, onSave, onCancel }: {
  teacher?: Teacher;
  teachers: readonly Teacher[];
  accounts: readonly Account[];
  canLinkAccount: boolean;
  onSave: (input: TeacherInput) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  const structure = mockAcademicStructure.list();
  const departments = structure.departments.filter((department) => department.id === teacher?.departmentId ||
    (!department.archived && structure.faculties.some(({ id, archived }) => id === department.facultyId && !archived)));
  const availableAccounts = teacherAccounts(accounts).filter((account) => !teachers.some(({ id, accountId }) => id !== teacher?.id && accountId === account.id));
  const linked = accounts.find(({ id }) => id === teacher?.accountId);
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      onSave({ firstName: field(data, "firstName"), lastName: field(data, "lastName"), email: field(data, "email"),
        phone: field(data, "phone"), title: field(data, "title"), departmentId: field(data, "department"),
        specialty: field(data, "specialty"), type: field(data, "type") as TeacherInput["type"],
        status: field(data, "status") as TeacherInput["status"], accountId: field(data, "account") });
    } catch (failure) { setError((failure as Error).message); }
  }}>
    <fieldset className="admin-teacher-fieldset"><legend>Identité et coordonnées</legend>
      <div className="admin-settings-fields">
        <Input label="Prénom" name="firstName" defaultValue={teacher?.firstName} required maxLength={60} />
        <Input label="Nom" name="lastName" defaultValue={teacher?.lastName} required maxLength={60} />
        <Input label="E-mail professionnel" name="email" type="email" defaultValue={teacher?.email} required maxLength={254} />
        <Input label="Téléphone" name="phone" type="tel" defaultValue={teacher?.phone} maxLength={35} />
      </div>
    </fieldset>
    <fieldset className="admin-teacher-fieldset"><legend>Profil professionnel</legend>
      <div className="admin-settings-fields">
        <Select label="Département" name="department" defaultValue={teacher?.departmentId ?? ""} required>
          <option value="">Choisir un département</option>
          {departments.map(({ id, label, facultyId }) =>
            <option key={id} value={id}>{label} · {structure.faculties.find((faculty) => faculty.id === facultyId)?.label}</option>)}
        </Select>
        <Input label="Fonction" name="title" defaultValue={teacher?.title} maxLength={100} />
        <Input label="Spécialité" name="specialty" defaultValue={teacher?.specialty} maxLength={100} />
        <Select label="Type de contrat" name="type" defaultValue={teacher?.type ?? "permanent"}>
          {Object.entries(teacherTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        <Select label="Statut" name="status" defaultValue={teacher?.status ?? "active"}>
          {Object.entries(teacherStatuses).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        {canLinkAccount && <Select label="Compte utilisateur" name="account" defaultValue={teacher?.accountId ?? ""}>
          <option value="">Aucun compte rattaché</option>
          {linked && !availableAccounts.some(({ id }) => id === linked.id) && <option value={linked.id}>{linked.email} · compte indisponible</option>}
          {teacher?.accountId && !linked && <option value={teacher.accountId}>{teacher.accountId} · compte indisponible</option>}
          {availableAccounts.map(({ id, email }) => <option key={id} value={id}>{email}</option>)}
        </Select>}
      </div>
    </fieldset>
    {!canLinkAccount && <input type="hidden" name="account" value={teacher?.accountId ?? ""} />}
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions"><Button variant="outline" onClick={onCancel}>Annuler</Button>
      <Button type="submit" disabled={!departments.length}>{teacher ? "Enregistrer la fiche" : "Créer la fiche"}</Button></div>
  </form>;
}
