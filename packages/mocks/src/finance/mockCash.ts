import { currencies, formatMoney, type Currency } from "./financeModels";
import { cashTotals, openCashSession, type CashSession } from "./financeOperations";
import { readFinance, writeFinance } from "./financeStorage";

export const mockCash = {
  open(currency: Currency, opening: number, actorId: string) {
    const data = readFinance();
    if (!Object.hasOwn(currencies, currency) || !Number.isSafeInteger(opening) || opening < 0) throw new Error("Vérifiez la devise et le fonds d’ouverture.");
    if (openCashSession(data, actorId, currency)) throw new Error("Une caisse est déjà ouverte pour cet opérateur et cette devise.");
    const session: CashSession = { id: crypto.randomUUID(), currency, opening, operatorId: actorId, openedAt: new Date().toISOString() };
    data.cashSessions.unshift(session);
    writeFinance(data, actorId, "Caisse " + currency, "Caisse ouverte · " + formatMoney(opening, currency));
    return session;
  },

  close(id: string, counted: number, justification: string, actorId: string, supervise: boolean) {
    const data = readFinance();
    const session = data.cashSessions.find((item) => item.id === id);
    if (!session || session.closing || (session.operatorId !== actorId && !supervise)) throw new Error("Cette session ne peut pas être clôturée.");
    if (!Number.isSafeInteger(counted) || counted < 0) throw new Error("Vérifiez le montant compté.");
    if (data.payments.some(({ cashSessionId, status }) => cashSessionId === id && status === "pending")) {
      throw new Error("Validez ou rejetez les paiements encore à vérifier avant la clôture.");
    }
    const { expected } = cashTotals(data, session);
    const difference = counted - expected;
    const reason = justification.trim();
    if ((difference && !reason) || reason.length > 250) throw new Error("Justifiez l’écart de caisse en 250 caractères maximum.");
    session.closing = { counted, expected, difference, reason, actorId, at: new Date().toISOString() };
    writeFinance(data, actorId, "Caisse " + session.currency, "Caisse clôturée · Écart " + formatMoney(difference, session.currency) + (reason ? " · " + reason : ""));
    return session;
  },
};
