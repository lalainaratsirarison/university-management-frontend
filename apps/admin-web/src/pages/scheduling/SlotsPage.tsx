import { useState } from "react";
import { Alert, Badge, Breadcrumb, Button, DataTable, EmptyState, FilterBar, Input, ListLayout, PageHeader, Select, type Column } from "@university/ui";
import { field, StructureEditor } from "../../features/academic-structure/StructureEditor";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";
import { weekdays, type Slot } from "@university/mocks/scheduling/scheduleModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function SlotsPage() {
  const { canEditSchedule, profile } = useAdmin();
  const [data, setData] = useState(mockSchedule.list);
  const [editor, setEditor] = useState<Slot | "new">();
  const [saved, setSaved] = useState(false);
  const [day, setDay] = useState("");
  const slot = editor === "new" ? undefined : editor;
  const visible = data.slots.filter(({ weekday }) => !day || Number(day) === weekday).sort((a, b) =>
    ((a.weekday + 6) % 7) - ((b.weekday + 6) % 7) || a.start.localeCompare(b.start));
  const columns: Column<Slot>[] = [
    { id: "label", label: "Créneau", render: ({ label, id }) => <div className="ui-item-copy"><strong>{label}</strong><small>{id}</small></div> },
    { id: "day", label: "Jour", render: ({ weekday }) => weekdays[weekday] },
    { id: "time", label: "Horaire", render: ({ start, end }) => start + "–" + end },
    { id: "status", label: "Statut", render: ({ archived }) => <Badge variant={archived ? "default" : "success"}>{archived ? "Archivé" : "Actif"}</Badge> },
  ];
  if (canEditSchedule) columns.push({ id: "edit", label: "Action", render: (entry) => <Button size="sm" variant="ghost"
    aria-label={"Modifier " + entry.label} onClick={() => setEditor(entry)}>Modifier</Button> });
  return <div className="ui-list-page">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" }, { label: "Créneaux" }]} />
    <PageHeader title="Créneaux horaires"
      action={canEditSchedule && <Button onClick={() => setEditor("new")}>Nouveau créneau</Button>} />
    {saved && <Alert tone="success">Créneau enregistré.</Alert>}
    <FilterBar result={visible.length + (visible.length > 1 ? " créneaux" : " créneau")} onReset={day ? () => setDay("") : undefined}>
      <Select label="Jour" value={day} onChange={(event) => setDay(event.target.value)}>
        <option value="">Tous les jours</option>
        {weekdays.map((label, value) => <option key={label} value={value}>{label}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {visible.length ? <DataTable key={day} caption="Créneaux horaires" columns={columns} rows={visible} rowKey={({ id }) => id} />
        : <EmptyState title="Aucun créneau trouvé" />}
    </ListLayout>
    {editor && <StructureEditor title={slot ? "Modifier le créneau" : "Nouveau créneau"} unit={slot} onClose={() => setEditor(undefined)}
      onSave={(form) => {
        setData(mockSchedule.saveSlot({ id: field(form, "code"), label: field(form, "label"), weekday: Number(field(form, "weekday")),
          start: field(form, "start"), end: field(form, "end"), archived: form.has("archived") }, profile.id, slot?.id));
        setEditor(undefined); setSaved(true);
      }}>
      <Select label="Jour de la semaine" name="weekday" defaultValue={slot?.weekday ?? 1}>
        {weekdays.map((label, value) => <option key={label} value={value}>{label}</option>)}
      </Select>
      <div className="admin-settings-fields">
        <Input name="start" label="Heure de début" type="time" defaultValue={slot?.start} required />
        <Input name="end" label="Heure de fin" type="time" defaultValue={slot?.end} required />
      </div>
    </StructureEditor>}
  </div>;
}
