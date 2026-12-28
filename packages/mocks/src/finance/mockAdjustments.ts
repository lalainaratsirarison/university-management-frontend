import { isDay } from "../scheduling/scheduleModels";
import { chargeBalance, chargeNet, currencies, currentSchedule, financeDay, formatMoney, type Charge, type FinanceData } from "./financeModels";
import { discountKinds, penaltyKinds, type Discount, type Penalty, type PenaltyInput, type PenaltyRule } from "./financeOperations";
import { financeEntry, readFinance, writeFinance } from "./financeStorage";

const instant = () => new Date().toISOString();
const percent = (base: number, rate: number) => Number((BigInt(base) * BigInt(rate) + 5000n) / 10000n);
function required(value: string, max = 250) {
  const result = value.trim();
  if (!result || result.length > max) throw new Error("Renseignez un libellé ou un motif de " + max + " caractères maximum.");
  return result;
}

function chargeFor(data: FinanceData, id: string) {
  const charge = data.charges.find((item) => item.id === id);
  if (!charge || charge.status !== "active") throw new Error("Sélectionnez une charge active.");
  return charge;
}

function adjust(data: FinanceData, charge: Charge, discount: number, penalty: number, day: string) {
  if (data.invoices.some((item) => item.status === "issued" && item.lines.some(({ chargeId }) => chargeId === charge.id))) {
    throw new Error("Annulez la facture émise avant de modifier la charge. Vous pourrez ensuite préparer une facture mise à jour.");
  }
  const net = chargeNet(charge) - discount + penalty;
  if (net < charge.paidMinor || !Number.isSafeInteger(net)) throw new Error("Le nouveau montant doit couvrir les paiements déjà affectés.");
  const schedule = currentSchedule(data, charge.id);
  if (schedule) {
    let remaining = discount;
    for (const installment of [...schedule.installments].reverse()) {
      const decrease = Math.min(remaining, installment.amountMinor - installment.paidMinor);
      installment.amountMinor -= decrease;
      remaining -= decrease;
    }
    if (remaining > 0) throw new Error("Le total des échéances doit couvrir les paiements déjà affectés.");
    if (penalty) {
      const target = schedule.installments.find((item) => item.dueDate < day && item.amountMinor > item.paidMinor) ?? schedule.installments[0];
      target.amountMinor += penalty;
    }
    schedule.revision++;
  }
  charge.discountMinor += discount;
  charge.penaltyMinor += penalty;
  charge.revision++;
}

function proposedDiscount(charge: Charge, kind: Discount["kind"], value: number) {
  if (!Object.hasOwn(discountKinds, kind) || !Number.isSafeInteger(value) || value <= 0 || (kind === "rate" && value > 10000)) {
    throw new Error("Renseignez une remise positive, avec un pourcentage au maximum de 100 %.");
  }
  const gross = charge.unitMinor * charge.quantity;
  const amount = kind === "rate" ? percent(gross, value) : value;
  if (amount <= 0 || amount > gross - charge.discountMinor || amount > chargeBalance(charge)) {
    throw new Error("La remise dépasse les frais restants ou le solde à régler.");
  }
  return amount;
}

function lateDays(due: string, day: string) {
  return Math.floor((Date.parse(day + "T00:00:00Z") - Date.parse(due + "T00:00:00Z")) / 86400000);
}

function preview(data: FinanceData, chargeId: string, ruleId: string, day: string) {
  const charge = chargeFor(data, chargeId);
  const rule = data.penaltyRules.find(({ id, active }) => id === ruleId && active);
  if (!rule || rule.currency !== charge.currency || !isDay(day) || day < rule.start || day > rule.end) {
    throw new Error("Choisissez une règle active dans la devise de la charge et une date comprise dans sa période d’effet.");
  }
  const schedule = currentSchedule(data, charge.id);
  const dues = schedule?.status === "active" ? schedule.installments.map((item) => ({
    key: item.dueDate, due: item.dueDate, balance: item.amountMinor - item.paidMinor,
  })) : [{ key: charge.dueDate, due: charge.dueDate, balance: chargeBalance(charge) }];
  const previous = data.penalties.filter((row) => row.ruleId === rule.id && row.chargeId === charge.id);
  const used = new Set(previous.flatMap(({ dueKeys }) => dueKeys));
  const applicable = dues.filter((item) => item.balance > 0 && lateDays(item.due, day) > rule.grace
    && (rule.kind !== "installment" || !used.has(item.key)));
  const principal = Math.max(0, charge.unitMinor * charge.quantity - charge.discountMinor - charge.paidMinor);
  const overdue = Math.min(principal, applicable.reduce((sum, item) => sum + item.balance, 0));
  const days = Math.max(0, ...applicable.map((item) => lateDays(item.due, day) - rule.grace));
  const raw = rule.kind === "rate" ? percent(overdue, rule.value) : rule.value * (rule.kind === "daily" ? days : rule.kind === "installment" ? applicable.length : 1);
  const remainingCap = rule.cap - previous.reduce((sum, item) => sum + item.amount, 0);
  const amount = days && overdue && (!previous.length || rule.kind === "installment") ? Math.max(0, Math.min(remainingCap, raw)) : 0;
  return { charge, rule, amount, days, overdue, dueKeys: applicable.map(({ key }) => key) };
}

