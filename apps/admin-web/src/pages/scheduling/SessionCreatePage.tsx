import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { academicDate, enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, scheduledOffers, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { IssueList } from "../../features/scheduling/IssueList";
import { addDays, dayOfWeek, recurrences, weekdays, type SessionInput } from "@university/mocks/scheduling/scheduleModels";
import { ScheduleYearSelect, useScheduleYear } from "../../features/scheduling/ScheduleNavigation";
import { activityTypes, scopeKey } from "@university/mocks/teaching/offerModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function SessionCreatePage() {
  const scope = useScheduleYear();
  return <SessionPlanner key={scope.year.id} scope={scope} />;
}

function SessionPlanner({ scope }: { scope: ReturnType<typeof useScheduleYear> }) {
  const { year } = scope;
  const { profile } = useAdmin();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const data = mockSchedule.list();
  const plan = schedulePlan(data, year.id);
  const offers = scheduledOffers(year.id);
  const initial = offers.find(({ id }) => id === params.get("enseignement"));
  const [input, setInput] = useState<SessionInput>({
    offerId: initial?.id ?? "", activityId: "", teacherId: "", slotId: "", roomId: "", targetKey: "",
    startDate: initial?.start ?? "", endDate: initial?.start ?? "", recurrence: "once",
  });
  const [preview, setPreview] = useState<ReturnType<typeof mockSchedule.preview>>();
  const [error, setError] = useState("");
  const offer = offers.find(({ id }) => id === input.offerId);
  const slots = data.slots.filter(({ archived }) => !archived);
  const rooms = data.rooms.filter(({ archived }) => !archived);
  const back = "/emploi-du-temps?annee=" + encodeURIComponent(year.id);
  const ready = input.offerId && input.activityId && input.teacherId && input.roomId && input.slotId
    && input.startDate && (input.recurrence === "once" || input.endDate);

  function change(values: Partial<SessionInput>) {
    setInput((previous) => ({ ...previous, ...values }));
    setPreview(undefined); setError("");
  }

  const yearSelect = <ScheduleYearSelect {...scope} />;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: back }, { label: "Nouvelle séance" }]} />
    <PageHeader title="Construire l’emploi du temps" description="Préparez une séance unique ou une récurrence et vérifiez les conflits avant d’enregistrer." />
    <Panel title="Année du planning">{yearSelect}</Panel>
    {!enrollmentYears().includes(year.id) || plan.status !== "draft" ?
      <EmptyState title="Ce planning est en consultation" action={<Link to={"/emploi-du-temps/versions?annee=" + encodeURIComponent(year.id)}>Voir les versions</Link>} /> :
      !offers.length ? <EmptyState title="Aucun enseignement ouvert pour cette année" action={<Link to="/enseignements">Voir les enseignements</Link>} /> :
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        try { setPreview(mockSchedule.preview(year.id, input)); setError(""); }
        catch (failure) { setPreview(undefined); setError((failure as Error).message); }
      }}>
        <Panel title="Enseignement et public">
          <div className="admin-settings-fields">
            <Select label="Enseignement" value={input.offerId} required onChange={(event) => {
              const selected = offers.find(({ id }) => id === event.target.value);
              change({ offerId: event.target.value, activityId: "", teacherId: "", targetKey: "", slotId: "",
                startDate: selected?.start ?? "", endDate: selected?.start ?? "" });
            }}>
              <option value="">Choisir un enseignement</option>
              {offers.map((entry) => <option key={entry.id} value={entry.id}>{entry.subjectLabel} · {entry.levelLabel} · {entry.periodLabel}</option>)}
            </Select>
            <Select label="Activité" value={input.activityId} required onChange={(event) => change({ activityId: event.target.value })}>
              <option value="">Choisir une activité</option>
              {offer?.activities.map((entry) => <option key={entry.id} value={entry.id}>{activityTypes[entry.type]} · {entry.label}</option>)}
            </Select>
            <Select label="Enseignant" value={input.teacherId} required onChange={(event) => change({ teacherId: event.target.value })}>
              <option value="">Choisir un enseignant</option>
              {offer?.team.map((entry) => <option key={entry.teacherId} value={entry.teacherId}>{entry.name}</option>)}
            </Select>
            <Select label="Public de la séance" value={input.targetKey} onChange={(event) => change({ targetKey: event.target.value })}>
              <option value="">Toutes les cibles de l’enseignement</option>
              {offer?.targets.map((entry) => <option key={scopeKey(entry)} value={scopeKey(entry)}>{entry.label}</option>)}
            </Select>
          </div>
        </Panel>
        <Panel title="Salle, créneau et récurrence">
          <div className="admin-settings-fields">
            <Select label="Salle" value={input.roomId} required onChange={(event) => change({ roomId: event.target.value })}>
              <option value="">Choisir une salle</option>
              {rooms.map((room) => <option key={room.id} value={room.id}>{room.label} · {room.seats} places</option>)}
            </Select>
            <Select label="Créneau" value={input.slotId} required onChange={(event) => {
              const slot = slots.find(({ id }) => id === event.target.value);
              const date = offer && slot ? addDays(offer.start, (slot.weekday - dayOfWeek(offer.start) + 7) % 7) : input.startDate;
              change({ slotId: event.target.value, startDate: date, endDate: date });
            }}>
              <option value="">Choisir un créneau</option>
              {slots.map((slot) => <option key={slot.id} value={slot.id}>{slot.label} · {weekdays[slot.weekday]} {slot.start}–{slot.end}</option>)}
            </Select>
            <Select label="Récurrence" value={input.recurrence} onChange={(event) => change({ recurrence: event.target.value as SessionInput["recurrence"] })}>
              {Object.entries(recurrences).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </Select>
            <Input type="date" label="Première séance" min={offer?.start} max={offer?.end} value={input.startDate} required
              onChange={(event) => change({ startDate: event.target.value })} />
            {input.recurrence !== "once" && <Input type="date" label="Fin de récurrence" min={input.startDate || offer?.start}
              max={offer?.end} value={input.endDate} required onChange={(event) => change({ endDate: event.target.value })} />}
          </div>
        </Panel>
        {error && <Alert tone="danger">{error}</Alert>}
        {preview && <Panel title={preview.entries.length + " séance(s) dans l’aperçu"}>
          {!!preview.skipped.length && <Alert tone="info">Dates exclues pour congés · {preview.skipped.map(academicDate).join(", ")}</Alert>}
          <IssueList issues={preview.issues} entries={preview.entries} />
        </Panel>}
        <div className="ui-dialog-actions">
          <Link className="ui-button ui-button--outline" to={back}>Annuler</Link>
          <Button type="submit" variant="outline" disabled={!ready}>Vérifier le créneau</Button>
          <Button disabled={!preview || preview.issues.some(({ severity }) => severity === "error")} onClick={() => {
            try {
              mockSchedule.create(year.id, input, profile.id);
              navigate(back + "&date=" + encodeURIComponent(input.startDate), { replace: true, state: { message: "Séances ajoutées au brouillon." } });
            } catch (failure) { setError((failure as Error).message); }
          }}>Enregistrer au brouillon</Button>
        </div>
      </form>}
  </div>;
}
