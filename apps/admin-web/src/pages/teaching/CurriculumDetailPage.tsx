import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { BookOpen, Clock, GraduationCap } from "lucide-react";
import { Alert, Badge, Breadcrumb, Button, Card, Dialog, EmptyState, Input, PageHeader, Select, Textarea } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { CurriculumContent } from "../../features/teaching/CurriculumContent";
import { CurriculumRowEditor } from "../../features/teaching/CurriculumRowEditor";
import { curriculumActions, curriculumStatuses, curriculumTotals, type CurriculumRow } from "@university/mocks/teaching/curriculumModels";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { useAdmin } from "../../layouts/AdminLayout";

export function CurriculumDetailPage() {
  const { id } = useParams();
  return <CurriculumDetail key={id} id={id} />;
}

function CurriculumDetail({ id }: { id: string | undefined }) {
  const { state } = useLocation();
  const { profile, canReadTeachers, canEditCurricula, canPublishCurricula, canEditOffers } = useAdmin();
  const [data, setData] = useState(mockCurricula.list);
  const [level, setLevel] = useState("");
  const [message, setMessage] = useState(typeof state?.message === "string" ? state.message : "");
  const [error, setError] = useState("");
  const [editor, setEditor] = useState<CurriculumRow | "new">();
  const [removing, setRemoving] = useState<CurriculumRow>();
  const [transition, setTransition] = useState<"forward" | "return">();
  const [editingDetails, setEditingDetails] = useState(false);
  const curriculum = data.curricula.find((entry) => entry.id === id);
  if (!curriculum) return <EmptyState title="Programme introuvable" action={<Link to="/programmes">Voir les programmes</Link>} />;
  const { status } = curriculum;
  const editable = canEditCurricula && status === "draft";
  const canAdvance = editable || (canPublishCurricula && status !== "archived");
  const canReturn = canPublishCurricula && (status === "review" || status === "approved");
  const levels = [...new Map(curriculum.rows.map(({ level, levelLabel }) => [level, levelLabel]))].sort(([a], [b]) => a - b);
  const rows = curriculum.rows.filter((row) => !level || Number(level) === row.level);
  const totals = curriculumTotals(rows);
  const previous = data.curricula.find((item) => item.id !== id && item.programId === curriculum.programId
    && item.yearId === curriculum.yearId && item.status === "published");
  const transitionTitle = transition === "return" ? "Revenir au brouillon" : status !== "archived" ? curriculumActions[status] : "";
  const confirmation = {
    draft: "Le contenu passera en révision.",
    review: "La version sera prête à être publiée.",
    approved: previous ? "Cette version remplacera la version V" + previous.version + " pour cette année. L’ancienne version restera consultable." :
      "Cette version sera utilisée pour les nouvelles affectations de cette année.",
    published: "Cette version restera disponible dans l’historique.",
    archived: "",
  };

  function openTransition(action: "forward" | "return") {
    setError("");
    setTransition(action);
  }

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Programmes pédagogiques", to: "/programmes" }, { label: curriculum.label + " · V" + curriculum.version }]} />
    <PageHeader title={curriculum.label} description={curriculum.yearId + " · Version " + curriculum.version}
      action={<div className="ui-inline">
        {canEditCurricula && <Link className="ui-button ui-button--outline" to={"/programmes/nouveau?source=" + curriculum.id}>Dupliquer la version</Link>}
        {canAdvance && <Button onClick={() => openTransition("forward")}>{curriculumActions[status]}</Button>}
      </div>} />
    <div className="ui-inline">
      <Badge variant={status === "published" ? "success" : status === "review" ? "warning" : "default"}>{curriculumStatuses[status]}</Badge>
      {curriculum.basedOn && <Link to={"/programmes/" + curriculum.basedOn}>Version d’origine</Link>}
      {canReturn && <Button size="sm" variant="ghost" onClick={() => openTransition("return")}>Revenir au brouillon</Button>}
      {editable && <Button size="sm" variant="ghost" onClick={() => { setError(""); setEditingDetails(true); }}>Modifier les informations</Button>}
    </div>
    {curriculum.description && <p className="ui-muted">{curriculum.description}</p>}
    {message && <Alert tone="success">{message}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="Synthèse du programme">
      <ConfigurationMetric label="Crédits ECTS" value={String(totals.credits)} icon={GraduationCap} tone="ink" />
      <ConfigurationMetric label="Volume prévu" value={totals.hours + " h"} icon={Clock} />
      <ConfigurationMetric label="Éléments constitutifs" value={String(rows.length)} icon={BookOpen} />
    </section>
    <Card className="ui-panel">
      <div className="admin-settings-fields">
        <Select label="Niveau affiché" value={level} onChange={(event) => setLevel(event.target.value)}>
          <option value="">Tous les niveaux</option>
          {levels.map(([number, label]) => <option key={number} value={number}>{label}</option>)}
        </Select>
        {editable && <div><Button variant="outline" onClick={() => setEditor("new")}>Ajouter un EC</Button></div>}
      </div>
    </Card>
    <CurriculumContent rows={rows} canReadTeachers={canReadTeachers} createOfferFor={canEditOffers && status === "published" ? curriculum.id : undefined}
      onEdit={editable ? setEditor : undefined} onRemove={editable ? (row) => { setError(""); setRemoving(row); } : undefined} />
    {editingDetails && <Dialog open title="Modifier les informations" onClose={() => setEditingDetails(false)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        try {
          setData(mockCurricula.updateDetails(curriculum.id, { label: field(fields, "label"), description: field(fields, "description") }, profile.id));
          setEditingDetails(false);
          setMessage("Informations du programme enregistrées.");
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Input label="Intitulé" name="label" defaultValue={curriculum.label} maxLength={120} required />
        <Textarea label="Description" name="description" defaultValue={curriculum.description} maxLength={500} rows={3} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setEditingDetails(false)}>Annuler</Button>
          <Button type="submit">Enregistrer</Button></div>
      </form>
    </Dialog>}
    {editor && <CurriculumRowEditor curriculum={curriculum} units={data.units} row={editor === "new" ? undefined : editor}
      onClose={() => setEditor(undefined)} onSave={(input) => {
        setData(mockCurricula.saveRow(curriculum.id, input, profile.id, editor === "new" ? undefined : editor.id));
        setEditor(undefined);
        setMessage("EC enregistré dans le programme.");
      }} />}
    {removing && <Dialog open title="Retirer cet EC du programme ?" onClose={() => setRemoving(undefined)}>
      <p>{removing.subjectLabel} · {removing.levelLabel} · {removing.periodLabel}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setRemoving(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try {
            setData(mockCurricula.removeRow(curriculum.id, removing.id, profile.id));
            setRemoving(undefined);
            setLevel("");
            setMessage("EC retiré du programme.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Retirer l’EC</Button></div>
    </Dialog>}
    {transition && <Dialog open title={transitionTitle} onClose={() => setTransition(undefined)}>
      <p>{transition === "return" ? "La version pourra être modifiée et soumise à une nouvelle révision." : confirmation[status]}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setTransition(undefined)}>Annuler</Button>
        <Button onClick={() => {
          try {
            const next = mockCurricula.transition(curriculum.id, status, profile.id, transition === "return");
            setData(next);
            setTransition(undefined);
            setMessage("Statut du programme mis à jour.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer</Button></div>
    </Dialog>}
  </div>;
}
