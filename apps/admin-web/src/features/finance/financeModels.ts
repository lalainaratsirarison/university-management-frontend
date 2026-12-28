import type { Invoice, Payment, Receipt, Refund } from "./ledgerModels";
import type { CashSession, Discount, Penalty, PenaltyRule } from "./financeOperations";

export const currencies = { MGA: "Ariary malgache", EUR: "Euro", USD: "Dollar américain" } as const;
export const frequencies = { once: "Unique", monthly: "Mensuelle", quarterly: "Trimestrielle", semester: "Semestrielle", annual: "Annuelle", installment: "Par échéancier", other: "Par date de référence" } as const;
export const feeCategories = { enrollment: "Inscriptions", tuition: "Scolarité", exams: "Examens", documents: "Documents", other: "Autres frais" } as const;
export const financeStatuses = { draft: "Brouillon", active: "Actif", archived: "Archivé", cancelled: "Annulé" } as const;
export type Currency = keyof typeof currencies;

export interface FeeTypeInput {
  code: string; label: string; category: keyof typeof feeCategories; description: string;
}
export interface FeeType extends FeeTypeInput { id: string; archived: boolean; revision: number }
export interface TariffInput {
  code: string; label: string; feeId: string; year: string; programId: string; level: number | null;
  amountMinor: number; currency: Currency; frequency: keyof typeof frequencies; start: string; end: string;
}
export interface Tariff extends TariffInput {
  id: string; version: number; revision: number; status: "draft" | "active" | "archived"; basedOn?: string;
  feeLabel: string; program: string; levelLabel: string; supersededFrom?: string;
}
export interface Charge {
  id: string; code: string; revision: number; tariffId: string; tariffCode: string; tariffVersion: number;
  feeId: string; feeLabel: string; label: string; studentId: string; studentName: string; year: string;
  program: string; level: number; referenceDate: string; cycle: string; dueDate: string;
  quantity: number; unitMinor: number; discountMinor: number; penaltyMinor: number; paidMinor: number;
  currency: Currency; status: "draft" | "active" | "cancelled"; reason?: string;
}
export interface InstallmentInput { dueDate: string; amountMinor: number }
export interface Installment extends InstallmentInput { id: string; paidMinor: number }
export interface PaymentSchedule {
  id: string; revision: number; chargeId: string; version: number; status: "draft" | "active" | "cancelled";
  installments: Installment[]; reason?: string;
}
export interface FinanceData {
  feeTypes: FeeType[]; tariffs: Tariff[]; charges: Charge[]; schedules: PaymentSchedule[]; nextChargeNumber: number;
  payments: Payment[]; receipts: Receipt[]; invoices: Invoice[]; refunds: Refund[];
  discounts: Discount[]; penaltyRules: PenaltyRule[]; penalties: Penalty[]; cashSessions: CashSession[];
}

export const formatMoney = (minor: number, currency: Currency) => new Intl.NumberFormat("fr-FR", {
  currency, style: "currency", currencyDisplay: "code", minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2,
}).format(minor / 100);

export function parseMoney(value: string) {
  const text = value.trim().replace(/[ \u00a0\u202f]/g, "").replace(",", ".");
  if (!/^\d{1,10}(?:\.\d{1,2})?$/.test(text)) throw new Error("Saisissez un montant positif ou nul, avec deux décimales au maximum.");
  const [whole, decimals = ""] = text.split(".");
  return Number(whole) * 100 + Number(decimals.padEnd(2, "0"));
}

export function chargeNet(charge: Charge) {
  return charge.unitMinor * charge.quantity - charge.discountMinor + charge.penaltyMinor;
}

export function chargeBalance(charge: Charge) {
  return charge.status === "cancelled" ? 0 : chargeNet(charge) - charge.paidMinor;
}

export function currentSchedule(data: FinanceData, chargeId: string) {
  return data.schedules.find((item) => item.chargeId === chargeId && item.status !== "cancelled");
}

export function dueBalance(charge: Charge, schedule: PaymentSchedule | undefined, day: string) {
  if (charge.status !== "active") return 0;
  if (schedule?.status === "active") return schedule.installments
    .filter(({ dueDate }) => dueDate < day).reduce((sum, installment) => sum + Math.max(0, installment.amountMinor - installment.paidMinor), 0);
  return charge.dueDate < day ? chargeBalance(charge) : 0;
}

export function financeDay(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Indian/Antananarivo", year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(date);
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value;
  return [part("year"), part("month"), part("day")].join("-");
}
