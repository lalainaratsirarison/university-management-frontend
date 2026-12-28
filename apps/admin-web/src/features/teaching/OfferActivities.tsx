import { useState } from "react";
import { Alert, Badge, Button, Dialog, EmptyState, Input, Panel, Select } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { formatHours } from "@university/mocks/teachers/teacherModels";
import { mockOffers } from "@university/mocks/teaching/mockOffers";
import { activityTypes, totalHours, type OfferActivity, type TeachingOffer } from "@university/mocks/teaching/offerModels";

export function OfferActivities({ offer, actorId, editable, onChange }: {
  offer: TeachingOffer; actorId: string; editable: boolean; onChange: (entry: TeachingOffer) => void;
}) {
  const [editor, setEditor] = useState<OfferActivity | "new">();
  const [removing, setRemoving] = useState<OfferActivity>();
  const [error, setError] = useState("");
  const selected = editor === "new" ? undefined : editor;
  const remaining = Math.round((offer.hours - totalHours(offer.activities)) * 100) / 100;

  return <Panel title="Activités pédagogiques"
    action={editable && <Button variant="outline" size="sm" onClick={() => { setError(""); setEditor("new"); }}>Ajouter une activité</Button>}>
    <p className="ui-muted">{formatHours(remaining)} à répartir</p>
    {offer.activities.length ? <ul className="admin-structure-list">{offer.activities.map((entry) => <li key={entry.id}>
      <Badge>{activityTypes[entry.type]}</Badge>
      <div className="ui-item-copy"><strong>{entry.label}</strong><small>{formatHours(entry.hours)}</small></div>
      {editable && <>
        <Button variant="ghost" size="sm" aria-label={"Modifier " + entry.label} onClick={() => { setError(""); setEditor(entry); }}>Modifier</Button>
        <Button variant="ghost" size="sm" aria-label={"Retirer " + entry.label} onClick={() => { setError(""); setRemoving(entry); }}>Retirer</Button>
      </>}
    </li>)}</ul> : <EmptyState title="Aucune activité pédagogique" />}
    {editor && <Dialog title={selected ? "Modifier l’activité" : "Ajouter une activité"} open onClose={() => setEditor(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          onChange(mockOffers.saveActivity(offer.id, { label: field(data, "label"), type: field(data, "type") as OfferActivity["type"],
            hours: Number(field(data, "hours")) }, actorId, selected?.id));
          setEditor(undefined);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Input label="Intitulé" name="label" defaultValue={selected?.label} required maxLength={120} />
        <Select label="Type d’activité" name="type" defaultValue={selected?.type ?? "lecture"}>
          {Object.entries(activityTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        <Input label="Volume de l’activité (heures)" name="hours" type="number" min={0.01} max={999} step={0.01}
          defaultValue={selected?.hours ?? (remaining || undefined)} required />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setEditor(undefined)}>Annuler</Button>
          <Button type="submit">Enregistrer l’activité</Button></div>
      </form>
    </Dialog>}
    {removing && <Dialog title="Retirer cette activité ?" open onClose={() => setRemoving(undefined)}>
      <p>{removing.label} · {formatHours(removing.hours)}</p>{error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setRemoving(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try { onChange(mockOffers.removeActivity(offer.id, removing.id, actorId)); setRemoving(undefined); }
          catch (failure) { setError((failure as Error).message); }
        }}>Confirmer le retrait</Button></div>
    </Dialog>}
  </Panel>;
}
