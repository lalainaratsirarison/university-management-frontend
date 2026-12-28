import { mockNumbering } from "../numbering/mockNumbering";
import { isDay } from "../scheduling/scheduleModels";
import { mockStudents } from "../students/mockStudents";
import { chargeBalance, chargeNet, currencies, currentSchedule, financeDay, type FinanceData } from "./financeModels";
import { financeEntry, readFinance, writeFinance } from "./financeStorage";
import { cashTotals, openCashSession } from "./financeOperations";
import { paymentCredit, paymentMethods, postedPayment, requiresReference, type Allocation, type AllocationInput, type Payment,
  type PaymentInput, type PaymentMethod, type Receipt, type Refund } from "./ledgerModels";

const now = () => new Date().toISOString();

function reason(value: string) {
  const text = value.trim();
  if (!text || text.length > 250) throw new Error("Renseignez un motif de 250 caractères maximum.");
  return text;
}

function allocationsFor(data: FinanceData, owner: Pick<PaymentInput, "studentId" | "currency">, inputs: AllocationInput[], maximum: number) {
  if (new Set(inputs.map(({ chargeId }) => chargeId)).size !== inputs.length) throw new Error("Chaque charge ne peut être affectée qu’une fois par opération.");
  const lines: Allocation[] = inputs.map(({ chargeId, amount }) => {
    const charge = data.charges.find(({ id }) => id === chargeId);
    if (!charge || charge.status !== "active" || charge.studentId !== owner.studentId || charge.currency !== owner.currency) {
      throw new Error("Affectez le paiement à des charges actives de cet étudiant, dans la même devise.");
    }
    if (!Number.isSafeInteger(amount) || amount <= 0 || amount > chargeBalance(charge)) {
      throw new Error("L’affectation dépasse le solde ou est invalide pour " + charge.code + ".");
    }
    return { chargeId, amount, chargeCode: charge.code, label: charge.feeLabel, refunded: 0 };
  });
  if (lines.reduce((sum, row) => sum + row.amount, 0) > maximum) throw new Error("Le total affecté dépasse le montant disponible.");
  return lines;
}

function reconcile(data: FinanceData, allocations: Allocation[]) {
  for (const chargeId of new Set(allocations.map((line) => line.chargeId))) {
    const charge = data.charges.find(({ id }) => id === chargeId)!;
    const paid = data.payments.filter(postedPayment).flatMap(({ allocations: lines }) => lines)
      .filter((line) => line.chargeId === chargeId).reduce((sum, line) => sum + line.amount - line.refunded, 0);
    if (paid < 0 || paid > chargeNet(charge)) throw new Error("Le solde de " + charge.code + " a changé.");
    charge.paidMinor = paid;
    charge.revision++;
    const schedule = currentSchedule(data, chargeId);
    if (schedule?.status === "active") {
      let available = paid;
      for (const installment of schedule.installments) {
        installment.paidMinor = Math.min(available, installment.amountMinor);
        available -= installment.paidMinor;
      }
      schedule.revision++;
    }
  }
}

function refundBalance(data: FinanceData, payment: Payment) {
  return payment.amount - data.refunds.filter((entry) => entry.paymentId === payment.id && entry.status !== "rejected")
    .reduce((sum, entry) => sum + entry.amount, 0);
}

function savePayment(data: FinanceData, payment: Payment, actorId: string, detail: string) {
  payment.revision++;
  writeFinance(data, actorId, payment.number, detail);
  return payment;
}

