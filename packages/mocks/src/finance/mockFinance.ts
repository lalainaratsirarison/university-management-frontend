import { academicDate, mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import { isDay } from "../scheduling/scheduleModels";
import { enrolledLevel } from "../students/models";
import { chargePreview, type ChargeSelection } from "./financeEligibility";
import { financeEntry as existing, readFinance as list, resetFinance, writeFinance as write } from "./financeStorage";
import { chargeNet, currencies, currentSchedule, feeCategories, frequencies, type Charge, type FeeType, type FeeTypeInput,
  type FinanceData, type InstallmentInput, type PaymentSchedule, type Tariff, type TariffInput } from "./financeModels";

function text(value: string, max: number, required = true) {
  const result = value.trim();
  if (result.length > max || (required && !result)) throw new Error("Utilisez " + max + " caractères maximum pour les champs de texte requis.");
  return result;
}

function code(value: string) {
  const result = value.trim().toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9-]{0,23}$/.test(result)) throw new Error("Utilisez un code de 1 à 24 caractères avec des lettres, chiffres et tirets.");
  return result;
}

function tariffSettings(data: FinanceData, input: TariffInput) {
  const fee = data.feeTypes.find(({ id, archived }) => id === input.feeId && !archived);
  const year = mockAcademicYears.list().find(({ id, status }) => id === input.year && (status === "planned" || status === "active"));
  const program = programsForEnrollment(mockAcademicStructure.list()).find(({ id }) => input.programId === id);
  const level = program?.levels.find(({ number, archived }) => input.level === number && !archived);
  if (!fee || !year || (input.programId && !program) || (input.level !== null && !level)) {
    throw new Error("Sélectionnez des frais actifs, une année ouverte et un contexte valide.");
  }
  if (!isDay(input.start) || !isDay(input.end) || input.start < year.start || input.end > year.end || input.start > input.end) {
    throw new Error("La période du tarif doit être comprise dans l’année universitaire.");
  }
  if (!Number.isSafeInteger(input.amountMinor) || input.amountMinor <= 0 || input.amountMinor > 999999999999
    || !Object.hasOwn(frequencies, input.frequency) || !Object.hasOwn(currencies, input.currency)) {
    throw new Error("Vérifiez le montant, la fréquence et la devise.");
  }
  return {
    code: input.code, label: text(input.label, 120), feeId: fee.id, feeLabel: fee.label, year: input.year,
    programId: input.programId, program: program?.label ?? "Toutes formations", level: input.level, levelLabel: level?.label ?? "Tous niveaux",
    amountMinor: input.amountMinor, currency: input.currency, frequency: input.frequency, start: input.start, end: input.end,
  };
}

