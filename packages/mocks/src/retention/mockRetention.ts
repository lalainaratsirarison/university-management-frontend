import { mockAudit } from "../audit/mockAudit";

export const retentionActions = { archive: "Archiver", anonymize: "Anonymiser", delete: "Supprimer" } as const;
export const retentionUnits = { day: "Jours", month: "Mois", year: "Années" } as const;
export type RetentionAction = keyof typeof retentionActions;
export type RetentionUnit = keyof typeof retentionUnits;

export interface RetentionFields {
  resource: string;
  description: string;
  duration: number;
  unit: RetentionUnit;
  action: RetentionAction;
  active: boolean;
}
export interface RetentionSimulation { at: string; count: number }
export interface RetentionRule extends RetentionFields {
  id: string;
  lastSimulation?: RetentionSimulation;
}

const storageKey = "inedit.admin.demo.retention.v1";
export const retentionKey = ["admin", "retention"] as const;
const number = new Intl.NumberFormat("fr-FR");
const day = 86_400_000;
const fixtureEpoch = Date.now();
const dataset = [
  { age: 7, count: 2 }, { age: 40, count: 6 }, { age: 365, count: 12 },
  { age: 1110, count: 9 }, { age: 2100, count: 16 }, { age: 4000, count: 5 },
] as const;

export function formatRetention(duration: number, unit: RetentionUnit) {
  const label = unit === "day" ? (duration === 1 ? "jour" : "jours") : unit === "month" ? "mois" : duration === 1 ? "an" : "ans";
  return number.format(duration) + " " + label;
}

export function retentionCutoff(date: Date, duration: number, unit: RetentionUnit) {
  if (unit === "day") return new Date(date.getTime() - duration * day);
  const yearsAsMonths = unit === "year" ? duration * 12 : duration;
  const cutoff = new Date(date);
  const dayOfMonth = cutoff.getUTCDate();
  cutoff.setUTCDate(1);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - yearsAsMonths);
  const daysInMonth = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)).getUTCDate();
  cutoff.setUTCDate(Math.min(dayOfMonth, daysInMonth));
  return cutoff;
}

function read(): RetentionRule[] {
  const saved = localStorage.getItem(storageKey);
  if (saved) return JSON.parse(saved) as RetentionRule[];
  return [
    { id: "audit", resource: "Logs d’audit", description: "Journaux de connexion et événements de sécurité.", duration: 1, unit: "year", action: "delete", active: true },
    { id: "students", resource: "Dossiers étudiants archivés", description: "Inscriptions clôturées et parcours terminés.", duration: 5, unit: "year", action: "anonymize", active: true },
    { id: "files", resource: "Pièces justificatives", description: "Pièces téléversées pour l’instruction d’un dossier.", duration: 3, unit: "year", action: "archive", active: true },
    { id: "exams", resource: "Copies d’examens", description: "Épreuves numérisées.", duration: 2, unit: "year", action: "archive", active: false },
    { id: "payments", resource: "Historique des paiements", description: "Frais de scolarité et factures.", duration: 10, unit: "year", action: "archive", active: true },
  ];
}

function store(rules: RetentionRule[]) {
  localStorage.setItem(storageKey, JSON.stringify(rules));
}

export const mockRetention = {
  read,

  async save(input: RetentionFields, actorId: string, id?: string) {
    const rules = read();
    const current = id ? rules.find((rule) => rule.id === id) : undefined;
    if (id && !current) throw new Error("Cette règle n’est plus disponible.");
    const resource = input.resource.trim();
    const description = input.description.trim();
    if (!resource || resource.length > 80 || description.length > 240) throw new Error("Renseignez un type de données de 80 caractères au maximum et une description de 240 caractères au maximum.");
    if (!Object.hasOwn(retentionUnits, input.unit) || !Object.hasOwn(retentionActions, input.action)) throw new Error("Choisissez une unité et une action disponibles.");
    const maximum = { day: 36_600, month: 1200, year: 100 }[input.unit];
    if (!Number.isInteger(input.duration) || input.duration < 1 || input.duration > maximum) {
      throw new Error("Renseignez une durée comprise entre 1 et " + maximum + " pour cette unité.");
    }
    if (rules.some((rule) => rule.id !== id && rule.resource.toLocaleLowerCase("fr") === resource.toLocaleLowerCase("fr"))) {
      throw new Error("Une règle existe déjà pour ce type de données.");
    }
    const unchanged = current && current.resource === resource && current.duration === input.duration && current.unit === input.unit && current.action === input.action;
    const rule = { ...input, resource, description, id: current?.id ?? crypto.randomUUID(), lastSimulation: unchanged ? current.lastSimulation : undefined };
    store(current ? rules.map((entry) => entry.id === rule.id ? rule : entry) : [...rules, rule]);
    mockAudit.record({ action: current ? "RETENTION_UPDATED" : "RETENTION_CREATED", outcome: "recorded", actorId,
      target: resource, detail: formatRetention(rule.duration, rule.unit) + " · " + retentionActions[rule.action] });
  },

  async simulate(id: string, actorId: string) {
    const rules = read();
    const rule = rules.find((entry) => entry.id === id);
    if (!rule?.active) throw new Error("Activez cette règle avant de lancer une simulation.");
    const date = new Date();
    const threshold = retentionCutoff(date, rule.duration, rule.unit).getTime();
    const count = dataset.reduce((total, row) => total + (fixtureEpoch - row.age * day <= threshold ? row.count : 0), 0);
    rule.lastSimulation = { at: date.toISOString(), count };
    store(rules);
    mockAudit.record({ action: "RETENTION_SIMULATED", outcome: "recorded", actorId, target: rule.resource, detail: count + " éléments fictifs arrivés à échéance." });
    return rule.lastSimulation;
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
