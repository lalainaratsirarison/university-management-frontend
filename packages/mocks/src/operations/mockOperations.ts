import { mockAudit } from "../audit/mockAudit";
import { backupTypes, capacity, cleanupLabels, integrations, jobs, usedStorage, type Backup, type BackupType, type CleanupKind,
  type IntegrationId, type JobId, type JobRun, type OperationsState } from "./models";

const storageKey = "inedit.admin.demo.operations.v1";
export const operationsKey = ["admin", "operations"] as const;
const epoch = Date.now();
const dateBefore = (minutes: number) => new Date(epoch - minutes * 60_000).toISOString();

function read(): OperationsState {
  const saved = localStorage.getItem(storageKey);
  if (saved) return JSON.parse(saved) as OperationsState;
  return {
    runs: [
      { id: "run-1", jobId: "directory", at: dateBefore(11), duration: 4.2, success: true, detail: "Annuaire de démonstration synchronisé." },
      { id: "run-2", jobId: "reminders", at: dateBefore(75), duration: 18.6, success: true, detail: "Relances de démonstration préparées." },
      { id: "run-3", jobId: "reports", at: dateBefore(145), duration: 72, success: true, detail: "Bulletins de démonstration préparés." },
      { id: "run-4", jobId: "backup", at: dateBefore(240), duration: 45, success: false, detail: "Le délai simulé de sauvegarde a été dépassé." },
    ],
    tests: {},
    backups: [
      { id: "bkp-demo-004", at: dateBefore(24 * 60 + 240), type: "full", size: 14_800, source: "planifiée" },
      { id: "bkp-demo-003", at: dateBefore(2 * 24 * 60 + 240), type: "incremental", size: 1400, source: "planifiée" },
      { id: "bkp-demo-002", at: dateBefore(3 * 24 * 60 + 240), type: "incremental", size: 2100, source: "planifiée" },
      { id: "bkp-demo-001", at: dateBefore(7 * 24 * 60 + 240), type: "full", size: 14_500, source: "planifiée" },
    ],
    maintenance: { enabled: false, message: "Le portail est temporairement en maintenance." },
    cleanup: { cache: 1800, sessions: 1248, temporary: 420 },
  };
}

function store(state: OperationsState) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function makeBackup(state: OperationsState, type: BackupType, at: string): Backup {
  if (!Object.hasOwn(backupTypes, type)) throw new Error("Sélectionnez un type de sauvegarde valide.");
  const size = type === "full" ? 14_800 : 1400;
  if (usedStorage(state) + size > capacity) throw new Error("L’espace simulé est insuffisant pour cette sauvegarde.");
  return { id: "bkp-" + crypto.randomUUID().slice(0, 8), at, size, type, source: "manuelle" };
}

export const mockOperations = {
  read,

  async runJob(id: JobId, actorId: string) {
    const job = jobs.find((entry) => entry.id === id);
    if (!job) throw new Error("Cette tâche n’est plus disponible.");
    const state = read();
    const at = new Date().toISOString();
    const run: JobRun = { id: crypto.randomUUID(), jobId: id, at, duration: job.duration, success: true, detail: "Exécution simulée terminée." };
    if (id === "backup") {
      try {
        const backup = makeBackup(state, "incremental", at);
        state.backups.unshift(backup);
        run.detail = "Point de restauration simulé " + backup.id + " créé.";
      } catch (error) {
        run.success = false;
        run.detail = error instanceof Error ? error.message : "La sauvegarde simulée a échoué.";
      }
    }
    state.runs.unshift(run);
    store(state);
    mockAudit.record({ action: "JOB_RUN", outcome: run.success ? "success" : "blocked", actorId, target: job.name, detail: run.detail });
    return run;
  },

  async testIntegration(id: IntegrationId, actorId: string) {
    const integration = integrations.find((entry) => entry.id === id);
    if (!integration) throw new Error("Ce connecteur n’est plus disponible.");
    const state = read();
    const result = { at: new Date().toISOString(), latency: integration.latency };
    state.tests[id] = result;
    store(state);
    mockAudit.record({ action: "INTEGRATION_TESTED", outcome: result.latency === null ? "blocked" : "success", actorId, target: integration.name,
      detail: result.latency === null ? "Contrôle simulé dégradé : certificat à renouveler." : "Réponse simulée en " + result.latency + " ms." });
    return result;
  },

  async createBackup(type: BackupType, actorId: string) {
    const state = read();
    const backup = makeBackup(state, type, new Date().toISOString());
    state.backups.unshift(backup);
    store(state);
    mockAudit.record({ action: "BACKUP_CREATED", outcome: "success", actorId, target: backup.id, detail: backupTypes[type] });
    return backup;
  },

  async verifyRestore(id: string, actorId: string) {
    const state = read();
    const backup = state.backups.find((entry) => entry.id === id);
    if (!backup) throw new Error("Cette sauvegarde n’est plus disponible.");
    backup.verifiedAt = new Date().toISOString();
    store(state);
    mockAudit.record({ action: "BACKUP_VERIFIED", outcome: "success", actorId, target: id, detail: "Test de restauration simulé réussi." });
  },

  async setMaintenance(enabled: boolean, message: string, actorId: string) {
    const state = read();
    const text = message.trim();
    if (enabled && (!text || text.length > 240)) throw new Error("Renseignez un message de maintenance de 240 caractères au maximum.");
    state.maintenance = { enabled, message: enabled ? text : state.maintenance.message };
    store(state);
    mockAudit.record({ action: "MAINTENANCE_TOGGLED", outcome: "recorded", actorId, target: "Mode maintenance",
      detail: enabled ? "Mode simulé activé." : "Mode simulé désactivé." });
  },

  async clean(kind: CleanupKind, actorId: string) {
    if (!Object.hasOwn(cleanupLabels, kind)) throw new Error("Cet outil n’est plus disponible.");
    const state = read();
    const count = state.cleanup[kind];
    if (count === 0) return 0;
    state.cleanup[kind] = 0;
    store(state);
    mockAudit.record({ action: "MAINTENANCE_CLEANUP", outcome: "recorded", actorId, target: cleanupLabels[kind] });
    return count;
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
