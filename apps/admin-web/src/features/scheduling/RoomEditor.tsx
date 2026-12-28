import { Input, Select } from "@university/ui";
import { field, StructureEditor } from "../academic-structure/StructureEditor";
import { roomTypes, type Room } from "@university/mocks/scheduling/scheduleModels";

export function RoomEditor({ room, onSave, onClose }: {
  room?: Room; onSave: (next: Room) => void; onClose: () => void;
}) {
  return <StructureEditor title={room ? "Modifier la salle" : "Nouvelle salle"} unit={room} onClose={onClose}
    onSave={(data) => onSave({ id: field(data, "code"), label: field(data, "label"), campus: field(data, "campus"),
      building: field(data, "building"), type: field(data, "type") as Room["type"], seats: Number(field(data, "seats")),
      equipment: field(data, "equipment"), archived: data.has("archived") })}>
    <div className="admin-settings-fields">
      <Input name="campus" label="Campus" defaultValue={room?.campus ?? "Campus central"} maxLength={100} required />
      <Input name="building" label="Bâtiment" defaultValue={room?.building} maxLength={100} required />
      <Select name="type" label="Type de salle" defaultValue={room?.type ?? "classroom"}>
        {Object.entries(roomTypes).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
      </Select>
      <Input name="seats" label="Capacité" type="number" min={1} max={9999} defaultValue={room?.seats} required />
    </div>
    <Input name="equipment" label="Équipements" defaultValue={room?.equipment} maxLength={200} />
  </StructureEditor>;
}