export const mockFinance = {
  list,
  reset: resetFinance,

  saveFee(input: FeeTypeInput, actorId: string, current?: FeeType) {
    const data = list();
    const item = current ? existing(data.feeTypes, current.id, current.revision) : undefined;
    const identity = item?.code ?? code(input.code);
    if (!item && data.feeTypes.some((entry) => entry.code === identity)) throw new Error("Ce code de frais est déjà utilisé.");
    if (!Object.hasOwn(feeCategories, input.category)) throw new Error("Choisissez une catégorie de frais.");
    const next = { code: identity, label: text(input.label, 120), description: text(input.description, 400, false), category: input.category };
    const fee: FeeType = item ?? { ...next, id: crypto.randomUUID(), archived: false, revision: 0 };
    Object.assign(fee, next);
    fee.revision++;
    if (!item) data.feeTypes.push(fee);
    write(data, actorId, fee.label, item ? "Type de frais modifié" : "Type de frais créé");
    return fee;
  },

  archiveFee(id: string, revision: number, archive: boolean, actorId: string) {
    const data = list();
    const fee = existing(data.feeTypes, id, revision);
    fee.archived = archive;
    fee.revision++;
    write(data, actorId, fee.label, archive ? "Type de frais archivé" : "Type de frais réactivé");
  },

  saveTariff(input: TariffInput, actorId: string, current?: Tariff, basedOn?: Tariff) {
    const data = list();
    const item = current ? existing(data.tariffs, current.id, current.revision) : undefined;
    const base = basedOn ? existing(data.tariffs, basedOn.id, basedOn.revision) : undefined;
    if (item && item.status !== "draft") throw new Error("Créez une nouvelle version pour modifier un tarif publié.");
    if (base && (base.status === "draft" || data.tariffs.some((entry) => entry.code === base.code && entry.version > base.version))) {
      throw new Error("Créez la version à partir du dernier tarif publié ou archivé.");
    }
    const lineage = item?.basedOn ? data.tariffs.find(({ id }) => id === item.basedOn) : base;
    if (lineage && (input.feeId !== lineage.feeId || input.year !== lineage.year || input.programId !== lineage.programId || input.level !== lineage.level
      || input.frequency !== lineage.frequency || input.currency !== lineage.currency || input.start <= lineage.start
      || data.charges.some((charge) => charge.tariffCode === lineage.code && charge.referenceDate >= input.start))) {
      throw new Error("Conservez le contexte, la fréquence et la devise. Choisissez une date d’effet ultérieure aux charges existantes.");
    }
    const identifier = item?.code ?? base?.code ?? code(input.code);
    if (!item && !base && data.tariffs.some((entry) => entry.code === identifier)) throw new Error("Ce code de tarif est déjà utilisé.");
    const values = { ...tariffSettings(data, input), code: identifier };
    const tariff: Tariff = item ?? { ...values, id: crypto.randomUUID(), version: (base?.version ?? 0) + 1,
      revision: 0, status: "draft", basedOn: base?.id };
    Object.assign(tariff, values);
    tariff.revision++;
    if (!item) data.tariffs.unshift(tariff);
    write(data, actorId, tariff.label, "Brouillon du tarif · V" + tariff.version);
    return tariff;
  },

  transitionTariff(id: string, revision: number, next: "active" | "archived", actorId: string) {
    const data = list();
    const tariff = existing(data.tariffs, id, revision);
    if (next === "active" && tariff.status === "draft") {
      tariffSettings(data, tariff);
      if (data.tariffs.some((entry) => entry.status === "active" && entry.code !== tariff.code && entry.feeId === tariff.feeId
        && entry.year === tariff.year && entry.programId === tariff.programId && entry.level === tariff.level
        && entry.start <= tariff.end && tariff.start <= entry.end)) {
        throw new Error("Un autre tarif couvre les mêmes frais, le même contexte et la même période.");
      }
      if (tariff.basedOn && data.charges.some((charge) => charge.tariffCode === tariff.code && charge.referenceDate >= tariff.start)) {
        throw new Error("Une charge émise depuis la préparation du brouillon empêche cette date d’effet.");
      }
      const prior = data.tariffs.find((entry) => entry.id === tariff.basedOn);
      if (prior) {
        prior.supersededFrom = tariff.start;
        prior.revision++;
      }
    } else if (next !== "archived" || tariff.status === "archived") throw new Error("Ce changement de statut est indisponible.");
    tariff.status = next;
    tariff.revision++;
    write(data, actorId, tariff.label, (next === "active" ? "Tarif activé" : "Tarif archivé") + " · V" + tariff.version);
  },

  preview(input: ChargeSelection) { return chargePreview(list(), input); },

  generate(input: ChargeSelection, tariffRevision: number, students: readonly string[], actorId: string, activate = false) {
    const data = list();
    const { tariff, rows, cycle } = chargePreview(data, input);
    const selected = new Set(students);
    const eligible = rows.filter(({ studentId, reason }) => selected.has(studentId) && !reason);
    if (tariff.revision !== tariffRevision || !eligible.length || eligible.length !== selected.size) {
      throw new Error("La sélection ou le tarif a changé. Actualisez l’aperçu.");
    }
    const charges = eligible.map(({ studentId, name, enrollment }): Charge => ({
      id: crypto.randomUUID(), code: "CHG-" + String(data.nextChargeNumber++).padStart(5, "0"), revision: 1,
      tariffId: tariff.id, tariffCode: tariff.code, tariffVersion: tariff.version, feeId: tariff.feeId, feeLabel: tariff.feeLabel,
      studentId, studentName: name, year: tariff.year, program: enrollment.program, level: enrollment.level, label: tariff.label + " · " + enrolledLevel(enrollment),
      cycle, referenceDate: input.referenceDate, dueDate: input.dueDate, quantity: input.quantity, unitMinor: tariff.amountMinor,
      currency: tariff.currency, discountMinor: 0, penaltyMinor: 0, paidMinor: 0, status: activate ? "active" : "draft",
    }));
    data.charges.unshift(...charges);
    write(data, actorId, tariff.label, charges.length + (activate ? " charges générées et activées" : " charges préparées") + " · échéance " + academicDate(input.dueDate));
    return charges;
  },

  changeCharge(id: string, revision: number, next: "active" | "cancelled", actorId: string, reason = "") {
    const data = list();
    const charge = existing(data.charges, id, revision);
    if (next === "active" && charge.status !== "draft") throw new Error("Seule une charge en brouillon peut être activée.");
    if (next === "cancelled" && (charge.paidMinor > 0 || charge.status === "cancelled")) {
      throw new Error("Cette charge est déjà annulée ou comporte un paiement.");
    }
    if (next === "cancelled") {
      if (data.invoices.some((invoice) => invoice.status === "issued" && invoice.lines.some(({ chargeId }) => chargeId === id))) {
        throw new Error("Annulez la facture émise avant d’annuler cette charge.");
      }
      charge.reason = text(reason, 240);
      const schedule = currentSchedule(data, id);
      if (schedule) {
        schedule.status = "cancelled";
        schedule.reason = charge.reason;
        schedule.revision++;
      }
    }
    charge.status = next;
    charge.revision++;
    write(data, actorId, charge.code, next === "active" ? "Charge activée" : "Charge annulée · " + charge.reason);
    return charge;
  },

  saveSchedule(chargeId: string, installments: InstallmentInput[], actorId: string, current?: PaymentSchedule) {
    const data = list();
    const charge = data.charges.find(({ id }) => id === chargeId);
    if (!charge || charge.status !== "active" || charge.paidMinor > 0) throw new Error("Choisissez une charge active sans paiement.");
    const previous = currentSchedule(data, chargeId);
    if (previous && (!current || previous.id !== current.id || previous.revision !== current.revision || previous.status !== "draft")) {
      throw new Error("Cette charge possède déjà un échéancier en cours.");
    }
    if (current && !previous) throw new Error("L’échéancier a changé. Rechargez la page.");
    const year = mockAcademicYears.list().find(({ id }) => id === charge.year);
    if (!year || installments.length < 2 || installments.length > 12 || installments.some((entry, index) =>
      !isDay(entry.dueDate) || entry.dueDate < charge.referenceDate || entry.dueDate > year.end
      || (index > 0 && entry.dueDate <= installments[index - 1].dueDate) || !Number.isSafeInteger(entry.amountMinor) || entry.amountMinor <= 0)) {
      throw new Error("Renseignez de 2 à 12 échéances positives, avec des dates croissantes dans l’année universitaire.");
    }
    if (installments.reduce((sum, item) => sum + item.amountMinor, 0) !== chargeNet(charge)) {
      throw new Error("Le total des échéances doit correspondre exactement au montant de la charge.");
    }
    const version = Math.max(0, ...data.schedules.filter((entry) => entry.chargeId === chargeId).map((entry) => entry.version)) + 1;
    const schedule: PaymentSchedule = previous ?? { id: crypto.randomUUID(), status: "draft", installments: [], revision: 0, version, chargeId };
    schedule.installments = installments.map((entry) => ({ ...entry, id: crypto.randomUUID(), paidMinor: 0 }));
    schedule.revision++;
    if (!previous) data.schedules.unshift(schedule);
    write(data, actorId, charge.code, "Échéancier préparé · V" + schedule.version);
    return schedule;
  },

  changeSchedule(id: string, revision: number, next: "active" | "cancelled", actorId: string, reason = "") {
    const data = list();
    const schedule = existing(data.schedules, id, revision);
    const charge = data.charges.find((entry) => entry.id === schedule.chargeId);
    if (!charge || charge.status !== "active" || (charge.paidMinor > 0 && (next === "active" || schedule.status === "active")) || schedule.status === "cancelled"
      || (next === "active" && schedule.status !== "draft")) throw new Error("Cet échéancier n’est plus modifiable.");
    if (next === "cancelled") schedule.reason = text(reason, 240);
    schedule.status = next;
    schedule.revision++;
    write(data, actorId, charge.code, next === "active" ? "Échéancier activé" : "Échéancier annulé · " + schedule.reason);
    return schedule;
  },
};
