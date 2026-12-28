import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, Plus } from "lucide-react";
import { Alert, Badge, Breadcrumb, Button, Card, Dialog, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { academicDate, calendarKinds, mockAcademicYears, yearStatuses, type CalendarEntry } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicCalendarPage() {
  const { id } = useParams();
  const { profile, canEditAcademicYears } = useAdmin();
  const [kind, setKind] = useState("");
  const [editor, setEditor] = useState<CalendarEntry | "new" | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const year = mockAcademicYears.list().find((entry) => entry.id === id);
  if (!year) return <EmptyState title="Calendrier introuvable" action={<Link to="/annees-universitaires">Revenir aux années</Link>} />;
  const editable = canEditAcademicYears && (year.status === "active" || year.status === "planned");
  const ordered = [...year.entries].sort((a, b) => a.start.localeCompare(b.start));
  const semesters = ordered.filter((entry) => entry.kind === "semester");
  const visible = ordered.filter((entry) => !kind || entry.kind === kind);
  const entry = editor === "new" ? undefined : editor ?? undefined;
  const openEditor = (value: CalendarEntry | "new") => { setError(""); setMessage(""); setEditor(value); };
  const range = (item: CalendarEntry) => item.start === item.end ? academicDate(item.start) : academicDate(item.start) + " au " + academicDate(item.end);

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Années universitaires", to: "/annees-universitaires" },
      { label: year.id, to: "/annees-universitaires/" + year.id }, { label: "Calendrier académique" }]} />
    <PageHeader title="Calendrier académique" description={year.id + " · " + yearStatuses[year.status]}
      action={editable && <Button variant="primary" onClick={() => openEditor("new")}><Plus size={18} /> Ajouter au calendrier</Button>} />
    {message && <Alert tone="success">{message}</Alert>}
    {semesters.length > 0 && <section className="admin-academic-summary" aria-label="Semestres">
      {semesters.map((semester) => <Card key={semester.id} tone="ink" className="ui-panel">
        <CalendarDays aria-hidden="true" size={22} /><h2>{semester.label}</h2><p>{range(semester)}</p>
      </Card>)}
    </section>}
    <Panel title="Périodes et événements">
      <Select label="Catégorie du calendrier" value={kind} onChange={(event) => setKind(event.target.value)}>
        <option value="">Toutes les catégories</option>
        {Object.entries(calendarKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      {visible.length ? <ol className="admin-calendar-entries">{visible.map((item) => <li key={item.id}>
        <div className="ui-item-copy"><strong>{item.label}</strong><small>{range(item)}</small></div>
        <Badge>{calendarKinds[item.kind]}</Badge>
        {editable && <Button variant="ghost" aria-label={"Modifier " + item.label} onClick={() => openEditor(item)}>Modifier</Button>}
      </li>)}</ol> : <EmptyState title="Aucune période ni événement dans cette vue" />}
    </Panel>
    {editor && <Dialog title={entry ? "Modifier la période ou l’événement" : "Ajouter une période ou un événement"} open onClose={() => setEditor(null)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          mockAcademicYears.saveEntry(year.id, {
            label: String(data.get("label")), kind: String(data.get("kind")) as CalendarEntry["kind"],
            start: String(data.get("start")), end: String(data.get("end")),
          }, profile.id, entry?.id);
          setEditor(null);
          setMessage(entry ? "Calendrier mis à jour." : "Période ou événement ajouté au calendrier.");
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Input name="label" label="Intitulé" defaultValue={entry?.label} required maxLength={100} />
        <Select name="kind" label="Catégorie" defaultValue={entry?.kind ?? "semester"}>
          {Object.entries(calendarKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        <div className="admin-settings-fields">
          <Input name="start" label="Date de début" type="date" min={year.start} max={year.end} defaultValue={entry?.start} required />
          <Input name="end" label="Date de fin" type="date" min={year.start} max={year.end} defaultValue={entry?.end} required />
        </div>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" onClick={() => setEditor(null)}>Annuler</Button>
          <Button type="submit" variant="primary">Enregistrer</Button>
        </div>
      </form>
    </Dialog>}
  </div>;
}
