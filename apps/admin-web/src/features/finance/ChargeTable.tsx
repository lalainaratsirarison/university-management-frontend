import { Link } from "react-router-dom";
import { Badge, DataTable, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { chargeBalance, chargeNet, currentSchedule, dueBalance, financeDay, formatMoney, type Charge, type FinanceData } from "@university/mocks/finance/financeModels";

export function ChargeTable({ rows, data, date = financeDay() }: { rows: Charge[]; data: FinanceData; date?: string }) {
  const columns: Column<Charge>[] = [
    { id: "charge", label: "Charge", render: ({ id, code, feeLabel }) => <div className="ui-item-copy"><Link to={"/finance/charges/" + id}>{code}</Link><small>{feeLabel}</small></div> },
    { id: "student", label: "Étudiant", render: ({ studentName, studentId, year }) => <div className="ui-item-copy"><strong>{studentName}</strong><small>{studentId} · {year}</small></div> },
    { id: "amount", label: "Montant", render: (row) => formatMoney(chargeNet(row), row.currency) },
    { id: "balance", label: "Solde", render: (row) => row.status === "draft" ? "—" : formatMoney(chargeBalance(row), row.currency) },
    { id: "date", label: "Échéance", render: (row) => currentSchedule(data, row.id)?.status === "active" ? "Échelonnée" : academicDate(row.dueDate) },
    { id: "status", label: "Statut", render: (row) => {
      if (row.status === "cancelled") return <Badge>Annulée</Badge>;
      if (row.status === "draft") return <Badge>Brouillon</Badge>;
      if (dueBalance(row, currentSchedule(data, row.id), date) > 0) return <Badge variant="warning">En retard</Badge>;
      if (!chargeBalance(row)) return <Badge variant="success">Payée</Badge>;
      return <Badge>{row.paidMinor ? "Partiellement payée" : "Active"}</Badge>;
    } },
  ];
  return <DataTable caption="Charges étudiantes" rows={rows} columns={columns} rowKey={({ id }) => id} />;
}
