import { initialAcademicYear } from "../academic-years/mockAcademicYears";
import type { FinanceData } from "./financeModels";

export function initialFinance(): FinanceData {
  return {
    feeTypes: [
      { id: "FRAIS-INS", code: "INSCRIPTION", label: "Droits d’inscription", category: "enrollment", description: "Droits dus à l’inscription annuelle.", archived: false, revision: 1 },
      { id: "FRAIS-SCO", code: "SCOLARITE", label: "Frais de scolarité", category: "tuition", description: "Frais d’enseignement pour l’année universitaire.", archived: false, revision: 1 },
      { id: "FRAIS-EXA", code: "EXAMEN", label: "Frais d’examen", category: "exams", description: "", archived: false, revision: 1 },
    ],
    tariffs: [
      { id: "TAR-SCO-V1", code: "SCO-INFO-L1", label: "Scolarité annuelle · Licence informatique L1", feeId: "FRAIS-SCO", feeLabel: "Frais de scolarité",
        year: initialAcademicYear, programId: "sciences", program: "Licence informatique", level: 1, levelLabel: "Licence 1",
        amountMinor: 120000000, currency: "MGA", frequency: "annual", start: "2026-09-07", end: "2027-07-23", version: 1, revision: 1, status: "active" },
    ],
    charges: [],
    schedules: [],
    payments: [], receipts: [], invoices: [], refunds: [],
    discounts: [], penaltyRules: [], penalties: [], cashSessions: [],
    nextChargeNumber: 1,
  };
}
