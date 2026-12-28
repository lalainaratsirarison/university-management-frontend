import { mockAudit } from "../audit/mockAudit";

export const resetPolicies = { never: "Jamais", yearly: "Annuelle", monthly: "Mensuelle" } as const;
export type ResetPolicy = keyof typeof resetPolicies;

export interface SequenceFields {
  label: string;
  prefix: string;
  mask: string;
  resetPolicy: ResetPolicy;
  active: boolean;
}

export interface NumberSequence extends SequenceFields {
  id: string;
  value: number;
  period: string;
}

interface Simulation {
  identifier: string;
  sequenceLabel: string;
  at: string;
}
interface NumberingState {
  sequences: NumberSequence[];
  issued: string[];
  last: Simulation | null;
}

const storageKey = "inedit.admin.demo.numbering.v1";
export const numberingKey = ["admin", "numbering"] as const;
export const defaultMask = "{PREFIX}-{YYYY}-{0000}";
const campusDate = new Intl.DateTimeFormat("en", { year: "numeric", month: "2-digit", timeZone: "Indian/Antananarivo" });

function dateTokens(date: Date) {
  const parts = campusDate.formatToParts(date);
  return {
    year: parts.find(({ type }) => type === "year")?.value ?? "",
    month: parts.find(({ type }) => type === "month")?.value ?? "",
  };
}

function periodKey(policy: ResetPolicy, date: Date) {
  const { year, month } = dateTokens(date);
  if (policy === "monthly") return year + "-" + month;
  return policy === "yearly" ? year : "";
}

export function formatNumber(mask: string, prefix: string, value: number, date = new Date()) {
  const { year, month } = dateTokens(date);
  return mask.replaceAll("{PREFIX}", prefix).replaceAll("{YYYY}", year).replaceAll("{MM}", month)
    .replace(/\{(0{1,8})\}/g, (_, zeros: string) => String(value).padStart(zeros.length, "0"));
}

export function currentCounter(sequence: NumberSequence, date = new Date()) {
  return sequence.period === periodKey(sequence.resetPolicy, date) ? sequence.value : 0;
}

export function nextNumber(sequence: NumberSequence, issued: ReadonlySet<string>, date = new Date()) {
  let value = currentCounter(sequence, date) + 1;
  let identifier = formatNumber(sequence.mask, sequence.prefix, value, date);
  while (issued.has(identifier)) {
    value += 1;
    identifier = formatNumber(sequence.mask, sequence.prefix, value, date);
  }
  return { value, identifier };
}

export function nextReset(sequences: readonly NumberSequence[], date = new Date()) {
  const { year, month } = dateTokens(date);
  if (sequences.some(({ active, resetPolicy }) => active && resetPolicy === "monthly")) return new Date(Date.UTC(Number(year), Number(month), 1));
  if (sequences.some(({ active, resetPolicy }) => active && resetPolicy === "yearly")) return new Date(Date.UTC(Number(year) + 1, 0, 1));
  return null;
}

function seed(date = new Date()): NumberingState {
  const examples = [
    { id: "STUDENT", label: "Matricule étudiant", prefix: "ETU", value: 1, resetPolicy: "yearly" },
    { id: "INVOICE", label: "Numéro de facture", prefix: "FAC", value: 142, resetPolicy: "yearly" },
    { id: "RECEIPT", label: "Reçu de paiement", prefix: "REC", value: 89, resetPolicy: "monthly" },
    { id: "FILE", label: "Numéro de dossier", prefix: "DOS", value: 418, resetPolicy: "yearly" },
    { id: "CERTIFICATE", label: "Attestation", prefix: "ATT", value: 64, resetPolicy: "never" },
    { id: "PAYMENT", label: "Référence de paiement", prefix: "PAY", value: 0, resetPolicy: "yearly" },
  ] as const;
  const sequences = examples.map((entry) => ({
    ...entry, active: true, period: periodKey(entry.resetPolicy, date),
    mask: entry.resetPolicy === "monthly" ? "{PREFIX}-{YYYY}{MM}-{0000}" : defaultMask,
  }));
  const issued = sequences.flatMap(({ mask, prefix, value }) =>
    Array.from({ length: value }, (_, index) => formatNumber(mask, prefix, index + 1, date)));
  const invoice = sequences[1];
  return { sequences, issued, last: {
    identifier: formatNumber(invoice.mask, invoice.prefix, invoice.value, date), sequenceLabel: invoice.label, at: date.toISOString(),
  } };
}

function read(): NumberingState {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return seed();
  const state = JSON.parse(saved) as NumberingState;
  if (!state.sequences.some(({ id }) => id === "PAYMENT")) {
    state.sequences.push({ id: "PAYMENT", label: "Référence de paiement", prefix: "PAY", value: 0,
      mask: defaultMask, active: true, period: periodKey("yearly", new Date()), resetPolicy: "yearly" });
  }
  return state;
}

