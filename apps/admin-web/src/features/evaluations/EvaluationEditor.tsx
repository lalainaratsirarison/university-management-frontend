import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { activityTypes, scopeKey } from "@university/mocks/teaching/offerModels";
import { useAdmin } from "../../layouts/AdminLayout";
import type { Evaluation, EvaluationInput } from "@university/mocks/evaluations/evaluationModels";
import { evaluationOffers, evaluationTypes, mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";

export function EvaluationEditor({ item, preselected = "" }: { item?: Evaluation; preselected?: string }) {
  const { profile, canReadOffers, canReadReferences } = useAdmin();
  const navigate = useNavigate();
  const [offerId, setOfferId] = useState(item?.offerId ?? preselected);
  const [error, setError] = useState("");
  const offers = evaluationOffers();
  const offer = offers.find(({ id }) => id === offerId);
  const types = evaluationTypes();
  const back = item ? "/evaluations/" + item.id : "/evaluations";
  const title = item ? "Modifier l’évaluation" : "Nouvelle évaluation";
  if (item && item.status !== "draft") return <EmptyState title="Cette évaluation est en consultation"
    action={<Link to={back}>Voir l’évaluation</Link>} />;

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Évaluations", to: "/evaluations" }, { label: title }]} />
    <PageHeader title={title} description="Définissez le public, la date et le barème avant l’ouverture de la saisie." />
    {offers.length ? <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const input: EvaluationInput = { offerId, title: field(data, "title"), description: field(data, "description"),
        type: field(data, "type"), activityId: field(data, "activity"), targetKey: field(data, "target"), date: field(data, "date"),
        maxScore: Number(field(data, "max")), passingScore: Number(field(data, "passing")), coefficient: Number(field(data, "coefficient")) };
      try {
        const saved = item ? mockEvaluations.update(item.id, item.revision, input, profile.id) : mockEvaluations.create(input, profile.id);
        navigate("/evaluations/" + saved.id, { replace: true, state: { message: "Évaluation enregistrée." } });
      } catch (failure) { setError((failure as Error).message); }
    }}>
      <Panel title="Identification et public">
        <Input label="Intitulé" name="title" defaultValue={item?.title} required maxLength={120} />
        <div className="admin-settings-fields">
          <Select label="Enseignement" value={offerId} onChange={(event) => setOfferId(event.target.value)} required>
            <option value="">Choisir un enseignement</option>
            {offers.map((entry) => <option key={entry.id} value={entry.id}>{entry.subjectLabel} · {entry.levelLabel} · {entry.yearId}</option>)}
          </Select>
          <Select key={"activity-" + offerId} label="Activité" name="activity" defaultValue={offerId === item?.offerId ? item.activityId : ""}>
            <option value="">Tout l’enseignement</option>
            {offer?.activities.map(({ id, type, label }) => <option key={id} value={id}>{activityTypes[type]} · {label}</option>)}
          </Select>
          <Select key={"target-" + offerId} label="Public" name="target" defaultValue={offerId === item?.offerId ? item.targetKey : ""}>
            <option value="">Toutes les cibles de l’enseignement</option>
            {offer?.targets.map((entry) => <option key={scopeKey(entry)} value={scopeKey(entry)}>{entry.label}</option>)}
          </Select>
          <Select label="Type d’évaluation" name="type" required defaultValue={item?.type ?? ""}>
            <option value="">Choisir un type</option>
            {item && !types.some(({ code }) => code === item.type) && <option value={item.type}>{item.typeLabel} · archivé</option>}
            {types.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </Select>
          <Input key={"date-" + offerId} label="Date de l’évaluation" name="date" type="date" min={offer?.start} max={offer?.end}
            defaultValue={offerId === item?.offerId ? item.date : offer?.start} required />
        </div>
        {canReadReferences && <Link to="/referentiels">Gérer les types d’évaluation</Link>}
        <Textarea label="Description" name="description" rows={3} maxLength={500} defaultValue={item?.description} />
      </Panel>
      <Panel title="Barème et coefficient">
        <div className="admin-settings-fields">
          <Input label="Barème maximal" name="max" type="number" min={0.01} max={1000} step={0.01} defaultValue={item?.maxScore ?? 20} required />
          <Input label="Note de passage" name="passing" type="number" min={0} max={1000} step={0.01} defaultValue={item?.passingScore ?? 10} required />
          <Input label="Coefficient" name="coefficient" type="number" min={0.01} max={100} step={0.01} defaultValue={item?.coefficient ?? 1} required />
        </div>
      </Panel>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Link to={back} className="ui-button ui-button--outline">Annuler</Link>
        <Button type="submit" disabled={!offer}>Enregistrer le brouillon</Button></div>
    </form> : <EmptyState title="Aucun enseignement disponible" action={canReadOffers && <Link to="/enseignements">Voir les enseignements</Link>} />}
  </div>;
}
