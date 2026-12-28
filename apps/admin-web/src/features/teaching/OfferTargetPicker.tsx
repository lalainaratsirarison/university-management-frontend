import { useState } from "react";
import { Button, EmptyState, Select } from "@university/ui";
import { scopeKey, type OfferTarget } from "@university/mocks/teaching/offerModels";
import { scopesOverlap } from "@university/mocks/teaching/mockOffers";

export function OfferTargetPicker({ available, selected, onChange }: {
  available: OfferTarget[];
  selected: OfferTarget[];
  onChange: (targets: OfferTarget[]) => void;
}) {
  const [cohortId, setCohort] = useState("");
  const [waveId, setWave] = useState("");
  const [groupId, setGroup] = useState("");
  const cohorts = available.filter(({ waveId }) => !waveId);
  const waves = available.filter((target) => target.cohortId === cohortId && target.waveId && !target.groupId);
  const groups = available.filter((target) => target.cohortId === cohortId && target.waveId === waveId && target.groupId);
  const target = available.find((entry) => entry.cohortId === cohortId && entry.waveId === waveId && entry.groupId === groupId);
  const overlaps = target && selected.some((entry) => scopesOverlap(entry, target));
  const segment = (label: string) => label.split(" · ").at(-1);
  return <div className="ui-stack">
    {cohorts.length ? <>
      <div className="admin-settings-fields">
        <Select label="Classe" value={cohortId} onChange={(event) => { setCohort(event.target.value); setWave(""); setGroup(""); }}>
          <option value="">Choisir une classe</option>
          {cohorts.map((entry) => <option key={entry.cohortId} value={entry.cohortId}>{entry.label}</option>)}
        </Select>
        <Select label="Vague" value={waveId} disabled={!waves.length} onChange={(event) => { setWave(event.target.value); setGroup(""); }}>
          <option value="">Toute la classe</option>
          {waves.map((entry) => <option key={entry.waveId} value={entry.waveId}>{segment(entry.label)}</option>)}
        </Select>
        <Select label="Groupe" value={groupId} disabled={!groups.length} onChange={(event) => setGroup(event.target.value)}>
          <option value="">Toute la vague</option>
          {groups.map((entry) => <option key={entry.groupId} value={entry.groupId}>{segment(entry.label)}</option>)}
        </Select>
      </div>
      <div><Button variant="outline" disabled={!target || overlaps} onClick={() => {
        if (target) onChange([...selected, target]);
      }}>Ajouter cette cible</Button></div>
      {overlaps && <p className="ui-muted">Cette cible est déjà couverte par la sélection.</p>}
    </> : <EmptyState title="Aucune classe ouverte pour ce niveau" />}
    {selected.length > 0 && <ul className="admin-structure-list">{selected.map((entry) => <li key={scopeKey(entry)}>
      <span>{entry.label}</span><Button size="sm" variant="ghost" aria-label={"Retirer " + entry.label}
        onClick={() => onChange(selected.filter((item) => scopeKey(item) !== scopeKey(entry)))}>Retirer</Button>
    </li>)}</ul>}
  </div>;
}
