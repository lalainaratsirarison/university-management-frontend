import { Button, EmptyState, Input } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { chargeBalance, formatMoney, parseMoney, type Charge } from "@university/mocks/finance/financeModels";
import type { AllocationInput } from "@university/mocks/finance/ledgerModels";

export type AllocationDraft = Record<string, string>;
export function readAllocations(draft: AllocationDraft): AllocationInput[] {
  return Object.entries(draft).flatMap(([chargeId, value]) => {
    if (!value.trim()) return [];
    const amount = parseMoney(value);
    return amount ? [{ chargeId, amount }] : [];
  });
}

export function AllocationFields({ charges, draft, onChange, maximum }: {
  charges: Charge[]; draft: AllocationDraft; onChange: (draft: AllocationDraft) => void; maximum: number;
}) {
  const ordered = [...charges].sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.code.localeCompare(b.code));
  if (!ordered.length) return <EmptyState title="Aucune charge ouverte dans cette devise" />;
  return <div className="ui-stack">
    <Button variant="outline" disabled={maximum <= 0} onClick={() => {
      let remaining = maximum;
      const suggested: AllocationDraft = {};
      for (const charge of ordered) {
        const amount = Math.min(remaining, chargeBalance(charge));
        if (amount > 0) suggested[charge.id] = String(amount / 100).replace(".", ",");
        remaining -= amount;
      }
      onChange(suggested);
    }}>Affecter aux charges les plus anciennes</Button>
    {ordered.map((charge) => <Input key={charge.id} label={charge.code + " · " + charge.feeLabel} value={draft[charge.id] ?? ""}
      inputMode="decimal" helperText={charge.year + " · " + academicDate(charge.dueDate) + " · Solde " + formatMoney(chargeBalance(charge), charge.currency)}
      onChange={(event) => onChange({ ...draft, [charge.id]: event.target.value })} />)}
  </div>;
}
