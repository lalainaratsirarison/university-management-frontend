import { useState } from "react";
import { Button, Input, Select } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../academic-structure/StructureEditor";
import { mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { addDays } from "@university/mocks/scheduling/scheduleModels";
import { chargeNet, formatMoney, parseMoney, type Charge, type PaymentSchedule } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";

export function ScheduleEditor({ charge, schedule, actorId, onClose, onSave }: {
  charge: Charge; schedule?: PaymentSchedule; actorId: string; onClose: () => void; onSave: (schedule: PaymentSchedule) => void;
}) {
  const total = chargeNet(charge);
  const end = mockAcademicYears.list().find(({ id }) => id === charge.year)?.end;
  const equal = (count: number) => {
    const base = Math.floor(total / count);
    return Array.from({ length: count }, (_, index) => {
      const date = addDays(charge.dueDate, 30 * index);
      return { date: !end || date <= end ? date : "", amount: String((base + Number(index < total % count)) / 100).replace(".", ",") };
    });
  };
  const [rows, setRows] = useState(() => schedule?.installments.map(({ dueDate, amountMinor }) =>
    ({ date: dueDate, amount: String(amountMinor / 100).replace(".", ",") })) ?? equal(3));
  return <AdminFormDialog title={schedule ? "Modifier l’échéancier" : "Préparer un échéancier"} onClose={onClose} onSave={(form) =>
    onSave(mockFinance.saveSchedule(charge.id, rows.map((_, index) => ({
      dueDate: field(form, "date-" + index), amountMinor: parseMoney(field(form, "amount-" + index)),
    })), actorId, schedule))}>
    <p>{charge.code} · {charge.studentName} · {formatMoney(total, charge.currency)} à répartir</p>
    <div className="admin-settings-fields">
      <Select label="Nombre d’échéances" value={rows.length} onChange={(event) => setRows(equal(Number(event.target.value)))}>
        {Array.from({ length: 11 }, (_, index) => index + 2).map((count) => <option value={count} key={count}>{count}</option>)}
      </Select>
      <Button variant="outline" onClick={() => setRows((existing) => equal(existing.length).map((item, index) => ({ ...item, date: existing[index].date })))}>
        Répartir le montant à parts égales
      </Button>
    </div>
    {rows.map(({ date, amount }, index) => <div className="admin-settings-fields" key={index}>
      <Input label={"Date " + (index + 1)} name={"date-" + index} type="date" min={charge.referenceDate} max={end}
        value={date} onChange={(event) => setRows((items) => items.map((row, pos) => pos === index ? { ...row, date: event.target.value } : row))} required />
      <Input label={"Montant " + (index + 1)} name={"amount-" + index} inputMode="decimal" value={amount}
        onChange={(event) => setRows((items) => items.map((row, pos) => pos === index ? { ...row, amount: event.target.value } : row))} required />
    </div>)}
  </AdminFormDialog>;
}