export const mockPayments = {
  record(input: PaymentInput, actorId: string) {
    const data = readFinance();
    const student = mockStudents.list().find(({ id }) => id === input.studentId);
    if (!student || !Object.hasOwn(currencies, input.currency) || !Object.hasOwn(paymentMethods, input.method)
      || !isDay(input.date) || input.date > financeDay() || !Number.isSafeInteger(input.amount) || input.amount <= 0) {
      throw new Error("Vérifiez l’étudiant, la devise, la date et le montant du paiement.");
    }
    const externalReference = input.externalReference.trim();
    const notes = input.notes.trim();
    if ((requiresReference(input.method) && !externalReference) || externalReference.length > 120 || notes.length > 500) {
      throw new Error("Vérifiez la référence externe requise et la longueur des observations.");
    }
    if (externalReference && data.payments.some((item) => item.method === input.method
      && item.externalReference.toUpperCase() === externalReference.toUpperCase()
      && item.status !== "rejected" && item.status !== "cancelled")) {
      throw new Error("Cette référence externe a déjà été utilisée pour ce mode de paiement.");
    }
    const allocations = allocationsFor(data, input, input.allocations, input.amount);
    const payment: Payment = {
      ...input, externalReference, notes, allocations, id: crypto.randomUUID(), revision: 0, number: mockNumbering.allocate("PAYMENT"),
      studentName: student.name, status: "pending", creditRefunded: 0, recordedAt: now(), receivedBy: actorId,
      cashSessionId: input.method === "cash" ? openCashSession(data, actorId, input.currency)?.id : undefined,
    };
    data.payments.unshift(payment);
    return savePayment(data, payment, actorId, "Paiement simulé enregistré · À vérifier");
  },

  validate(id: string, revision: number, actorId: string) {
    const data = readFinance();
    const payment = financeEntry(data.payments, id, revision);
    if (payment.status !== "pending") throw new Error("Seul un paiement à vérifier peut être validé.");
    payment.allocations = allocationsFor(data, payment, payment.allocations, payment.amount);
    payment.status = "validated";
    payment.validatedBy = actorId;
    payment.validatedAt = now();
    reconcile(data, payment.allocations);
    return savePayment(data, payment, actorId, "Paiement validé · Affectations mises à jour");
  },

  stop(id: string, revision: number, action: "rejected" | "cancelled", description: string, actorId: string) {
    const data = readFinance();
    const payment = financeEntry(data.payments, id, revision);
    const allowed = action === "rejected" ? payment.status === "pending" : payment.status === "validated"
      && !data.refunds.some((item) => item.paymentId === id && item.status !== "rejected");
    if (!allowed) throw new Error("Ce paiement ne peut plus être rejeté ou annulé dans cet état.");
    const cash = data.cashSessions.find((entry) => entry.id === payment.cashSessionId);
    if (action === "cancelled" && cash && (cash.closing || cashTotals(data, cash).expected < payment.amount)) {
      throw new Error("La caisse d’origine est clôturée ou insuffisante. Demandez un remboursement pour tracer la sortie.");
    }
    payment.reason = reason(description);
    payment.stoppedAt = now();
    payment.stoppedBy = actorId;
    payment.status = action;
    if (action === "cancelled") reconcile(data, payment.allocations);
    return savePayment(data, payment, actorId, (action === "cancelled" ? "Paiement annulé · " : "Paiement rejeté · ") + payment.reason);
  },

  allocateCredit(id: string, revision: number, lines: AllocationInput[], actorId: string) {
    const data = readFinance();
    const payment = financeEntry(data.payments, id, revision);
    if (!postedPayment(payment) || !lines.length || paymentCredit(payment) <= 0) throw new Error("Aucun crédit disponible à affecter.");
    if (data.refunds.some(({ paymentId, status }) => paymentId === id && (status === "approved" || status === "requested"))) {
      throw new Error("Traitez le remboursement en cours avant d’affecter le crédit.");
    }
    const allocations = allocationsFor(data, payment, lines, paymentCredit(payment));
    payment.allocations.push(...allocations);
    reconcile(data, allocations);
    return savePayment(data, payment, actorId, "Crédit affecté aux charges");
  },

  issueReceipt(id: string, revision: number, actorId: string) {
    const data = readFinance();
    const payment = financeEntry(data.payments, id, revision);
    if (!postedPayment(payment) || data.receipts.some(({ paymentId }) => paymentId === id)) {
      throw new Error("Le reçu exige un paiement validé et peut être émis une seule fois.");
    }
    const receipt: Receipt = {
      id: crypto.randomUUID(), number: mockNumbering.allocate("RECEIPT"), paymentId: id, issuedAt: now(), issuedBy: actorId,
      lines: payment.allocations.map(({ refunded: _, ...row }) => row),
      unallocated: payment.amount - payment.allocations.reduce((sum, line) => sum + line.amount, 0),
    };
    data.receipts.unshift(receipt);
    savePayment(data, payment, actorId, "Reçu émis · " + receipt.number);
    return receipt;
  },

  requestRefund(id: string, revision: number, amount: number, method: PaymentMethod, description: string, actorId: string) {
    const data = readFinance();
    const payment = financeEntry(data.payments, id, revision);
    if (!postedPayment(payment) || !Number.isSafeInteger(amount) || amount <= 0 || amount > refundBalance(data, payment)
      || !Object.hasOwn(paymentMethods, method)) throw new Error("Vérifiez le mode et le montant restant remboursable.");
    const refund: Refund = { id: crypto.randomUUID(), paymentId: id, amount, method, reason: reason(description), revision: 1,
      status: "requested", requestedBy: actorId, requestedAt: now() };
    data.refunds.unshift(refund);
    savePayment(data, payment, actorId, "Remboursement demandé");
    return refund;
  },

  changeRefund(id: string, revision: number, action: "approved" | "processed" | "rejected", actorId: string, description = "") {
    const data = readFinance();
    const refund = financeEntry(data.refunds, id, revision);
    const payment = data.payments.find(({ id: paymentId }) => paymentId === refund.paymentId);
    if (!payment || !postedPayment(payment)) throw new Error("Paiement indisponible.");
    if (action === "approved" && refund.status === "requested") {
      refund.approvedBy = actorId;
      refund.approvedAt = now();
    } else if (action === "rejected" && (refund.status === "requested" || refund.status === "approved")) {
      refund.rejection = reason(description);
    } else if (action === "processed" && refund.status === "approved") {
      const cash = refund.method === "cash" ? openCashSession(data, actorId, payment.currency) : undefined;
      if (cash && cashTotals(data, cash).expected < refund.amount) throw new Error("La caisse ouverte ne couvre pas ce remboursement.");
      refund.cashSessionId = cash?.id;
      const credit = Math.min(paymentCredit(payment), refund.amount);
      payment.creditRefunded += credit;
      let remaining = refund.amount - credit;
      for (const allocation of [...payment.allocations].reverse()) {
        const take = Math.min(allocation.amount - allocation.refunded, remaining);
        allocation.refunded += take;
        remaining -= take;
      }
      if (remaining) throw new Error("Le montant restant remboursable a changé.");
      refund.processedAt = now();
      refund.processedBy = actorId;
      const total = data.refunds.filter((entry) => entry.paymentId === payment.id && entry.status === "processed")
        .reduce((sum, entry) => sum + entry.amount, refund.amount);
      payment.status = total === payment.amount ? "refunded" : "partialRefund";
      reconcile(data, payment.allocations);
    } else throw new Error("Cette action n’est pas disponible pour ce remboursement.");
    refund.revision++;
    refund.status = action;
    savePayment(data, payment, actorId, "Remboursement " + (action === "approved" ? "approuvé" : action === "processed" ? "effectué" : "rejeté"));
    return refund;
  },
};
