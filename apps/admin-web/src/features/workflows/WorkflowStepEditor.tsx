import { Save } from "lucide-react";
import { Alert, Badge, Button, Card, Input, Textarea, Toggle } from "@university/ui";
import type { PortalRole } from "@university/mocks/roles/models";
import { stepKinds, type StepFields, type WorkflowStep } from "@university/mocks/workflows/mockWorkflows";

export function WorkflowStepEditor({ step, draft, steps, roles, canEdit, pending, error, onDraftChange, onCancel, onSave, onDuplicate }: {
  step: WorkflowStep;
  draft: WorkflowStep;
  steps: readonly WorkflowStep[];
  roles: readonly PortalRole[];
  canEdit: boolean;
  pending: boolean;
  error?: string;
  onDraftChange: (draft: WorkflowStep) => void;
  onCancel: () => void;
  onSave: (fields: StepFields) => void;
  onDuplicate: () => void;
}) {
  const locked = pending || !canEdit;
  const dirty = draft !== step;
  const roleOptions = roles.filter((role) => role.active || draft.roles.includes(role.code));

  return <Card tone="ink" id="workflow-step-editor" tabIndex={-1} className="ui-panel admin-workflow-editor">
    <div className="ui-panel-header">
      <h2>Configuration de l’étape</h2><Badge variant="warning">{stepKinds[step.kind]}</Badge>
    </div>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      if (!locked && dirty) onSave(draft);
    }}>
      <Input label="Libellé de l’étape" value={draft.label} disabled={locked} maxLength={80} required
        onChange={(event) => onDraftChange({ ...draft, label: event.target.value })} />
      <Textarea label="Description de l’étape" value={draft.description} disabled={locked} maxLength={240} rows={2}
        onChange={(event) => onDraftChange({ ...draft, description: event.target.value })} />
      <Input label="Délai maximal (heures ouvrées)" type="number" min={0} max={720} value={Number.isNaN(draft.sla) ? "" : draft.sla} required disabled={locked}
        helperText="0 désactive le délai pour cette étape." onChange={(event) => onDraftChange({ ...draft, sla: event.target.value === "" ? NaN : event.target.valueAsNumber })} />
      <fieldset className="admin-workflow-roles" disabled={locked}>
        <legend>Rôles autorisés</legend>
        {roleOptions.map((role) => <label key={role.code}>
          <input type="checkbox" checked={draft.roles.includes(role.code)} onChange={(event) => onDraftChange({
            ...draft, roles: event.target.checked ? [...draft.roles, role.code] : draft.roles.filter((code) => code !== role.code),
          })} />
          {role.label}
        </label>)}
      </fieldset>
      <Toggle checked={draft.notify} disabled={locked} onChange={(event) => onDraftChange({ ...draft, notify: event.target.checked })}>Notification par e-mail</Toggle>
      {step.kind === "intermediate" && <Toggle checked={draft.requireComment} disabled={locked}
        onChange={(event) => onDraftChange({ ...draft, requireComment: event.target.checked })}>Commentaire obligatoire en cas de rejet</Toggle>}
      {draft.transitions.length > 0 && <fieldset className="admin-workflow-roles" disabled={locked}>
        <legend>Transitions sortantes</legend>
        {draft.transitions.map((transition, index) => <Input key={transition.to}
          label={"Vers " + (steps.find(({ id }) => id === transition.to)?.label ?? transition.to)}
          value={transition.label} required maxLength={80}
          onChange={(event) => onDraftChange({ ...draft, transitions: draft.transitions.map((entry, i) =>
            i === index ? { ...entry, label: event.target.value } : entry) })} />)}
      </fieldset>}
      {error && <Alert tone="danger">{error}</Alert>}
      {canEdit && <>
        <Button type="submit" variant="primary" disabled={!dirty} isLoading={pending}><Save size={17} aria-hidden="true" /> Enregistrer l’étape</Button>
        <div className="ui-inline">
          {dirty && <Button variant="outline" disabled={pending} onClick={onCancel}>Annuler les modifications</Button>}
          {step.kind === "intermediate" && <Button variant="outline" disabled={pending || dirty} onClick={onDuplicate}>Dupliquer l’étape</Button>}
        </div>
      </>}
    </form>
  </Card>;
}
