import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, CheckCircle2, Clock, FileText, ListChecks, Plus, ShieldCheck } from "lucide-react";
import { Alert, Badge, Button, Card, Dialog, EmptyState, Input, PageHeader, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { roleLabel } from "@university/mocks/roles/models";
import { mockWorkflows, stepKinds, workflowsKey, type StepFields, type Workflow, type WorkflowStep } from "@university/mocks/workflows/mockWorkflows";
import { WorkflowStepEditor } from "./WorkflowStepEditor";

export function WorkflowDirectory({ workflows }: { workflows: readonly Workflow[] }) {
  const { roles, profile, canEditWorkflows } = useAdmin();
  const client = useQueryClient();
  const [workflowId, setWorkflowId] = useState(workflows[0]?.id);
  const [stepId, setStepId] = useState("review");
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState("");
  const [drafts, setDrafts] = useState<Partial<Record<string, WorkflowStep>>>({});
  const focusEditor = useRef<HTMLAnchorElement>(null);
  const workflow = workflows.find((entry) => entry.id === workflowId) ?? workflows[0];
  const selected = workflow?.steps.find((entry) => entry.id === stepId) ?? workflow?.steps[0];
  const draftKey = workflow?.id + ":" + selected?.id;

  const create = useMutation({
    mutationFn: (input: { name: string; role: string }) => mockWorkflows.create(input.name, input.role, profile.id),
    onSuccess: async (entry) => {
      await client.invalidateQueries({ queryKey: workflowsKey });
      setWorkflowId(entry.id);
      setStepId("review");
      setCreating(false);
      setNotice("Workflow créé.");
    },
  });
  const changeStep = useMutation({
    mutationFn: (input?: StepFields) => {
      if (!canEditWorkflows || !workflow || !selected) throw new Error("Cette modification n’est pas autorisée.");
      return input ? mockWorkflows.updateStep(workflow.id, selected.id, input, profile.id) : mockWorkflows.duplicateStep(workflow.id, selected.id, profile.id);
    },
    onSuccess: async (updated, input) => {
      await client.invalidateQueries({ queryKey: workflowsKey });
      setDrafts((current) => ({ ...current, [draftKey]: undefined }));
      setStepId(updated.id);
      setNotice(input ? "Étape enregistrée." : "Étape dupliquée.");
      focusEditor.current?.focus();
    },
  });
  const active = roles.filter((role) => role.active);
  const timedSteps = workflow?.steps.filter((entry) => entry.sla > 0) ?? [];
  const average = timedSteps.length ? Math.round(timedSteps.reduce((sum, step) => sum + step.sla, 0) / timedSteps.length) : 0;

  return <div className="ui-dashboard">
    <PageHeader title="Workflows et circuits de validation" description="Configurez les étapes, les transitions et les rôles autorisés pour chaque circuit."
      action={canEditWorkflows && <Button variant="secondary" onClick={() => { create.reset(); setCreating(true); }}>
        <Plus size={18} aria-hidden="true" /> Nouveau workflow
      </Button>} />
    <div role="status" className="ui-alert ui-alert--success admin-policy-feedback">{notice}</div>
    <div className="ui-inline" role="group" aria-label="Choisir un workflow">
      {workflows.map((entry) => <Button key={entry.id} variant={entry.id === workflow?.id ? "primary" : "outline"} size="sm"
        aria-pressed={entry.id === workflow?.id} disabled={changeStep.isPending} onClick={() => {
          setWorkflowId(entry.id); setStepId("review"); setNotice(""); changeStep.reset();
        }}>{entry.name}</Button>)}
    </div>
    {workflow && selected ? <div className="admin-workflow-grid">
      <div className="ui-dashboard">
        <Card className="ui-panel">
          <div className="ui-panel-header">
            <div><h2>{workflow.name}</h2><p className="ui-muted">Circuit de validation</p></div>
            <div className="ui-inline"><Badge>{workflow.steps.length} étapes</Badge><Badge variant="warning">{workflow.active ? "Actif" : "Inactif"} · v{workflow.version}</Badge></div>
          </div>
          <ol className="admin-workflow-steps">
            {workflow.steps.map((entry) => {
              const Icon = entry.kind === "initial" ? FileText : entry.kind === "final" ? CheckCircle2 : ListChecks;
              return <li key={entry.id}>
                <button type="button" className="admin-workflow-step" aria-pressed={selected.id === entry.id}
                  aria-controls="workflow-step-editor" disabled={changeStep.isPending}
                  onClick={() => { setStepId(entry.id); setNotice(""); changeStep.reset(); }}>
                  <span className="admin-configuration-icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="admin-workflow-step-text">
                    <span className="ui-inline"><strong>{entry.label}</strong><Badge variant={entry.kind === "final" ? "coral" : "warning"}>{stepKinds[entry.kind]}</Badge></span>
                    <small className="ui-muted">{entry.description}</small>
                  </span>
                  <span className="ui-inline admin-workflow-step-roles">{entry.roles.map((code) => <Badge key={code}>{roleLabel(code, roles)}</Badge>)}</span>
                </button>
                {entry.transitions.length > 0 && <ul className="admin-workflow-transitions" aria-label={"Transitions de " + entry.label}>
                  {entry.transitions.map(({ label, to }) => <li key={to}><ArrowDown size={16} aria-hidden="true" /> {label}
                    <span className="ui-muted"> vers {workflow.steps.find(({ id }) => id === to)?.label}</span>
                  </li>)}
                </ul>}
              </li>;
            })}
          </ol>
          <a className="admin-workflow-editor-link" href="#workflow-step-editor" ref={focusEditor}>Accéder à la configuration de l’étape</a>
        </Card>
        <div className="admin-workflow-summary">
          <Card tone="coral" className="ui-panel">
            <div className="ui-panel-header"><h2>Rôles et transitions</h2><ShieldCheck size={20} aria-hidden="true" /></div>
            <p>Les rôles affichés sur chaque étape définissent les accès dans le circuit simulé.</p>
          </Card>
          <Card className="ui-panel">
            <div className="ui-panel-header"><h2>Délai moyen</h2><Clock size={20} aria-hidden="true" /></div>
            <p>{average ? average + " h ouvrées par étape avec délai" : "Aucun délai configuré"}</p>
          </Card>
        </div>
      </div>
      <WorkflowStepEditor step={selected} draft={drafts[draftKey] ?? selected} steps={workflow.steps} roles={roles}
        onDraftChange={(draft) => setDrafts((current) => ({ ...current, [draftKey]: draft }))}
        onCancel={() => { changeStep.reset(); setDrafts((current) => ({ ...current, [draftKey]: undefined })); }}
        canEdit={canEditWorkflows} pending={changeStep.isPending} error={changeStep.error?.message}
        onSave={(fields) => { setNotice(""); changeStep.mutate(fields); }}
        onDuplicate={() => { setNotice(""); changeStep.mutate(undefined); }} />
    </div> : <EmptyState title="Aucun workflow disponible" />}
    <Dialog title="Nouveau workflow" open={creating} onClose={() => { if (!create.isPending) setCreating(false); }}>
      {creating && <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        if (!canEditWorkflows || create.isPending) return;
        const fields = new FormData(event.currentTarget);
        create.mutate({ name: String(fields.get("name") ?? ""), role: String(fields.get("role") ?? "") });
      }}>
        <Input name="name" label="Nom du workflow" maxLength={80} required disabled={create.isPending} />
        <Select name="role" label="Rôle chargé de la validation" required disabled={create.isPending} defaultValue="">
          <option disabled value="">Choisir un rôle</option>
          {active.map((role) => <option key={role.code} value={role.code}>{role.label}</option>)}
        </Select>
        <p>Le circuit commence par un brouillon, suivi d’une vérification et de deux issues, validation ou rejet.</p>
        {create.error && <Alert tone="danger">{create.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={create.isPending} onClick={() => setCreating(false)}>Annuler</Button>
          <Button type="submit" variant="secondary" isLoading={create.isPending}>Créer le workflow</Button>
        </div>
      </form>}
    </Dialog>
  </div>;
}
