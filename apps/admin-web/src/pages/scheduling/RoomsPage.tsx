import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Breadcrumb, Button, Card, EmptyState, PageHeader, SearchInput, Select } from "@university/ui";
import { StructureCard } from "../../features/academic-structure/StructureDisplay";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";
import { RoomEditor } from "../../features/scheduling/RoomEditor";
import { roomTypes } from "@university/mocks/scheduling/scheduleModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function RoomsPage() {
  const { canEditSchedule, profile } = useAdmin();
  const [data, setData] = useState(mockSchedule.list);
  const [query, setQuery] = useState("");
  const [campus, setCampus] = useState("");
  const [type, setType] = useState("");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const rooms = data.rooms.filter((room) => (!campus || room.campus === campus) && (!type || room.type === type)
    && normalizeSearch([room.id, room.label, room.campus, room.building, room.equipment].join(" ")).includes(normalizeSearch(query)));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" }, { label: "Salles" }]} />
    <PageHeader title="Salles et ressources" description="Consultez les locaux par campus, bâtiment, capacité et équipement."
      action={canEditSchedule && <Button onClick={() => setEditing(true)}>Nouvelle salle</Button>} />
    {saved && <Alert tone="success">Salle enregistrée.</Alert>}
    <Card className="ui-panel admin-settings-fields">
      <SearchInput label="Rechercher une salle" value={query} onChange={(event) => setQuery(event.target.value)} />
      <Select label="Campus" value={campus} onChange={(event) => setCampus(event.target.value)}>
        <option value="">Tous les campus</option>{[...new Set(data.rooms.map(({ campus }) => campus))].map((name) => <option key={name}>{name}</option>)}
      </Select>
      <Select label="Type de salle" value={type} onChange={(event) => setType(event.target.value)}>
        <option value="">Tous les types</option>{Object.entries(roomTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
    </Card>
    {rooms.length ? <section className="admin-structure-grid" aria-label="Salles disponibles au catalogue">{rooms.map((room) =>
      <StructureCard key={room.id} title={room.label} code={room.id} archived={room.archived}
        actions={<Link className="ui-button ui-button--outline" to={room.id}>Voir la salle</Link>}>
        <p>{room.campus} · {room.building}</p>
        <p className="ui-muted">{roomTypes[room.type]} · {room.seats} places</p>
        {room.equipment && <p>{room.equipment}</p>}
      </StructureCard>)}</section> : <EmptyState title="Aucune salle trouvée" />}
    {editing && <RoomEditor onClose={() => setEditing(false)} onSave={(room) => {
      setData(mockSchedule.saveRoom(room, profile.id)); setEditing(false); setSaved(true);
    }} />}
  </div>;
}
