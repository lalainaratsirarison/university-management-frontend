import type { Currency, FinanceData } from "./financeModels";
import { postedPayment } from "./ledgerModels";

export const discountKinds = { fixed: "Montant fixe", rate: "Pourcentage" } as const;
export const discountStatuses = { requested: "En attente", approved: "Approuvée", rejected: "Refusée" } as const;
export const penaltyKinds = { fixed: "Montant fixe", rate: "Pourcentage du retard", daily: "Par jour de retard", installment: "Par échéance en retard" } as const;
export interface Discount {
  id: string; revision: number; chargeId: string; kind: keyof typeof discountKinds; value: number; amount: number;
  reason: string; status: keyof typeof discountStatuses; requestedBy: string; requestedAt: string;
  decidedBy?: string; decidedAt?: string; decision?: string;
}
export interface PenaltyInput {
  code: string; name: string; currency: Currency; kind: keyof typeof penaltyKinds; value: number;
  grace: number; cap: number; start: string; end: string;
}
export interface PenaltyRule extends PenaltyInput { id: string; revision: number; active: boolean }
export interface Penalty {
  id: string; ruleId: string; ruleName: string; chargeId: string; day: string; amount: number; dueKeys: string[];
  actorId: string; at: string;
}
export interface CashSession {
  id: string; currency: Currency; operatorId: string; opening: number; openedAt: string;
  closing?: { counted: number; expected: number; difference: number; reason: string; actorId: string; at: string };
}
export function openCashSession(data: FinanceData, actorId: string, currency: Currency) {
  return data.cashSessions.find((item) => item.operatorId === actorId && item.currency === currency && !item.closing);
}
export function cashTotals(data: FinanceData, session: CashSession) {
  const incoming = data.payments.filter((item) => item.cashSessionId === session.id && postedPayment(item)).reduce((sum, item) => sum + item.amount, 0);
  const outgoing = data.refunds.filter((item) => item.cashSessionId === session.id && item.status === "processed").reduce((sum, item) => sum + item.amount, 0);
  return { incoming, outgoing, expected: session.opening + incoming - outgoing };
}
