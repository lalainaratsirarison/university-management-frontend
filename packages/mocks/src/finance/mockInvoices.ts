import { mockNumbering } from "../numbering/mockNumbering";
import { isDay } from "../scheduling/scheduleModels";
import { chargeNet, financeDay, type Charge, type FinanceData } from "./financeModels";
import { financeEntry, readFinance, writeFinance } from "./financeStorage";
import type { Invoice } from "./ledgerModels";

export function billableCharges(data: FinanceData) {
  const billed = new Set(data.invoices.filter(({ status }) => status !== "cancelled").flatMap(({ lines }) => lines.map(({ chargeId }) => chargeId)));
  return data.charges.filter(({ id, status }) => status === "active" && !billed.has(id));
}

const details = (charge: Charge) => ({
  chargeId: charge.id, chargeCode: charge.code, label: charge.feeLabel, quantity: charge.quantity, unit: charge.unitMinor,
  discount: charge.discountMinor, penalty: charge.penaltyMinor, total: chargeNet(charge),
});

export const mockInvoices = {
  create(chargeIds: readonly string[], dueDate: string, actorId: string) {
    const data = readFinance();
    const selected = new Set(chargeIds);
    const charges = billableCharges(data).filter(({ id }) => selected.has(id));
    const first = charges[0];
    if (!first || selected.size !== charges.length || charges.some((item) =>
      item.studentId !== first.studentId || item.year !== first.year || item.currency !== first.currency)) {
      throw new Error("Choisissez des charges disponibles, pour un même étudiant, une même année et une même devise.");
    }
    if (!isDay(dueDate)) throw new Error("Renseignez la date limite de la facture.");
    const invoice: Invoice = { id: crypto.randomUUID(), revision: 1, studentId: first.studentId, studentName: first.studentName, year: first.year,
      currency: first.currency, dueDate, status: "draft", lines: charges.map(details), createdBy: actorId };
    data.invoices.unshift(invoice);
    writeFinance(data, actorId, invoice.studentName, "Facture préparée");
    return invoice;
  },

  issue(id: string, revision: number, actorId: string) {
    const data = readFinance();
    const invoice = financeEntry(data.invoices, id, revision);
    if (invoice.status !== "draft") throw new Error("Seule une facture en brouillon peut être émise.");
    invoice.lines = invoice.lines.map(({ chargeId }) => {
      const charge = data.charges.find((item) => item.id === chargeId && item.status === "active");
      if (!charge) throw new Error("Une charge n’est plus active. Annulez ce brouillon et préparez une nouvelle facture.");
      return details(charge);
    });
    invoice.number = mockNumbering.allocate("INVOICE");
    invoice.status = "issued";
    invoice.issuedAt = financeDay();
    invoice.revision++;
    writeFinance(data, actorId, invoice.number, "Facture émise");
    return invoice;
  },

  cancel(id: string, revision: number, reason: string, actorId: string) {
    const data = readFinance();
    const invoice = financeEntry(data.invoices, id, revision);
    if (invoice.status === "cancelled" || !reason.trim() || reason.trim().length > 250) throw new Error("Renseignez un motif d’annulation de 250 caractères maximum.");
    invoice.status = "cancelled";
    invoice.reason = reason.trim();
    invoice.revision++;
    writeFinance(data, actorId, invoice.number ?? invoice.studentName, "Facture annulée · " + invoice.reason);
    return invoice;
  },
};
