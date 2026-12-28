import { mockAudit } from "../audit/mockAudit";

export const environments = { production: "Production", staging: "Staging" } as const;
export const audiences = { all: "Tous", admin: "Administration", beta: "Bêta" } as const;

export type FlagEnvironment = keyof typeof environments;
export type FlagAudience = keyof typeof audiences;

export interface FlagFields {
  key: string;
  name: string;
  description: string;
  environment: FlagEnvironment;
  audience: FlagAudience;
  enabled: boolean;
}

export interface FeatureFlag extends FlagFields {
  updatedBy?: string;
  updatedAt?: string;
}

const initialFlags: readonly FeatureFlag[] = [
  { key: "online_payment", name: "Paiement en ligne par carte", description: "Règlement des frais de scolarité par carte.", environment: "production", audience: "all", enabled: true },
  { key: "attendance.qr", name: "Présence par QR Code", description: "Émargement rapide en salle de cours.", environment: "production", audience: "all", enabled: true },
  { key: "anonymous_exam_copies", name: "Correction anonyme des copies", description: "Anonymisation des copies d’examen.", environment: "staging", audience: "admin", enabled: true },
  { key: "student.portal_v2", name: "Portail étudiant v2", description: "Nouvelle interface du tableau de bord étudiant.", environment: "production", audience: "beta", enabled: true },
  { key: "notification.sms", name: "Notifications SMS", description: "Alertes urgentes d’annulation de cours.", environment: "staging", audience: "admin", enabled: false },
  { key: "document.pdf_advanced", name: "Export PDF avancé", description: "Génération de relevés de notes signés.", environment: "production", audience: "all", enabled: false },
];

const storageKey = "inedit.admin.demo.feature-flags.v1";
export const featureFlagsKey = ["admin", "feature-flags"] as const;

export function flagId({ key, environment }: Pick<FeatureFlag, "key" | "environment">) {
  return environment + ":" + key;
}

function list(): FeatureFlag[] {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as FeatureFlag[] : [...initialFlags];
}

function store(flags: readonly FeatureFlag[]) {
  localStorage.setItem(storageKey, JSON.stringify(flags));
}

function validate(input: FlagFields): FlagFields {
  const key = input.key.trim().toLowerCase();
  const name = input.name.trim();
  const description = input.description.trim();
  if (!/^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/.test(key) || key.length > 64) {
    throw new Error("Saisissez une clé de 64 caractères au maximum, par exemple notification.sms.");
  }
  if (!name || name.length > 80) throw new Error("Renseignez un nom de fonctionnalité de 80 caractères au maximum.");
  if (description.length > 240) throw new Error("Limitez la description à 240 caractères.");
  if (!Object.hasOwn(environments, input.environment) || !Object.hasOwn(audiences, input.audience)) {
    throw new Error("Choisissez un environnement et une cible valides.");
  }
  return { ...input, key, name, description };
}

function indexOf(flags: readonly FeatureFlag[], id: string) {
  const index = flags.findIndex((entry) => flagId(entry) === id);
  if (index === -1) throw new Error("Ce flag n’est plus disponible.");
  return index;
}

function auditTarget(flag: FeatureFlag) {
  return flag.key + " · " + environments[flag.environment];
}

export const mockFeatureFlags = {
  list,

  async save(input: FlagFields, actorId: string, id?: string) {
    const flags = list();
    const index = id ? indexOf(flags, id) : -1;
    const existing = index >= 0 ? flags[index] : undefined;
    const fields = validate(existing ? { ...input, key: existing.key, environment: existing.environment, enabled: existing.enabled } : input);
    const entry: FeatureFlag = { ...fields, updatedBy: actorId, updatedAt: new Date().toISOString() };
    if (!existing && flags.some((flag) => flagId(flag) === flagId(entry))) {
      throw new Error("Cette clé existe déjà dans cet environnement.");
    }

    if (existing) flags[index] = entry;
    else flags.push(entry);
    store(flags);
    mockAudit.record({ action: existing ? "FLAG_UPDATED" : "FLAG_CREATED", outcome: "recorded", actorId,
      target: auditTarget(entry), detail: "Cible : " + audiences[entry.audience] });
  },

  async setEnabled(id: string, enabled: boolean, actorId: string) {
    const flags = list();
    const index = indexOf(flags, id);
    const current = flags[index];
    if (current.enabled === enabled) return;
    flags[index] = { ...current, enabled, updatedBy: actorId, updatedAt: new Date().toISOString() };
    store(flags);
    mockAudit.record({ action: "FLAG_TOGGLED", outcome: "recorded", actorId, target: auditTarget(current),
      detail: enabled ? "Flag activé." : "Flag désactivé." });
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
