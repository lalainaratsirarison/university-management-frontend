import { useState } from "react";
import { Button, DataTable, Input, Panel, Select, type Column } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { teacherName } from "@university/mocks/teachers/teacherModels";
import { ExamFormDialog } from "./ExamFormDialog";
import { activeCandidates, type ExamPaper, type ExamRoom } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";

export function PaperRooms({ paper, actorId, editable, onChange }: {
  paper: ExamPaper; actorId: string; editable: boolean; onChange: (paper: ExamPaper) => void;
}) {
  const [editing, setEditing] = useState<ExamRoom | "new">();
  const [removing, setRemoving] = useState<ExamRoom>();
  const [placing, setPlacing] = useState(false);
  const [resourceId, setResourceId] = useState("");
  const selected = editing === "new" ? undefined : editing;
  const resources = mockSchedule.list().rooms.filter(({ id, archived }) =>
    !archived && (id === selected?.roomId || !paper.rooms.some(({ roomId }) => roomId === id)));
  const resource = resources.find(({ id }) => id === resourceId);
  const reserved = new Set(paper.rooms.filter(({ roomId }) => roomId !== selected?.roomId).flatMap(({ proctors }) => proctors.map(({ id }) => id)));
  const staff = mockTeachers.list().teachers.filter(({ id, status }) => status === "active" && !reserved.has(id));
  const inputs = paper.rooms.map(({ roomId, seats, proctors }) => ({ roomId, seats, proctorIds: proctors.map(({ id }) => id) }));
  const candidates = activeCandidates(paper);
  const columns: Column<ExamRoom>[] = [
    { id: "room", label: "Salle", render: ({ label, location }) => <div className="ui-item-copy"><strong>{label}</strong><small>{location}</small></div> },
    { id: "seats", label: "Places occupées", render: ({ roomId, seats }) => candidates.filter((row) => row.roomId === roomId).length + " / " + seats },
    { id: "staff", label: "Surveillants", render: ({ proctors }) => proctors.map(({ name }) => name).join(", ") || "À affecter" },
  ];
  if (editable) columns.push({ id: "actions", label: "Actions", render: (row) => <div className="ui-inline">
    <Button size="sm" variant="outline" aria-label={"Modifier " + row.label} onClick={() => { setResourceId(row.roomId); setEditing(row); }}>Modifier</Button>
    <Button size="sm" variant="ghost" aria-label={"Retirer " + row.label} onClick={() => setRemoving(row)}>Retirer</Button>
  </div> });
  return <Panel title="Salles et surveillance">
    {editable && <div className="ui-inline">
      <Button variant="outline" onClick={() => { setResourceId(""); setEditing("new"); }}>Ajouter une salle</Button>
      <Button disabled={!paper.rosterValidated || !paper.rooms.length} onClick={() => setPlacing(true)}>Placer les candidats</Button>
    </div>}
    <DataTable caption="Salles et surveillants de l’épreuve" columns={columns} rows={paper.rooms} rowKey={({ roomId }) => roomId} />
    {editing && <ExamFormDialog title={selected ? "Modifier la salle" : "Ajouter une salle"} onClose={() => setEditing(undefined)} onSave={(form) => {
      const replacement = { roomId: resourceId, seats: Number(field(form, "seats")), proctorIds: form.getAll("proctors").map(String) };
      const updated = selected ? inputs.map((room) => room.roomId === selected.roomId ? replacement : room) : [...inputs, replacement];
      onChange(mockExams.saveRooms(paper.id, paper.revision, updated, actorId));
    }}>
      <Select label="Salle" value={resourceId} onChange={(event) => setResourceId(event.target.value)} required>
        <option value="">Choisir une salle</option>
        {resources.map(({ id, label, seats }) => <option key={id} value={id}>{label} · {seats} places</option>)}
      </Select>
      <Input key={resourceId} label="Places réservées" name="seats" type="number" min={1} max={resource?.seats}
        defaultValue={resourceId === selected?.roomId ? selected?.seats : resource?.seats} required />
      <fieldset className="ui-stack">
        <legend>Surveillants</legend>
        {staff.map((teacher) => <label key={teacher.id} className="ui-inline"><input type="checkbox" name="proctors" value={teacher.id}
          defaultChecked={selected?.proctors.some(({ id }) => id === teacher.id)} />{teacherName(teacher)}</label>)}
      </fieldset>
      <p>Le placement devra être recalculé après la modification des salles.</p>
    </ExamFormDialog>}
    {removing && <ExamFormDialog title={"Retirer " + removing.label} submit="Confirmer" onClose={() => setRemoving(undefined)}
      onSave={() => onChange(mockExams.saveRooms(paper.id, paper.revision, inputs.filter(({ roomId }) => roomId !== removing.roomId), actorId))}>
      <p>Le placement des candidats sera réinitialisé.</p>
    </ExamFormDialog>}
    {placing && <ExamFormDialog title="Placer les candidats" submit="Confirmer" onClose={() => setPlacing(false)}
      onSave={() => onChange(mockExams.place(paper.id, paper.revision, actorId))}>
      <p>Les candidats seront répartis par ordre alphabétique dans les salles réservées, avec une place numérotée par candidat.</p>
    </ExamFormDialog>}
  </Panel>;
}
