import { useState } from "react";
import { Alert, Button, DataTable, Dialog, Input, Select, type Column } from "@university/ui";
import { financeDay, formatMoney } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import type { ChargeSelection } from "@university/mocks/finance/financeEligibility";

export function ChargeGeneration({ initialTariff, studentId, actorId, onClose, onSave }: {
  initialTariff: string; studentId?: string; actorId: string; onClose: () => void; onSave: (count: number) => void;
}) {
  const data = mockFinance.list();
  const tariffs = data.tariffs.filter((entry) => entry.status === "active" && data.feeTypes.some(({ id, archived }) => id === entry.feeId && !archived));
  const [tariffId, setTariffId] = useState(tariffs.find(({ id }) => id === initialTariff)?.id ?? "");
  const firstDay = (id: string) => {
    const found = tariffs.find((item) => item.id === id);
    const today = financeDay();
    return found ? today < found.start ? found.start : today <= found.end ? today : found.start : "";
  };
  const [referenceDate, setReferenceDate] = useState(() => firstDay(tariffId));
  const [dueDate, setDueDate] = useState(() => firstDay(tariffId));
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<ReturnType<typeof mockFinance.preview>>();
  const [selected, setSelected] = useState<string[]>([]);
  const [activate, setActivate] = useState(false);
  const input: ChargeSelection = { tariffId, referenceDate, dueDate, quantity, studentId };
  const eligible = preview?.rows.filter(({ reason }) => !reason).map(({ studentId: id }) => id) ?? [];
  const columns: Column<NonNullable<typeof preview>["rows"][number]>[] = [
    { id: "student", label: "Étudiant", render: ({ name, studentId: id }) => <div className="ui-item-copy"><strong>{name}</strong><small>{id}</small></div> },
    { id: "program", label: "Formation", render: ({ enrollment }) => enrollment.program },
    { id: "include", label: "Génération", render: ({ studentId: id, name, reason }) => reason || <label className="ui-inline">
      <input type="checkbox" aria-label={"Inclure " + name} checked={selected.includes(id)}
        onChange={(event) => setSelected((items) => event.target.checked ? [...items, id] : items.filter((item) => item !== id))} /> Inclure
    </label> },
  ];
  return <Dialog title="Générer des charges" open onClose={onClose}>
    {!preview ? <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      try {
        const result = mockFinance.preview(input);
        setPreview(result);
        setSelected(result.rows.filter(({ reason }) => !reason).map(({ studentId: id }) => id));
        setError("");
      } catch (failure) { setError((failure as Error).message); }
    }}>
      {!tariffs.length && <Alert tone="info">Activez un tarif avant de générer des charges.</Alert>}
      <Select label="Tarif applicable" value={tariffId} onChange={(event) => {
        const value = event.target.value;
        setTariffId(value); setReferenceDate(firstDay(value)); setDueDate(firstDay(value));
      }} required>
        <option value="">Choisir un tarif</option>
        {tariffs.map((row) => <option value={row.id} key={row.id}>{row.label} · V{row.version} · {formatMoney(row.amountMinor, row.currency)}</option>)}
      </Select>
      <Input label="Date de référence" type="date" value={referenceDate} onChange={(event) => setReferenceDate(event.target.value)} required />
      <Input label="Date d’échéance" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} required />
      <Input label="Quantité" type="number" min={1} max={100} value={quantity || ""} onChange={(event) => setQuantity(Number(event.target.value))} required />
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={onClose}>Annuler</Button><Button type="submit">Prévisualiser les charges</Button></div>
    </form> : <div className="ui-stack">
      <p>{selected.length} charge(s) · {formatMoney(preview.totalMinor, preview.tariff.currency)} par étudiant</p>
      {eligible.length > 0 && <Button variant="outline" onClick={() => setSelected(selected.length === eligible.length ? [] : eligible)}>
        {selected.length === eligible.length ? "Tout désélectionner" : "Inclure tous les dossiers éligibles"}
      </Button>}
      <DataTable caption="Aperçu des charges" rows={preview.rows} columns={columns} rowKey={({ studentId: id }) => id} />
      <label className="ui-inline"><input type="checkbox" checked={activate} onChange={(event) => setActivate(event.target.checked)} />
        Activer les charges dès la génération
      </label>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" onClick={() => { setPreview(undefined); setError(""); }}>Modifier les critères</Button>
        <Button disabled={!selected.length} onClick={() => {
          try {
            const charges = mockFinance.generate(input, preview.tariff.revision, selected, actorId, activate);
            onSave(charges.length);
            onClose();
          } catch (failure) { setError((failure as Error).message); }
        }}>Générer {selected.length} charge(s)</Button>
      </div>
    </div>}
  </Dialog>;
}