function store(state: NumberingState) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function validate(input: SequenceFields): SequenceFields {
  const label = input.label.trim();
  const prefix = input.prefix.trim().toUpperCase();
  const mask = input.mask.trim();
  if (!label || label.length > 80) throw new Error("Renseignez un nom de séquence de 80 caractères au maximum.");
  if (!/^[A-Z][A-Z0-9]{0,11}$/.test(prefix)) throw new Error("Saisissez de 1 à 12 lettres ou chiffres pour le préfixe, en commençant par une lettre.");
  if (!Object.hasOwn(resetPolicies, input.resetPolicy)) throw new Error("Choisissez une règle de réinitialisation.");
  const counters = mask.match(/\{0{1,8}\}/g) ?? [];
  const literal = mask.replace(/\{(?:PREFIX|YYYY|MM|0{1,8})\}/g, "");
  if (!mask || mask.length > 60 || counters.length !== 1 || !mask.includes("{PREFIX}") || !/^[A-Z0-9/_-]*$/.test(literal)) {
    throw new Error("Le masque doit inclure {PREFIX} et un compteur, par exemple {0000}. Les autres éléments autorisés sont {YYYY}, {MM}, les lettres majuscules, chiffres, tirets, barres obliques et tirets bas.");
  }
  if ((input.resetPolicy !== "never" && !mask.includes("{YYYY}")) || (input.resetPolicy === "monthly" && !mask.includes("{MM}"))) {
    throw new Error("Ajoutez {YYYY} pour un cycle annuel et {YYYY} avec {MM} pour un cycle mensuel.");
  }
  return { label, prefix, mask, resetPolicy: input.resetPolicy, active: input.active };
}

function getSequence(state: NumberingState, id: string) {
  const sequence = state.sequences.find((entry) => entry.id === id);
  if (!sequence) throw new Error("Cette séquence n’est plus disponible.");
  return sequence;
}

export const mockNumbering = {
  read,

  allocate(id: "INVOICE" | "RECEIPT" | "PAYMENT") {
    const state = read();
    const sequence = getSequence(state, id);
    if (!sequence.active) throw new Error("Activez la séquence « " + sequence.label + " » dans Numérotation automatique.");
    const now = new Date();
    const { value, identifier } = nextNumber(sequence, new Set(state.issued), now);
    sequence.value = value;
    sequence.period = periodKey(sequence.resetPolicy, now);
    state.issued.push(identifier);
    store(state);
    return identifier;
  },

  async save(input: SequenceFields, actorId: string, id?: string) {
    const state = read();
    const fields = validate(input);
    const existing = id ? getSequence(state, id) : undefined;
    if (state.sequences.some((entry) => entry.id !== id && entry.prefix === fields.prefix)) {
      throw new Error("Une séquence utilise déjà ce préfixe.");
    }
    const now = new Date();
    const next: NumberSequence = {
      ...fields, id: existing?.id ?? crypto.randomUUID(), period: periodKey(fields.resetPolicy, now),
      value: existing ? currentCounter(existing, now) : 0,
    };
    store({ ...state, sequences: existing
      ? state.sequences.map((entry) => entry.id === next.id ? next : entry)
      : [...state.sequences, next] });
    mockAudit.record({ action: existing ? "SEQUENCE_UPDATED" : "SEQUENCE_CREATED", outcome: "recorded", actorId, target: next.label });
    return next;
  },

  async resetCounter(id: string, actorId: string) {
    const state = read();
    const sequence = getSequence(state, id);
    store({ ...state, sequences: state.sequences.map((entry) => entry.id === id
      ? { ...entry, value: 0, period: periodKey(entry.resetPolicy, new Date()) } : entry) });
    mockAudit.record({ action: "SEQUENCE_RESET", outcome: "recorded", actorId, target: sequence.label });
  },

  async simulate(id: string, actorId: string) {
    const state = read();
    const sequence = getSequence(state, id);
    if (!sequence.active) throw new Error("Activez la séquence avant de simuler un identifiant.");
    const now = new Date();
    const { value, identifier } = nextNumber(sequence, new Set(state.issued), now);
    store({
      sequences: state.sequences.map((entry) => entry.id === id ? { ...entry, value, period: periodKey(entry.resetPolicy, now) } : entry),
      issued: [...state.issued, identifier],
      last: { identifier, sequenceLabel: sequence.label, at: now.toISOString() },
    });
    mockAudit.record({ action: "SEQUENCE_SIMULATED", outcome: "recorded", actorId, target: sequence.label, detail: identifier });
    return identifier;
  },

  reset() {
    localStorage.removeItem(storageKey);
  },
};
