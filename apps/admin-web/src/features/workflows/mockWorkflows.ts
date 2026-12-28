import { mockAudit } from "../audit/mockAudit";

export const stepKinds = { initial: "Initiale", intermediate: "Intermédiaire", final: "Finale" } as const;
export interface WorkflowTransition { label: string; to: string }

export interface WorkflowStep {
  id: string;
  kind: keyof typeof stepKinds;
  label: string;
  description: string;
  sla: number;
  roles: string[];
  notify: boolean;
  requireComment: boolean;
  transitions: WorkflowTransition[];
}

export type StepFields = Omit<WorkflowStep, "id" | "kind">;
export interface Workflow { id: string; name: string; active: boolean; version: number; steps: WorkflowStep[] }

const storageKey = "inedit.admin.demo.workflows.v1";
export const workflowsKey = ["admin", "workflows"] as const;

function step(id: string, kind: WorkflowStep["kind"], label: string, description: string, roles: string[], transitions: WorkflowTransition[], sla = 0): WorkflowStep {
  return { id, kind, label, description, roles, transitions, sla, notify: kind !== "initial", requireComment: kind === "intermediate" };
}

function circuit(id: string, name: string, reviewer: string, reviewLabel: string, reviewDescription: string, submitted = false): Workflow {
  const draft = step("draft", "initial", "Brouillon", "Dossier en cours de préparation.", ["ETUDIANT"], [
    { to: submitted ? "submitted" : "review", label: "Soumettre le dossier" },
  ]);
  const review = step("review", "intermediate", reviewLabel, reviewDescription, [reviewer], [
    { to: "accepted", label: "Valider" }, { to: "rejected", label: "Rejeter" },
  ], 48);
  return { id, name, active: true, version: 1, steps: [
    draft,
    ...(submitted ? [step("submitted", "intermediate", "Soumis", "Dossier transmis au service chargé du contrôle.", [reviewer], [
      { to: "review", label: "Assigner le dossier" },
    ], 24)] : []),
    review,
    step("accepted", "final", "Validé", "Le service confirme la demande.", [reviewer], []),
    step("rejected", "final", "Rejeté", "Le dossier est clos avec un motif de refus.", [reviewer], []),
  ] };
}

function read(): Workflow[] {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as Workflow[] : [
    circuit("enrollment", "Inscription étudiante", "SCOLARITE", "En vérification scolarité", "Contrôle des diplômes, relevés et pièces administratives.", true),
    circuit("certificate", "Demande d’attestation", "SCOLARITE", "En traitement", "Vérification des éléments nécessaires à l’attestation."),
    circuit("absence", "Justification d’absence", "ENSEIGNANT", "Justificatif en examen", "Contrôle de la pièce justificative par le référent."),
    circuit("refund", "Remboursement finance", "DIRECTEUR", "Vérification financière", "Examen de la demande et des pièces de paiement."),
  ];
}

function store(workflows: Workflow[]) {
  localStorage.setItem(storageKey, JSON.stringify(workflows));
}

function locate(id: string, stepId: string) {
  const workflows = read();
  const workflow = workflows.find((entry) => entry.id === id);
  const current = workflow?.steps.find((entry) => entry.id === stepId);
  if (!workflow || !current) throw new Error("Cette étape n’est plus disponible.");
  return { workflows, workflow, current };
}

export const mockWorkflows = {
  read,

  async create(name: string, reviewer: string, actorId: string) {
    const workflows = read();
    const label = name.trim();
    if (!label || label.length > 80) throw new Error("Renseignez un nom de workflow de 80 caractères au maximum.");
    if (!reviewer) throw new Error("Sélectionnez le rôle chargé de valider le dossier.");
    if (workflows.some((entry) => entry.name.toLocaleLowerCase("fr") === label.toLocaleLowerCase("fr"))) {
      throw new Error("Un workflow porte déjà ce nom.");
    }
    const workflow = circuit(crypto.randomUUID(), label, reviewer, "En vérification", "Le rôle désigné examine la demande.");
    store([...workflows, workflow]);
    mockAudit.record({ action: "WORKFLOW_CREATED", outcome: "recorded", actorId, target: workflow.name });
    return workflow;
  },

  async updateStep(id: string, stepId: string, input: StepFields, actorId: string) {
    const { workflows, workflow, current } = locate(id, stepId);
    const label = input.label.trim();
    const description = input.description.trim();
    if (!label || label.length > 80 || description.length > 240) throw new Error("Limitez le libellé à 80 caractères et la description à 240 caractères.");
    if (!Number.isInteger(input.sla) || input.sla < 0 || input.sla > 720) throw new Error("Renseignez un délai de 0 à 720 heures ouvrées.");
    if (!input.roles.length) throw new Error("Sélectionnez au moins un rôle autorisé.");
    if (input.transitions.length !== current.transitions.length || input.transitions.some(({ label: text, to }, index) =>
      to !== current.transitions[index].to || !text.trim() || text.trim().length > 80)) {
      throw new Error("Renseignez un libellé de 80 caractères au maximum pour chaque transition.");
    }
    const updated = { ...current, ...input, label, description, transitions: input.transitions.map((entry) => ({ ...entry, label: entry.label.trim() })) };
    workflow.steps = workflow.steps.map((entry) => entry.id === stepId ? updated : entry);
    workflow.version += 1;
    store(workflows);
    mockAudit.record({ action: "WORKFLOW_STEP_UPDATED", outcome: "recorded", actorId, target: workflow.name, detail: updated.label });
    return updated;
  },

  async duplicateStep(id: string, stepId: string, actorId: string) {
    const { workflows, workflow, current } = locate(id, stepId);
    if (current.kind !== "intermediate") throw new Error("Sélectionnez une étape intermédiaire à dupliquer.");
    const copy = { ...current, id: crypto.randomUUID(), label: current.label.slice(0, 68).trimEnd() + " (copie)" };
    current.transitions = [{ label: "Poursuivre la vérification", to: copy.id }];
    workflow.steps.splice(workflow.steps.indexOf(current) + 1, 0, copy);
    workflow.version += 1;
    store(workflows);
    mockAudit.record({ action: "WORKFLOW_STEP_DUPLICATED", outcome: "recorded", actorId, target: workflow.name, detail: copy.label });
    return copy;
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
