import { useState } from "react";
import { Alert, Button, Dialog, Input, Select } from "@university/ui";
import { chargeBalance, financeDay, formatMoney, type FinanceData } from "@university/mocks/finance/financeModels";
import { mockAdjustments } from "@university/mocks/finance/mockAdjustments";

export function PenaltyPreview({ data, initialCharge, actorId, canApply, onClose, onSave }: {
  data: FinanceData; initialCharge: string; actorId: string; canApply: boolean; onClose: () => void; onSave: () => void;
}) {
  const [chargeId, setCharge] = useState(initialCharge);
  const [ruleId, setRule] = useState("");
  const [day, setDay] = useState(financeDay);
  const [result, setResult] = useState<ReturnType<typeof mockAdjustments.preview>>();
  const [error, setError] = useState("");
  const charges = data.charges.filter((item) => item.status === "active" && chargeBalance(item) > 0);
  const charge = charges.find(({ id }) => id === chargeId);
  const rules = data.penaltyRules.filter((item) => item.active && item.currency === charge?.currency);
  function reset() { setResult(undefined); setError(""); }
  return <Dialog open title="Simuler une pénalité" onClose={onClose}>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      try { setResult(mockAdjustments.preview(chargeId, ruleId, day)); setError(""); }
      catch (failure) { setError((failure as Error).message); }
    }}>
      <Select label="Charge en retard" value={chargeId} onChange={(event) => { setCharge(event.target.value); setRule(""); reset(); }} required>
        <option value="">Choisir une charge</option>
        {charges.map((item) => <option key={item.id} value={item.id}>{item.code} · {item.studentName} · {item.currency}</option>)}
      </Select>
      <Select label="Règle applicable" value={ruleId} onChange={(event) => { setRule(event.target.value); reset(); }} required>
        <option value="">Choisir une règle active</option>{rules.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </Select>
      <Input label="Date de référence" type="date" value={day} onChange={(event) => { setDay(event.target.value); reset(); }} required />
      {result && <Alert tone={result.amount > 0 ? "success" : "info"}>{result.amount > 0
        ? "Pénalité calculée · " + formatMoney(result.amount, result.charge.currency) + " · " + result.days + " jour(s) au-delà du délai de grâce"
        : "Aucune pénalité applicable à cette date pour cette règle."}</Alert>}
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" onClick={onClose}>Fermer</Button>
        <Button variant={result ? "outline" : "primary"} type="submit">Calculer</Button>
        {canApply && result && result.amount > 0 && <Button disabled={day > financeDay()} onClick={() => {
          try { mockAdjustments.apply(chargeId, ruleId, day, result.amount, actorId); onSave(); onClose(); }
          catch (failure) { setError((failure as Error).message); }
        }}>Appliquer la pénalité</Button>}
      </div>
    </form>
  </Dialog>;
}
