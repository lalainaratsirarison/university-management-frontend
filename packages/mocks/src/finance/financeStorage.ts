import { mockAudit } from "../audit/mockAudit";
import { initialFinance } from "./financeFixtures";
import type { FinanceData } from "./financeModels";

const key = "inedit.admin.demo.finance.v1";

export function readFinance(): FinanceData {
  const saved = localStorage.getItem(key);
  if (!saved) return initialFinance();
  const data = JSON.parse(saved) as FinanceData;
  return { ...data, payments: data.payments ?? [], receipts: data.receipts ?? [], invoices: data.invoices ?? [], refunds: data.refunds ?? [],
    discounts: data.discounts ?? [], penaltyRules: data.penaltyRules ?? [], penalties: data.penalties ?? [], cashSessions: data.cashSessions ?? [] };
}

export function writeFinance(data: FinanceData, actorId: string, target: string, detail: string) {
  localStorage.setItem(key, JSON.stringify(data));
  mockAudit.record({ action: "FINANCE_UPDATED", actorId, outcome: "recorded", target, detail });
}

export function resetFinance() { localStorage.removeItem(key); }

export function financeEntry<T extends { id: string; revision: number }>(items: T[], id: string, revision: number) {
  const item = items.find((entry) => entry.id === id);
  if (!item || item.revision !== revision) throw new Error("Cette entrée a changé. Rechargez la page.");
  return item;
}
