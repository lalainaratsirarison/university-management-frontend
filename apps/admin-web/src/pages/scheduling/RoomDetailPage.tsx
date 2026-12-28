import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, Dialog, EmptyState, Input, PageHeader, Panel } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";
import { RoomEditor } from "../../features/scheduling/RoomEditor";
import { roomTypes, type RoomClosure } from "@university/mocks/scheduling/scheduleModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function RoomDetailPage() {
  const { id } = useParams();
  const { canEditSchedule, profile } = useAdmin();
  const [data, setData] = useState(mockSchedule.list);
  const [editing, setEditing] = useState(false);
  const [closing, setClosing] = useState(false);
  const [removing, setRemoving] = useState<RoomClosure>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const room = data.rooms.find((entry) => entry.id === id);
  if (!room) return <EmptyState title="Salle introuvable" action={<Link to="/salles">Voir les salles</Link>} />;
  const closures = data.closures.filter(({ roomId }) => roomId === id).sort((a, b) => a.date.localeCompare(b.date));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Salles", to: "/salles" }, { label: room.label }]} />
    <PageHeader title={room.label} description={room.campus + " · " + room.building}
      action={<div className="ui-inline"><Link className="ui-button ui-button--outline" to={"/emploi-du-temps?salle=" + room.id}>Voir le planning</Link>
        {canEditSchedule && <Button variant="outline" onClick={() => setEditing(true)}>Modifier la salle</Button>}</div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Capacité et équipements" action={<Badge variant={room.archived ? "default" : "success"}>{room.archived ? "Archivée" : "Active"}</Badge>}>
      <dl className="admin-record-values"><div><dt>Code</dt><dd>{room.id}</dd></div>
        <div><dt>Type</dt><dd>{roomTypes[room.type]}</dd></div>
        <div><dt>Capacité</dt><dd>{room.seats} places</dd></div>
        <div><dt>Équipements</dt><dd>{room.equipment || "—"}</dd></div></dl>
    </Panel>
    <Panel title="Indisponibilités" action={canEditSchedule && !room.archived &&
      <Button size="sm" variant="outline" onClick={() => { setError(""); setClosing(true); }}>Bloquer un créneau</Button>}>
      {closures.length ? <ul className="admin-structure-list">{closures.map((entry) => <li key={entry.id}>
        <div className="ui-item-copy"><strong>{academicDate(entry.date)} · {entry.start}–{entry.end}</strong><small>{entry.reason}</small></div>
        {canEditSchedule && <Button variant="ghost" size="sm" onClick={() => { setError(""); setRemoving(entry); }}>Retirer</Button>}
      </li>)}</ul> : <EmptyState title="Aucune fermeture enregistrée" />}
    </Panel>
    {editing && <RoomEditor room={room} onClose={() => setEditing(false)} onSave={(item) => {
      setData(mockSchedule.saveRoom(item, profile.id, room.id)); setEditing(false); setMessage("Salle enregistrée.");
    }} />}
    {closing && <Dialog title="Bloquer un créneau" open onClose={() => setClosing(false)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
          setData(mockSchedule.saveClosure({ roomId: room.id, date: field(form, "date"), start: field(form, "start"),
            end: field(form, "end"), reason: field(form, "reason") }, profile.id));
          setClosing(false); setMessage("Indisponibilité enregistrée.");
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <div className="admin-settings-fields">
          <Input type="date" name="date" label="Date" required />
          <Input type="time" name="start" label="Début" defaultValue="08:00" required />
          <Input type="time" name="end" label="Fin" defaultValue="18:00" required />
        </div>
        <Input name="reason" label="Motif" required maxLength={200} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setClosing(false)}>Annuler</Button>
          <Button type="submit">Enregistrer l’indisponibilité</Button></div>
      </form>
    </Dialog>}
    {removing && <Dialog title="Retirer cette indisponibilité ?" open onClose={() => setRemoving(undefined)}>
      <p>{academicDate(removing.date)} · {removing.reason}</p>{error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setRemoving(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try { setData(mockSchedule.removeClosure(removing.id, profile.id)); setRemoving(undefined); setMessage("Indisponibilité retirée."); }
          catch (failure) { setError((failure as Error).message); }
        }}>Confirmer le retrait</Button></div>
    </Dialog>}
  </div>;
}
