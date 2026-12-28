import { useState } from "react";
import { Input, Select } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../academic-structure/StructureEditor";
import { currencies, financeDay, parseMoney, type Currency } from "@university/mocks/finance/financeModels";
import { penaltyKinds, type PenaltyRule } from "@university/mocks/finance/financeOperations";
import { mockAdjustments } from "@university/mocks/finance/mockAdjustments";

export function PenaltyRuleEditor({ rule, actorId, onClose, onSave }: { rule?: PenaltyRule; actorId: string; onClose: () => void; onSave: () => void }) {
  const [kind, setKind] = useState<PenaltyRule["kind"]>(rule?.kind ?? "fixed");
  return <AdminFormDialog title={rule ? "Modifier la règle" : "Nouvelle règle de pénalité"} onClose={onClose} onSave={(form) => {
    mockAdjustments.saveRule({ code: rule?.code ?? field(form, "code"), name: field(form, "name"), kind, value: parseMoney(field(form, "value")),
      currency: field(form, "currency") as Currency, grace: Number(field(form, "grace")), cap: parseMoney(field(form, "cap")),
      start: field(form, "start"), end: field(form, "end") }, actorId, rule);
    onSave();
  }}>
    {!rule && <Input label="Code" name="code" required maxLength={24} />}
    <Input label="Nom de la règle" name="name" defaultValue={rule?.name} required maxLength={120} />
    <div className="admin-settings-fields">
      <Select label="Devise" name="currency" defaultValue={rule?.currency ?? "MGA"}>
        {Object.entries(currencies).map(([value, label]) => <option key={value} value={value}>{value} · {label}</option>)}
      </Select>
      <Select label="Mode de calcul" value={kind} onChange={(event) => setKind(event.target.value as PenaltyRule["kind"])}>
        {Object.entries(penaltyKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Input label={kind === "rate" ? "Pourcentage" : "Montant"} name="value" defaultValue={rule ? rule.value / 100 : undefined} inputMode="decimal" required />
      <Input label="Plafond par charge" name="cap" defaultValue={rule ? rule.cap / 100 : undefined} inputMode="decimal" required />
      <Input label="Jours de grâce" name="grace" type="number" min={0} max={365} defaultValue={rule?.grace ?? 0} required />
      <Input label="Début d’application" name="start" type="date" defaultValue={rule?.start ?? financeDay()} required />
      <Input label="Fin d’application" name="end" type="date" defaultValue={rule?.end} required />
    </div>
  </AdminFormDialog>;
}