export const mockAdjustments = {
  requestDiscount(chargeId: string, kind: Discount["kind"], value: number, reason: string, actorId: string) {
    const data = readFinance();
    const charge = chargeFor(data, chargeId);
    const discount: Discount = { id: crypto.randomUUID(), revision: 1, chargeId, kind, value, amount: proposedDiscount(charge, kind, value),
      reason: required(reason), status: "requested", requestedBy: actorId, requestedAt: instant() };
    data.discounts.unshift(discount);
    writeFinance(data, actorId, charge.code, "Remise demandée · " + formatMoney(discount.amount, charge.currency));
    return discount;
  },

  decideDiscount(id: string, revision: number, decision: "approved" | "rejected", comment: string, actorId: string) {
    const data = readFinance();
    const discount = financeEntry(data.discounts, id, revision);
    if (discount.status !== "requested" || (decision !== "approved" && decision !== "rejected")) throw new Error("Cette demande a déjà été traitée.");
    const charge = data.charges.find((item) => item.id === discount.chargeId);
    if (!charge) throw new Error("Charge introuvable.");
    if (decision === "approved") {
      chargeFor(data, charge.id);
      const amount = proposedDiscount(charge, discount.kind, discount.value);
      adjust(data, charge, amount, 0, financeDay());
      discount.amount = amount;
    }
    discount.status = decision;
    discount.decidedAt = instant();
    discount.decidedBy = actorId;
    discount.decision = required(comment);
    discount.revision++;
    writeFinance(data, actorId, charge.code, (decision === "approved" ? "Remise approuvée" : "Remise refusée") + " · " + discount.decision);
    return discount;
  },

  saveRule(input: PenaltyInput, actorId: string, current?: PenaltyRule) {
    const data = readFinance();
    const rule = current ? financeEntry(data.penaltyRules, current.id, current.revision) : undefined;
    if (rule && data.penalties.some(({ ruleId }) => ruleId === rule.id)) throw new Error("Créez une nouvelle règle pour modifier une règle déjà utilisée.");
    const code = rule?.code ?? input.code.trim().toUpperCase();
    if (!/^[A-Z0-9][A-Z0-9-]{0,23}$/.test(code) || data.penaltyRules.some((item) => item.id !== rule?.id && item.code === code)) {
      throw new Error("Choisissez un code unique de 1 à 24 caractères avec lettres, chiffres ou tirets.");
    }
    if (!Object.hasOwn(currencies, input.currency) || !Object.hasOwn(penaltyKinds, input.kind) || !isDay(input.start) || !isDay(input.end) || input.start > input.end
      || !Number.isSafeInteger(input.value) || input.value <= 0 || (input.kind === "rate" && input.value > 10000)
      || !Number.isSafeInteger(input.cap) || input.cap <= 0 || !Number.isInteger(input.grace) || input.grace < 0 || input.grace > 365) {
      throw new Error("Vérifiez la devise, le calcul, la période, le délai de grâce et le plafond.");
    }
    const fields = { code, name: required(input.name, 120), currency: input.currency, kind: input.kind, value: input.value,
      start: input.start, end: input.end, grace: input.grace, cap: input.cap };
    const next: PenaltyRule = rule ?? { ...fields, id: crypto.randomUUID(), revision: 0, active: true };
    Object.assign(next, fields);
    next.revision++;
    if (!rule) data.penaltyRules.unshift(next);
    writeFinance(data, actorId, next.code, rule ? "Règle de pénalité modifiée" : "Règle de pénalité créée");
    return next;
  },

  setRuleActive(id: string, revision: number, active: boolean, actorId: string) {
    const data = readFinance();
    const rule = financeEntry(data.penaltyRules, id, revision);
    rule.active = active;
    rule.revision++;
    writeFinance(data, actorId, rule.code, active ? "Règle réactivée" : "Règle désactivée");
  },

  preview(chargeId: string, ruleId: string, day: string) { return preview(readFinance(), chargeId, ruleId, day); },

  apply(chargeId: string, ruleId: string, day: string, expected: number, actorId: string) {
    const data = readFinance();
    const { charge, rule, amount, dueKeys } = preview(data, chargeId, ruleId, day);
    if (day > financeDay()) throw new Error("Une pénalité future peut être simulée. Appliquez-la à une date atteinte.");
    if (!amount || amount !== expected) throw new Error("Le montant de la pénalité a changé. Actualisez l’aperçu.");
    adjust(data, charge, 0, amount, day);
    const penalty: Penalty = { id: crypto.randomUUID(), ruleId, ruleName: rule.name, chargeId, day, amount, dueKeys, actorId, at: instant() };
    data.penalties.unshift(penalty);
    writeFinance(data, actorId, charge.code, "Pénalité appliquée · " + rule.name + " · " + formatMoney(amount, charge.currency));
    return penalty;
  },
};
