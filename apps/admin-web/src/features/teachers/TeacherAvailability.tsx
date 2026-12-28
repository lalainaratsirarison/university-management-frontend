import { useState } from "react";
import { Alert, Button, Dialog, EmptyState, Input, Panel, Select } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { weekdays, type Availability, type Teacher } from "@university/mocks/teachers/teacherModels";

export function TeacherAvailability({ teacher, actorId, canEdit, onChange }: {
  teacher: Teacher;
  actorId: string;
  canEdit: boolean;
  onChange: (data: ReturnType<typeof mockTeachers.list>) => void;
}) {
  const [selection, setSelection] = useState<Availability | "new">();
  const [removing, setRemoving] = useState<Availability>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const editable = canEdit && teacher.status !== "archived";
  const entries = [...teacher.availability].sort((a, b) => a.weekday - b.weekday || a.start.localeCompare(b.start));
  const selected = selection === "new" ? undefined : selection;

  return <Panel title="Disponibilités hebdomadaires" action={editable && <Button variant="outline" size="sm"
    onClick={() => { setError(""); setSelection("new"); }}>Ajouter un créneau</Button>}>
    {message && <Alert tone="success">{message}</Alert>}
    {entries.length ? <ul className="admin-structure-list">{entries.map((entry) => <li key={entry.id}>
      <div className="ui-item-copy"><strong>{weekdays[entry.weekday]}</strong><small>{entry.start} à {entry.end}</small></div>
      {editable && <>
        <Button variant="ghost" size="sm" aria-label={"Modifier " + weekdays[entry.weekday] + " à " + entry.start}
          onClick={() => { setError(""); setSelection(entry); }}>Modifier</Button>
        <Button variant="ghost" size="sm" aria-label={"Retirer " + weekdays[entry.weekday] + " à " + entry.start}
          onClick={() => { setError(""); setRemoving(entry); }}>Retirer</Button>
      </>}
    </li>)}</ul> : <EmptyState title="Aucune disponibilité renseignée" />}
    {selection && <Dialog open title={selected ? "Modifier la disponibilité" : "Ajouter une disponibilité"} onClose={() => setSelection(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          onChange(mockTeachers.saveAvailability(teacher.id, { weekday: Number(field(data, "weekday")),
            start: field(data, "start"), end: field(data, "end") }, actorId, selected?.id));
          setSelection(undefined);
          setMessage("Disponibilité enregistrée.");
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Select label="Jour" name="weekday" defaultValue={selected?.weekday ?? 0}>
          {weekdays.map((day, index) => <option value={index} key={day}>{day}</option>)}
        </Select>
        <div className="admin-settings-fields">
          <Input label="Heure de début" name="start" type="time" defaultValue={selected?.start} required />
          <Input label="Heure de fin" name="end" type="time" defaultValue={selected?.end} required />
        </div>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setSelection(undefined)}>Annuler</Button>
          <Button type="submit">Enregistrer le créneau</Button></div>
      </form>
    </Dialog>}
    {removing && <Dialog open title="Retirer cette disponibilité ?" onClose={() => setRemoving(undefined)}>
      <p>{weekdays[removing.weekday]} de {removing.start} à {removing.end}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setRemoving(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try {
            onChange(mockTeachers.removeAvailability(teacher.id, removing.id, actorId));
            setRemoving(undefined);
            setMessage("Disponibilité retirée.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Retirer le créneau</Button></div>
    </Dialog>}
  </Panel>;
}
