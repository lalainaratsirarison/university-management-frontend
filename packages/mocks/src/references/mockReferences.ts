import { mockAudit } from "../audit/mockAudit";

export const categories = [
  { id: "countries", label: "Pays", values: [["MG", "Madagascar", "Code ISO 3166-1 alpha-2."], ["FR", "France", "Code ISO 3166-1 alpha-2."], ["MU", "Maurice", "Code ISO 3166-1 alpha-2."], ["KM", "Comores", "Code ISO 3166-1 alpha-2."], ["YU", "Ex-Yougoslavie", "Code historique conservé pour les archives.", false]] },
  { id: "nationalities", label: "Nationalités", values: [["MLG", "Malgache"], ["FRA", "Française"], ["MUS", "Mauricienne"]] },
  { id: "scholarships", label: "Types de bourses", values: [["MERITE", "Bourse au mérite"], ["SOCIALE", "Bourse sur critères sociaux"], ["MOBILITE", "Bourse de mobilité"]] },
  { id: "honors", label: "Mentions", values: [["PASSABLE", "Passable"], ["ASSEZ_BIEN", "Assez bien"], ["BIEN", "Bien"], ["TRES_BIEN", "Très bien"]] },
  { id: "enrollment", label: "Statuts d’inscription", values: [["EN_ATTENTE", "En attente"], ["VALIDEE", "Validée"], ["ANNULEE", "Annulée"]] },
  { id: "absence", label: "Motifs d’absence", values: [["MALADIE", "Maladie"], ["CONVOCATION", "Convocation officielle"], ["FAMILLE", "Motif familial"]] },
  { id: "evaluation", label: "Types d’évaluation", values: [["DEVOIR", "Devoir"], ["TP", "Travaux pratiques"], ["PROJET", "Projet"], ["EXAMEN", "Examen"], ["RATTRAPAGE", "Rattrapage"]] },
  { id: "exam-session", label: "Types de session d’examen", values: [["NORMALE", "Session normale"], ["RATTRAPAGE", "Rattrapage"], ["EXCEPTIONNELLE", "Session exceptionnelle"], ["AUTRE", "Autre"]] },
] as const;

export type ReferenceCategory = typeof categories[number]["id"];
export interface ReferenceFields {
  code: string;
  label: string;
  description: string;
  order: number;
}
export interface ReferenceEntry extends ReferenceFields {
  category: ReferenceCategory;
  active: boolean;
  updatedAt: string | null;
}

const storageKey = "inedit.admin.demo.references.v1";
export const referencesKey = ["admin", "references"] as const;

function list(): ReferenceEntry[] {
  const saved = localStorage.getItem(storageKey);
  const defaults = categories.flatMap(({ id, values }) => values.map(([code, label, description, active], index) => ({
    category: id, code, label, description: description ?? "", active: active ?? true, order: (index + 1) * 10, updatedAt: null,
  })));
  if (!saved) return defaults;
  const entries: ReferenceEntry[] = JSON.parse(saved);
  const present = new Set(entries.map(({ category }) => category));
  return [...entries, ...defaults.filter(({ category }) => !present.has(category))];
}

function store(entries: readonly ReferenceEntry[]) {
  localStorage.setItem(storageKey, JSON.stringify(entries));
}

function validate(input: ReferenceFields): ReferenceFields {
  const code = input.code.trim().toUpperCase();
  const label = input.label.trim();
  const description = input.description.trim();
  if (!/^[A-Z0-9][A-Z0-9_-]{0,31}$/.test(code)) throw new Error("Utilisez de 1 à 32 lettres, chiffres, tirets ou tirets bas pour le code.");
  if (!label || label.length > 80) throw new Error("Renseignez un libellé de 80 caractères au maximum.");
  if (description.length > 240) throw new Error("Limitez la description à 240 caractères.");
  if (!Number.isInteger(input.order) || input.order < 0 || input.order > 9999) throw new Error("Renseignez un ordre entier entre 0 et 9 999.");
  return { code, label, description, order: input.order };
}

function locate(entries: readonly ReferenceEntry[], category: ReferenceCategory, code: string) {
  const index = entries.findIndex((entry) => entry.category === category && entry.code === code);
  if (index < 0) throw new Error("Cette entrée n’est plus disponible.");
  return index;
}

function target(category: ReferenceCategory, code: string) {
  return (categories.find(({ id }) => id === category)?.label ?? category) + " · " + code;
}

export const mockReferences = {
  list,

  async create(category: ReferenceCategory, input: ReferenceFields, actorId: string) {
    const entries = list();
    const fields = validate(input);
    if (entries.some((entry) => entry.category === category && entry.code === fields.code)) {
      throw new Error("Ce code existe déjà dans ce référentiel.");
    }
    store([...entries, { category, ...fields, active: true, updatedAt: new Date().toISOString() }]);
    mockAudit.record({ action: "REFERENCE_CREATED", outcome: "success", actorId, target: target(category, fields.code) });
  },

  async update(category: ReferenceCategory, code: string, input: ReferenceFields, actorId: string) {
    const entries = list();
    const index = locate(entries, category, code);
    const fields = validate({ ...input, code });
    entries[index] = { ...entries[index], ...fields, updatedAt: new Date().toISOString() };
    store(entries);
    mockAudit.record({ action: "REFERENCE_UPDATED", outcome: "recorded", actorId, target: target(category, code) });
  },

  async setActive(category: ReferenceCategory, code: string, active: boolean, actorId: string) {
    const entries = list();
    const index = locate(entries, category, code);
    if (entries[index].active === active) return;
    entries[index] = { ...entries[index], active, updatedAt: new Date().toISOString() };
    store(entries);
    mockAudit.record({ action: "REFERENCE_STATUS_CHANGED", outcome: "recorded", actorId, target: target(category, code),
      detail: active ? "Entrée activée." : "Entrée désactivée." });
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
