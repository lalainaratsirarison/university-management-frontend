import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate, enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { useScheduleYear } from "../../features/scheduling/ScheduleNavigation";
import { useAdmin } from "../../layouts/AdminLayout";

export function OccurrenceEditPage() {
  const { id } = useParams();
  const { year } = useScheduleYear();
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"moved" | "cancelled">("moved");
  const [error, setError] = useState("");
  const data = mockSchedule.list();
  const plan = schedulePlan(data, year.id);
  const entry = plan.occurrences.find((item) => item.id === id);
  const back = "/emploi-du-temps?annee=" + encodeURIComponent(year.id) + (entry ? "&date=" + entry.date : "");
  if (!entry || plan.status !== "draft" || entry.status === "cancelled" || !enrollmentYears().includes(year.id)) {
    return <EmptyState title="Séance indisponible à la modification" action={<Link to={back}>Revenir à l’agenda</Link>} />;
  }
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: back }, { label: "Modifier une séance" }]} />
    <PageHeader title="Modifier une séance" description={entry.subject + " · " + academicDate(entry.date) + " · " + entry.start + "–" + entry.end} />
    <Panel title="Report ou annulation">
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
          mockSchedule.modify(year.id, entry.id, { status, date: field(form, "date"), start: field(form, "start"),
            end: field(form, "end"), roomId: field(form, "room"), reason: field(form, "reason") }, profile.id);
          const date = status === "moved" ? field(form, "date") : entry.date;
          navigate("/emploi-du-temps?annee=" + encodeURIComponent(year.id) + "&date=" + date, { replace: true,
            state: { message: status === "moved" ? "Séance reportée dans le brouillon." : "Séance annulée dans le brouillon." } });
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Select label="Action sur la séance" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
          <option value="moved">Reporter ou changer de salle</option><option value="cancelled">Annuler la séance</option>
        </Select>
        {status === "moved" && <div className="admin-settings-fields">
          <Input label="Nouvelle date" type="date" name="date" defaultValue={entry.date} required />
          <Input label="Début" type="time" name="start" defaultValue={entry.start} required />
          <Input label="Fin" type="time" name="end" defaultValue={entry.end} required />
          <Select label="Salle" name="room" defaultValue={entry.roomId} required>
            {data.rooms.filter(({ archived }) => !archived).map((room) => <option key={room.id} value={room.id}>{room.label}</option>)}
          </Select>
        </div>}
        <Input label="Motif" name="reason" required maxLength={200} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Link className="ui-button ui-button--outline" to={back}>Revenir à l’agenda</Link>
          <Button type="submit" variant={status === "cancelled" ? "danger" : "primary"}>Enregistrer la modification</Button></div>
      </form>
    </Panel>
  </div>;
}
