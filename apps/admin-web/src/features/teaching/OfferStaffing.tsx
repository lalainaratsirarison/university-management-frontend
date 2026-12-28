import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Dialog, EmptyState, Input, Panel, Select } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { formatHours, teacherName } from "@university/mocks/teachers/teacherModels";
import { mockOffers } from "@university/mocks/teaching/mockOffers";
import { offerTeacherRoles, totalHours, type OfferTeacher, type TeachingOffer } from "@university/mocks/teaching/offerModels";

export function OfferStaffing({ offer, actorId, editable, canReadTeachers, onChange }: {
  offer: TeachingOffer; actorId: string; editable: boolean; canReadTeachers: boolean; onChange: (entry: TeachingOffer) => void;
}) {
  const [editor, setEditor] = useState<OfferTeacher | "new">();
  const [removing, setRemoving] = useState<OfferTeacher>();
  const [error, setError] = useState("");
  const selected = editor === "new" ? undefined : editor;
  const available = mockTeachers.list().teachers.filter((entry) => entry.status === "active" && !offer.team.some(({ teacherId }) => teacherId === entry.id));
  const open = (value: OfferTeacher | "new") => { setError(""); setEditor(value); };
  const remaining = Math.round((offer.hours - totalHours(offer.team)) * 100) / 100;

  return <Panel title="Enseignants affectés"
    action={editable && <Button variant="outline" size="sm" onClick={() => open("new")}>Ajouter un enseignant</Button>}>
    <p className="ui-muted">{formatHours(remaining)} à répartir</p>
    {offer.team.length ? <ul className="admin-structure-list">{offer.team.map((entry) => <li key={entry.teacherId}>
      <div className="ui-item-copy">
        <strong>{canReadTeachers ? <Link to={"/enseignants/" + entry.teacherId}>{entry.name}</Link> : entry.name}</strong>
        <small>{offerTeacherRoles[entry.role]} · {formatHours(entry.hours)}</small>
      </div>
      {editable && <>
        <Button variant="ghost" size="sm" aria-label={"Modifier " + entry.name} onClick={() => open(entry)}>Modifier</Button>
        <Button variant="ghost" size="sm" aria-label={"Retirer " + entry.name}
          onClick={() => { setError(""); setRemoving(entry); }}>Retirer</Button>
      </>}
    </li>)}</ul> : <EmptyState title="Aucun enseignant affecté" />}
    {editor && <Dialog title={selected ? "Modifier la répartition" : "Ajouter un enseignant"} open onClose={() => setEditor(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          onChange(mockOffers.saveTeacher(offer.id, { teacherId: selected?.teacherId ?? field(data, "teacher"),
            role: field(data, "role") as OfferTeacher["role"], hours: Number(field(data, "hours")) }, actorId));
          setEditor(undefined);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Select label="Enseignant" name="teacher" defaultValue={selected?.teacherId ?? ""} disabled={Boolean(selected)} required>
          <option value="">Choisir un enseignant</option>
          {selected ? <option value={selected.teacherId}>{selected.name}</option> :
            available.map((entry) => <option key={entry.id} value={entry.id}>{teacherName(entry)}</option>)}
        </Select>
        <Select label="Rôle pédagogique" name="role" defaultValue={selected?.role ?? (offer.team.length ? "contributor" : "lead")}>
          {Object.entries(offerTeacherRoles).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Input label="Heures attribuées" name="hours" type="number" min={0.01} max={999} step={0.01}
          defaultValue={selected?.hours ?? (remaining || undefined)} required />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setEditor(undefined)}>Annuler</Button>
          <Button type="submit" disabled={!selected && !available.length}>Enregistrer l’enseignant</Button></div>
      </form>
    </Dialog>}
    {removing && <Dialog title="Retirer cet enseignant ?" open onClose={() => setRemoving(undefined)}>
      <p>{removing.name} · {formatHours(removing.hours)}</p>{error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setRemoving(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try { onChange(mockOffers.removeTeacher(offer.id, removing.teacherId, actorId)); setRemoving(undefined); }
          catch (failure) { setError((failure as Error).message); }
        }}>Confirmer le retrait</Button></div>
    </Dialog>}
  </Panel>;
}
