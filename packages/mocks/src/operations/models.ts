export const jobs = [
  { id: "directory", name: "Synchronisation LDAP", description: "Mise à jour du référentiel des comptes.", schedule: "Toutes les 15 min", duration: 4.2 },
  { id: "reminders", name: "Relances de paiement", description: "Préparation des notifications de scolarité.", schedule: "Tous les jours à 08 h", duration: 18.6 },
  { id: "reports", name: "Génération des bulletins", description: "Préparation des relevés de notes PDF.", schedule: "Chaque nuit à 02 h", duration: 72 },
  { id: "backup", name: "Sauvegarde de la base de données", description: "Création d’un point de restauration simulé.", schedule: "Chaque nuit à 03 h", duration: 31.5 },
] as const;

export const integrations = [
  { id: "payment", name: "Passerelle de paiement Stripe", description: "Paiements de scolarité · Webhook", latency: 112 },
  { id: "sms", name: "Service SMS Twilio", description: "Alertes du portail · API", latency: 148 },
  { id: "mail", name: "Serveur SMTP universitaire", description: "Notifications par e-mail · SMTP", latency: 34 },
  { id: "ent", name: "Connecteur ENT", description: "Fédération SAML · Synchronisation des cours", latency: null },
] as const;

export type JobId = typeof jobs[number]["id"];
export type IntegrationId = typeof integrations[number]["id"];
export type BackupType = "full" | "incremental";
export type CleanupKind = "cache" | "sessions" | "temporary";

export const backupTypes = { full: "Complète", incremental: "Incrémentielle" } as const;
export const cleanupLabels = { cache: "Cache système", sessions: "Sessions expirées", temporary: "Fichiers temporaires" } as const;

export interface JobRun {
  id: string;
  jobId: JobId;
  at: string;
  duration: number;
  success: boolean;
  detail: string;
}
export interface ConnectorTest {
  at: string;
  latency: number | null;
}
export interface Backup {
  id: string;
  at: string;
  type: BackupType;
  size: number;
  source: "planifiée" | "manuelle";
  verifiedAt?: string;
}
export interface OperationsState {
  runs: JobRun[];
  tests: Partial<Record<IntegrationId, ConnectorTest>>;
  backups: Backup[];
  maintenance: { enabled: boolean; message: string };
  cleanup: Record<CleanupKind, number>;
}

export const capacity = 100_000;
const baseline = 29_180;
export function usedStorage(state: OperationsState) {
  return baseline + state.cleanup.cache + state.cleanup.temporary + state.backups.reduce((total, backup) => total + backup.size, 0);
}

export const operationDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });
const number = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
export function formatStorage(size: number) {
  return size >= 1000 ? number.format(size / 1000) + " Go" : number.format(size) + " Mo";
}

export function downloadManifest(backup: Backup) {
  const manifest = JSON.stringify({ simulation: true, identifiant: backup.id, date: backup.at,
    type: backupTypes[backup.type], tailleSimuleeMo: backup.size, restaurationVerifieeLe: backup.verifiedAt ?? null }, null, 2);
  const url = URL.createObjectURL(new Blob([manifest], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = backup.id + "-simulation.json";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
