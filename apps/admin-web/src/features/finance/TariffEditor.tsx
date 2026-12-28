import { useState } from "react";
import { Input, Select } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../academic-structure/StructureEditor";
import { mockAcademicStructure, programsForEnrollment } from "@university/mocks/academic-structure/mockAcademicStructure";
import { enrollmentYears, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { currencies, frequencies, parseMoney, type Currency, type Tariff } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";

export function TariffEditor({ current, source, actorId, onClose, onSave }: {
  current?: Tariff; source?: Tariff; actorId: string; onClose: () => void; onSave: () => void;
}) {
  const prior = current ?? source;
  const fixed = Boolean(source || current?.basedOn);
  const fees = mockFinance.list().feeTypes.filter(({ archived }) => !archived);
  const years = enrollmentYears();
  const programs = programsForEnrollment(mockAcademicStructure.list());
  const [programId, setProgramId] = useState(prior?.programId ?? "");
  const [level, setLevel] = useState(prior?.level?.toString() ?? "");
  const [year, setYear] = useState(prior?.year ?? years[0] ?? "");
  const program = programs.find(({ id }) => id === programId);
  const academicYear = mockAcademicYears.list().find(({ id }) => id === year);
  return <AdminFormDialog title={current ? "Modifier le brouillon" : source ? "Nouvelle version du tarif" : "Nouveau tarif"} onClose={onClose} onSave={(form) => {
    mockFinance.saveTariff({
      code: prior?.code ?? field(form, "code"), label: field(form, "label"), year, programId, level: level ? Number(level) : null,
      feeId: fixed ? prior!.feeId : field(form, "fee"), amountMinor: parseMoney(field(form, "amount")), currency: fixed ? prior!.currency : field(form, "currency") as Currency,
      frequency: fixed ? prior!.frequency : field(form, "frequency") as Tariff["frequency"], start: field(form, "start"), end: field(form, "end"),
    }, actorId, current, source);
    onSave();
  }}>
    {!prior && <Input label="Code" name="code" maxLength={24} required />}
    <Input label="Intitulé" name="label" defaultValue={prior?.label} maxLength={120} required />
    {fixed && <p>{prior!.feeLabel} · {prior!.program} · {prior!.levelLabel} · {prior!.year} · {frequencies[prior!.frequency]} · {prior!.currency}</p>}
    <div className="admin-settings-fields">
      {!fixed && <>
        <Select label="Type de frais" name="fee" defaultValue={prior?.feeId ?? ""} required>
          <option value="">Choisir un type de frais</option>
          {fees.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </Select>
        <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)} required>
          {years.map((entry) => <option key={entry}>{entry}</option>)}
        </Select>
        <Select label="Formation" value={programId} onChange={(event) => { setProgramId(event.target.value); setLevel(""); }}>
          <option value="">Toutes les formations</option>
          {programs.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </Select>
        <Select label="Niveau" disabled={!program} value={level} onChange={(event) => setLevel(event.target.value)}>
          <option value="">Tous les niveaux</option>
          {program?.levels.filter(({ archived }) => !archived).map(({ number, label }) => <option key={number} value={number}>{label}</option>)}
        </Select>
        <Select label="Fréquence" name="frequency" defaultValue={prior?.frequency ?? "annual"}>
          {Object.entries(frequencies).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </Select>
        <Select label="Devise" name="currency" defaultValue={prior?.currency ?? "MGA"}>
          {Object.entries(currencies).map(([value, label]) => <option value={value} key={value}>{value} · {label}</option>)}
        </Select>
      </>}
      <Input label="Montant unitaire" name="amount" inputMode="decimal" defaultValue={prior ? String(prior.amountMinor / 100).replace(".", ",") : ""} required />
      <Input label="Applicable à partir du" name="start" type="date" min={academicYear?.start} max={academicYear?.end}
        defaultValue={current?.start ?? (source ? "" : academicYear?.start)} required />
      <Input label="Applicable jusqu’au" name="end" type="date" min={academicYear?.start} max={academicYear?.end}
        defaultValue={prior?.end ?? academicYear?.end} required />
    </div>
  </AdminFormDialog>;
}
