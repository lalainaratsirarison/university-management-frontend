import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../../features/academic-structure/StructureEditor";
import { mockOffers, offerCurricula, offerTargets } from "@university/mocks/teaching/mockOffers";
import type { OfferTarget } from "@university/mocks/teaching/offerModels";
import { OfferTargetPicker } from "../../features/teaching/OfferTargetPicker";
import { useAdmin } from "../../layouts/AdminLayout";

export function OfferCreatePage() {
  const { profile, canReadCurricula } = useAdmin();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const curricula = offerCurricula();
  const initial = curricula.find(({ id }) => id === params.get("programme"));
  const [yearId, setYearId] = useState(initial?.yearId ?? curricula[0]?.yearId ?? "");
  const [programId, setProgramId] = useState(initial?.programId ?? "");
  const [rowId, setRowId] = useState(initial?.rows.some(({ id }) => id === params.get("ec")) ? params.get("ec")! : "");
  const [targets, setTargets] = useState<OfferTarget[]>([]);
  const [error, setError] = useState("");
  const curriculum = curricula.find((entry) => entry.programId === programId && entry.yearId === yearId);
  const row = curriculum?.rows.find(({ id }) => id === rowId);
  const available = row ? offerTargets(mockAcademicStructure.list(), programId, yearId, row.level) : [];
  const resetRow = () => { setRowId(""); setTargets([]); setError(""); };

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Enseignements", to: "/enseignements" }, { label: "Nouvel enseignement" }]} />
    <PageHeader title="Nouvel enseignement" description="Sélectionnez un EC d’un programme publié, puis les classes, vagues ou groupes concernés." />
    {curricula.length ? <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      try {
        const saved = mockOffers.create({ yearId, programId, rowId, targets, description: field(data, "description") }, profile.id);
        navigate("/enseignements/" + saved.id, { replace: true, state: { message: "Enseignement planifié." } });
      } catch (failure) { setError((failure as Error).message); }
    }}>
      <Panel title="Identification académique">
        <div className="admin-settings-fields">
          <Select label="Année universitaire" value={yearId} onChange={(event) => { setYearId(event.target.value); setProgramId(""); resetRow(); }}>
            {[...new Set(curricula.map((entry) => entry.yearId))].map((id) => <option key={id}>{id}</option>)}
          </Select>
          <Select label="Formation" value={programId} onChange={(event) => { setProgramId(event.target.value); resetRow(); }} required>
            <option value="">Choisir une formation</option>
            {curricula.filter((entry) => entry.yearId === yearId).map((entry) =>
              <option key={entry.id} value={entry.programId}>{entry.programLabel} · V{entry.version}</option>)}
          </Select>
          <Select label="Élément constitutif" value={rowId} required onChange={(event) => { setRowId(event.target.value); setTargets([]); setError(""); }}>
            <option value="">Choisir un EC</option>
            {curriculum?.rows.map((entry) => <option key={entry.id} value={entry.id}>
              {entry.subjectLabel} · {entry.levelLabel} · {entry.periodLabel}
            </option>)}
          </Select>
        </div>
      </Panel>
      {row && <Panel title="Cibles pédagogiques">
        <OfferTargetPicker key={rowId} available={available} selected={targets} onChange={setTargets} />
      </Panel>}
      <Panel title="Volume horaire prévisionnel">
        {row && <p><strong>{row.hours} h</strong> prévues dans le programme pour {row.periodLabel}.</p>}
        <Textarea label="Description" name="description" rows={3} maxLength={500} />
      </Panel>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Link className="ui-button ui-button--outline" to="/enseignements">Annuler</Link>
        <Button type="submit" disabled={!row || !targets.length}>Planifier l’enseignement</Button></div>
    </form> : <EmptyState title="Aucun programme publié pour une année ouverte" action={canReadCurricula && <Link to="/programmes">Voir les programmes</Link>} />}
  </div>;
}
