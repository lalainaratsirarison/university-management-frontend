import type { Currency, FinanceData } from "./financeModels";

export const paymentMethods = { cash: "Espèces", transfer: "Virement", check: "Chèque", mobile: "Mobile Money", card: "Carte", other: "Autre" } as const;
export const paymentStatuses = { pending: "À vérifier", validated: "Validé", rejected: "Rejeté", cancelled: "Annulé", partialRefund: "Partiellement remboursé", refunded: "Remboursé" } as const;
export const refundStatuses = { requested: "Demandé", approved: "Approuvé", processed: "Effectué", rejected: "Rejeté" } as const;
export const invoiceStatuses = { draft: "Brouillon", issued: "Émise", cancelled: "Annulée" } as const;

export type PaymentMethod = keyof typeof paymentMethods;
export interface AllocationInput { chargeId: string; amount: number }
export interface Allocation extends AllocationInput { chargeCode: string; label: string; refunded: number }
export interface PaymentInput {
  studentId: string; currency: Currency; amount: number; method: PaymentMethod; date: string;
  externalReference: string; notes: string; allocations: AllocationInput[];
}
export interface Payment extends Omit<PaymentInput, "allocations"> {
  id: string; revision: number; number: string; studentName: string; status: keyof typeof paymentStatuses;
  allocations: Allocation[]; creditRefunded: number;
  receivedBy: string; recordedAt: string; validatedBy?: string; validatedAt?: string;
  reason?: string; stoppedBy?: string; stoppedAt?: string;
  cashSessionId?: string;
}
export interface Receipt {
  id: string; number: string; paymentId: string; issuedAt: string; issuedBy: string;
  lines: Omit<Allocation, "refunded">[]; unallocated: number;
}
export interface Refund {
  id: string; paymentId: string; revision: number; amount: number; method: PaymentMethod; reason: string;
  status: keyof typeof refundStatuses; requestedBy: string; requestedAt: string; approvedBy?: string; approvedAt?: string;
  processedBy?: string; processedAt?: string; rejection?: string;
  cashSessionId?: string;
}
export interface InvoiceLine {
  chargeId: string; chargeCode: string; label: string; quantity: number; unit: number; discount: number; penalty: number; total: number;
}
export interface Invoice {
  id: string; revision: number; number?: string; studentId: string; studentName: string; year: string; currency: Currency;
  dueDate: string; issuedAt?: string; createdBy: string; status: keyof typeof invoiceStatuses;
  lines: InvoiceLine[]; reason?: string;
}
export const requiresReference = (method: PaymentMethod) => method !== "cash" && method !== "other";
export const postedPayment = (payment: Payment) => payment.status === "validated" || payment.status === "partialRefund" || payment.status === "refunded";
export const paymentCredit = (payment: Payment) => postedPayment(payment)
  ? payment.amount - payment.creditRefunded - payment.allocations.reduce((sum, entry) => sum + entry.amount, 0) : 0;

export function invoiceAmounts(invoice: Invoice, data: FinanceData) {
  const total = invoice.lines.reduce((sum, line) => sum + line.total, 0);
  const paid = invoice.lines.reduce((sum, line) =>
    sum + Math.min(line.total, data.charges.find(({ id }) => id === line.chargeId)?.paidMinor ?? 0), 0);
  return { total, paid, balance: invoice.status === "cancelled" ? 0 : total - paid };
}
