import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Landmark, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Button, Input, PageHeader, Panel, Select, Toggle } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { mockSettings, notificationSettings, settingsKey, timeZones, type SystemSettings } from "@university/mocks/settings/mockSettings";
import { SettingsOverview } from "./SettingsOverview";

export function SystemSettingsForm({ initial }: { initial: SystemSettings }) {
  const { profile, canEditSettings, canReadRoles, roles, accounts } = useAdmin();
  const queryClient = useQueryClient();
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const hasChanges = draft.institutionName !== saved.institutionName || draft.emailDomain !== saved.emailDomain
    || draft.timeZone !== saved.timeZone || notificationSettings.some(({ id }) => draft.notifications[id] !== saved.notifications[id]);
  const save = useMutation({
    mutationFn: (settings: SystemSettings) => mockSettings.save(settings, profile.id),
    onSuccess: (settings) => {
      queryClient.setQueryData(settingsKey, settings);
      setSaved(settings);
      setDraft(settings);
    },
  });
  const locked = !canEditSettings || save.isPending;

  function change(update: Partial<SystemSettings>) {
    save.reset();
    setDraft((current) => ({ ...current, ...update }));
  }

  return <form className="ui-dashboard" onSubmit={(event) => {
    event.preventDefault();
    if (!locked && hasChanges) save.mutate(draft);
  }}>
    <PageHeader title="Paramètres système" description="Gérez l’identité de l’établissement et les préférences du portail."
      action={canEditSettings && <div className="ui-inline">
        {hasChanges && <Button variant="outline" disabled={save.isPending} onClick={() => {
          setDraft(saved);
          save.reset();
        }}>Annuler</Button>}
        <Button type="submit" variant="secondary" disabled={!hasChanges} isLoading={save.isPending}>
          <Check size={18} aria-hidden="true" /> Enregistrer les modifications
        </Button>
      </div>} />
    {save.error && <Alert tone="danger">{save.error.message}</Alert>}
    {save.isSuccess && <Alert tone="success">Paramètres enregistrés.</Alert>}
    {!canEditSettings && <Alert>Vous consultez les paramètres en lecture seule.</Alert>}
    <div className="admin-settings-grid">
      <SettingsOverview />
      <div className="admin-settings-stack">
        <Panel title="Informations de l’établissement" action={<Landmark size={21} aria-hidden="true" />}>
          <div className="ui-form">
            <Input label="Nom de l’université" value={draft.institutionName} required maxLength={120} disabled={locked}
              onChange={(event) => change({ institutionName: event.target.value })} />
            <div className="admin-settings-fields">
              <Input label="Domaine e-mail officiel" value={draft.emailDomain} required maxLength={254} disabled={locked}
                onChange={(event) => change({ emailDomain: event.target.value })} />
              <Select label="Fuseau horaire" value={draft.timeZone} disabled={locked}
                onChange={(event) => {
                  const zone = timeZones.find(({ id }) => id === event.target.value);
                  if (zone) change({ timeZone: zone.id });
                }}>
                {timeZones.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </Select>
            </div>
          </div>
        </Panel>
        {canReadRoles && <Panel title="Rôles et permissions" action={<Link to="/roles" className="ui-button ui-button--outline">Gérer les accès</Link>}>
          <ul className="admin-settings-role-list ui-item-list">
            {roles.filter(({ active }) => active).slice(0, 4).map(({ code, label }) => {
              const count = accounts.filter(({ roles }) => roles.includes(code)).length;
              return <li key={code}><strong>{label}</strong><small className="ui-muted">{count} compte{count === 1 ? "" : "s"}</small></li>;
            })}
          </ul>
        </Panel>}
        <Panel title="Notifications et alertes" action={<SlidersHorizontal size={21} aria-hidden="true" />}>
          <ul className="ui-item-list admin-settings-notifications">
            {notificationSettings.map(({ id, label, description }) => <li key={id}>
              <div className="ui-item-copy"><strong>{label}</strong><small className="ui-muted">{description}</small></div>
              <Toggle aria-label={label} checked={draft.notifications[id]} disabled={locked}
                onChange={(event) => change({ notifications: { ...draft.notifications, [id]: event.target.checked } })} />
            </li>)}
          </ul>
        </Panel>
      </div>
    </div>
  </form>;
}
