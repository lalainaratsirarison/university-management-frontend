import { mockAcademicYears, type AcademicYear } from "../academic-years/mockAcademicYears";
import { isDay } from "../scheduling/scheduleModels";
import { mockStudents } from "../students/mockStudents";
import type { Enrollment } from "../students/models";
import type { FinanceData, Tariff } from "./financeModels";

export interface ChargeSelection { tariffId: string; referenceDate: string; dueDate: string; quantity: number; studentId?: string }

function applies(tariff: Tariff, enrollment: Enrollment, referenceDate: string) {
  return tariff.year === enrollment.year && tariff.start <= referenceDate && referenceDate <= tariff.end
    && (!tariff.supersededFrom || referenceDate < tariff.supersededFrom)
    && (!tariff.programId || tariff.programId === enrollment.faculty) && (tariff.level === null || tariff.level === enrollment.level);
}

const specificity = (item: Tariff) => Number(Boolean(item.programId)) + Number(item.level !== null);

function semester(year: AcademicYear, day: string) {
  const period = year.entries.find(({ kind, start, end }) => kind === "semester" && start <= day && day <= end);
  if (!period) throw new Error("Choisissez une date de référence dans un semestre du calendrier académique.");
  return period.id;
}

function billingCycle(tariff: Tariff, year: AcademicYear, day: string) {
  switch (tariff.frequency) {
    case "monthly": return "M-" + day.slice(0, 7);
    case "quarterly": {
      const month = (value: string) => Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7));
      return "T-" + (Math.floor((month(day) - month(year.start)) / 3) + 1);
    }
    case "semester": return "S-" + semester(year, day);
    case "other": return "J-" + day;
    default: return "AN";
  }
}

export function chargePreview(data: FinanceData, input: ChargeSelection) {
  const tariff = data.tariffs.find(({ id }) => id === input.tariffId);
  if (!tariff || tariff.status !== "active" || !data.feeTypes.some(({ id, archived }) => id === tariff.feeId && !archived)) {
    throw new Error("Sélectionnez un tarif actif et un type de frais disponible.");
  }
  const year = mockAcademicYears.list().find(({ id, status }) => id === tariff.year && (status === "active" || status === "planned"));
  if (!year) throw new Error("Cette année universitaire n’accepte plus de nouvelles charges.");
  if (!isDay(input.referenceDate) || input.referenceDate < tariff.start || input.referenceDate > tariff.end
    || (tariff.supersededFrom && input.referenceDate >= tariff.supersededFrom)
    || !isDay(input.dueDate) || input.dueDate < input.referenceDate || input.dueDate > year.end) {
    throw new Error("Vérifiez la date de référence du tarif et l’échéance dans l’année universitaire.");
  }
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 100) throw new Error("Saisissez une quantité entre 1 et 100.");
  const cycle = billingCycle(tariff, year, input.referenceDate);
  const related = data.tariffs.filter((item) => item.feeId === tariff.feeId && item.status === "active");
  const rows = mockStudents.list().flatMap((student) => {
    if (student.status === "suspended" || (input.studentId && student.id !== input.studentId)) return [];
    const enrollment = student.enrollments.find((item) => item.year === tariff.year && item.status === "active");
    if (!enrollment || !applies(tariff, enrollment, input.referenceDate)) return [];
    const preferred = related.filter((item) => applies(item, enrollment, input.referenceDate)).sort((a, b) =>
      specificity(b) - specificity(a) || b.version - a.version)[0];
    const duplicate = data.charges.some((charge) => charge.studentId === student.id && charge.status !== "cancelled"
      && charge.year === tariff.year && charge.feeId === tariff.feeId && (charge.cycle === cycle || charge.cycle === "AN" || cycle === "AN"));
    const reason = duplicate ? "Charge déjà générée pour cette période" : preferred?.id !== tariff.id ? "Un autre tarif s’applique" : "";
    return [{ studentId: student.id, name: student.name, enrollment, reason }];
  }).sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return { tariff, rows, cycle, unitMinor: tariff.amountMinor, totalMinor: input.quantity * tariff.amountMinor };
}
