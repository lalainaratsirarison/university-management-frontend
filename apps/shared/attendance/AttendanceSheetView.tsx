import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, Input, PageHeader, Panel, type Column } from "@university/ui";
import type { Account } from "@university/mocks/accounts/models";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { EntryBar } from "../EntryBar";
import { AttendanceMarkFields } from "./AttendanceMarkFields";
import { durationMinutes, formatMark, justified, sheetStatuses, type AttendanceActor, type AttendanceMark, type AttendanceRow, type PublishedOccurrence } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance, occurrenceRoster, publishedOccurrences } from "@university/mocks/attendance/mockAttendance";
import { field } from "../formField";
import { useStorageChange } from "../useStorageChange";

export interface AttendanceAccess {
  actor: AttendanceActor;
  canRecord: boolean;
  canCancel: boolean;
  canValidate: boolean;
  canCorrect: boolean;
  /** Le journal cite la décision rendue sur un justificatif, parfois médicale. */
  canReadProofs: boolean;
}
export type AttendanceOperations = Pick<typeof mockAttendance, "open" | "saveMarks" | "transition" | "correct">;

interface ExamAttendanceView {
  paperId: string;
  source: PublishedOccurrence;
  candidates: { studentId: string; name: string; place: string }[];
  editable: boolean;
  correctable: boolean;
  authorize: (correction: boolean) => void;
  open: (actor: AttendanceActor) => ReturnType<typeof mockAttendance.list>;
}

export function AttendanceSheetView({ id, access, accounts, exam, operations = mockAttendance, studentLink, navigation }: {
  id: string;
  access: AttendanceAccess;
  accounts: readonly Account[];
  exam?: ExamAttendanceView;
  operations?: AttendanceOperations;
  studentLink?: (id: string) => string;
  navigation?: ReactNode;
}) {
  const { actor, canRecord, canCancel, canValidate, canCorrect, canReadProofs } = access;
  const [data, setData] = useState(mockAttendance.list);
  const source = exam?.source ?? publishedOccurrences().find(({ occurrence }) => occurrence.id === id);
  const sheet = data.sheets.find(({ occurrence, examPaperId }) => occurrence.id === id && examPaperId === exam?.paperId);
  const [draft, setDraft] = useState<AttendanceMark[]>();
  const [correction, setCorrection] = useState<AttendanceRow>();
  const [action, setAction] = useState<"close" | "validate" | "cancel">();
  const [stale, setStale] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  useStorageChange(() => {
    const latest = mockAttendance.list();
    const current = latest.sheets.find(({ occurrence, examPaperId }) => occurrence.id === id && examPaperId === exam?.paperId);
    // Une fenêtre ouverte est une saisie en cours : elle garde la version sur laquelle elle a été préparée.
    if (!draft && !correction && !action) setData(latest);
    else if (current?.revision !== sheet?.revision) setStale(true);
  });
  const entry = sheet ?? source;
  if (!entry) return <EmptyState title="Séance introuvable" action={<Link to="/presences">Voir les présences</Link>} />;
  const { occurrence } = entry;
  const status = sheet?.status ?? (occurrence.status === "cancelled" ? "cancelled" : "planned");
  const maintained = source && source.occurrence.status !== "cancelled" && (!exam || exam.editable);
  const rescheduled = sheet && maintained && (source.occurrence.date !== occurrence.date || source.occurrence.start !== occurrence.start
    || source.occurrence.end !== occurrence.end || source.occurrence.roomId !== occurrence.roomId);
  const live = status === "open" || status === "inProgress";
  const editable = live && maintained && canRecord;
  const correctable = (status === "closed" || status === "validated") && canCorrect && (!exam || exam.correctable);
  const minutes = durationMinutes(occurrence.start, occurrence.end);
  const marks = draft ?? sheet?.rows ?? [];
  const rows: AttendanceRow[] = sheet?.rows ?? (exam?.candidates ?? (source ? occurrenceRoster(source) : []))
    .map((row) => ({ ...row, status: "pending", minutes: 0 }));
  const places = new Map(exam?.candidates.map(({ studentId, place }) => [studentId, place]));
  const byId = new Map(marks.map((mark) => [mark.studentId, mark]));
  const recorded = marks.filter(({ status }) => status !== "pending").length;
  const formatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

  function reload() {
    setData(mockAttendance.list()); setDraft(undefined); setStale(false); setError(""); setMessage("");
  }
  function closeDialog() {
    setCorrection(undefined); setAction(undefined);
    if (!draft) { setData(mockAttendance.list()); setStale(false); }
  }
  function update(mark: AttendanceMark) {
    setDraft(marks.map((item) => item.studentId === mark.studentId ? mark : item));
    setError("");
  }
  function run(operation: () => ReturnType<typeof mockAttendance.list>, notice: string, correction = false) {
    try {
      exam?.authorize(correction);
      setData(operation()); setDraft(undefined); setStale(false); setError(""); setMessage(notice); return true;
    }
    catch (failure) { setError((failure as Error).message); return false; }
  }
  const columns: Column<AttendanceRow>[] = [
    { id: "student", label: "Étudiant", render: (row) => <div className="ui-item-copy">
      <strong>{studentLink ? <Link to={studentLink(row.studentId)}>{row.name}</Link> : row.name}</strong><small>{row.studentId}</small>
    </div> },
    { id: "presence", label: "Présence", render: (row) => {
      const mark = byId.get(row.studentId) ?? row;
      return editable ? <div className="entry-fields">
        <label className="attendance-present"><input type="checkbox" checked={mark.status === "present"} onChange={(event) =>
          update({ ...mark, status: event.target.checked ? "present" : "pending", minutes: 0 })} /> Présent<span className="ui-visually-hidden"> · {row.name}</span></label>
        <AttendanceMarkFields mark={mark} name={row.name} duration={minutes} allowPending onChange={update} />
      </div> : <Badge variant={justified(data.proofs, id, row) || row.status === "present" ? "success" : row.status === "absent" ? "danger" : "default"}>
        {justified(data.proofs, id, row) ? "Absence justifiée" : formatMark(row)}
      </Badge>;
    } },
  ];
  if (exam) columns.splice(1, 0, { id: "place", label: "Salle et place", render: ({ studentId }) => places.get(studentId) ?? "—" });
  if (correctable) columns.push({ id: "action", label: "Action", render: (row) => <Button size="sm" variant="outline"
    aria-label={"Corriger " + row.name} onClick={() => { setError(""); setCorrection(row); }}>Corriger</Button> });
  const actionLabels = { close: "Clôturer l’appel", validate: "Valider l’appel", cancel: "Annuler l’appel" } as const;
  const openAction = (value: typeof action) => { setError(""); setAction(value); };

  return <div className={"ui-dashboard" + (exam ? " admin-result-print-page" : "")}>
    <Breadcrumb items={exam
      ? [{ label: "Examens", to: "/examens" }, { label: occurrence.subject, to: "/examens/epreuves/" + exam.paperId }, { label: "Émargement" }]
      : [{ label: "Présences", to: "/presences" }, { label: "Feuille d’appel" }]} />
    <PageHeader title={(exam ? "Émargement · " : "Feuille d’appel · ") + occurrence.subject}
      description={[academicDate(occurrence.date), occurrence.start + "–" + occurrence.end, occurrence.roomLabel, occurrence.teacherName].join(" · ")}
      context={<Badge variant={status === "validated" ? "success" : "default"}>{sheetStatuses[status]}</Badge>}
      action={<div className="ui-inline">
        {exam && <Button variant="outline" onClick={() => window.print()}>Imprimer la liste</Button>}
        {status === "planned" && maintained && canRecord &&
          <Button disabled={!rows.length} onClick={() => run(() => exam ? exam.open(actor) : operations.open(id, actor), "Appel ouvert.")}>Ouvrir l’appel</Button>}
        {live && maintained && canRecord && <Button variant={editable && (draft || recorded < rows.length) ? "outline" : "primary"} disabled={Boolean(draft)} onClick={() => openAction("close")}>Clôturer l’appel</Button>}
        {status === "closed" && maintained && canValidate && <Button onClick={() => openAction("validate")}>Valider l’appel</Button>}
        {!exam && sheet && status !== "validated" && status !== "cancelled" && canCancel &&
          <Button variant="outline" onClick={() => openAction("cancel")}>Annuler l’appel</Button>}
      </div>} />
    {!exam && navigation}
    {!exam && sheet && !maintained && <Alert tone="info">La dernière version du planning ne maintient plus cette séance.</Alert>}
    {exam && !sheet && !exam.editable && <Alert tone="info">L’appel pourra être ouvert au démarrage de la session.</Alert>}
    {rescheduled && <Alert tone="info">Le planning a changé après l’ouverture de l’appel. La feuille conserve la date et le créneau enregistrés à l’ouverture.</Alert>}
    {stale && <div className="ui-inline"><Alert tone="info">Cette feuille a été modifiée dans un autre portail.</Alert>
      <Button variant="outline" onClick={reload}>Recharger la feuille</Button></div>}
    {message && <Alert tone="success">{message}</Alert>}
    {error && !action && !correction && <Alert tone="danger">{error}</Alert>}
    <Panel className="entry-sheet" title="Étudiants attendus" action={editable ? <Button size="sm" variant="outline"
      onClick={() => setDraft(marks.map((mark) => mark.status === "pending" ? { ...mark, status: "present", minutes: 0 } : mark))}>
      Marquer présents les non renseignés</Button> : <Badge>{recorded} sur {rows.length} renseignés</Badge>}>
      {rows.length ? <DataTable caption="Étudiants de la feuille d’appel" rows={rows} columns={columns} rowKey={({ studentId }) => studentId} />
        : <EmptyState title="Aucun étudiant affecté" description="Vérifiez les inscriptions de la classe, de la vague ou du groupe." />}
      {editable && rows.length > 0 && <EntryBar done={recorded} total={rows.length} dirty={Boolean(draft)}>
        <Button disabled={!draft} onClick={() => run(() => operations.saveMarks(id, marks, actor, sheet?.revision ?? 0), "Feuille d’appel enregistrée.")}>Enregistrer les présences</Button>
      </EntryBar>}
    </Panel>
    {exam && <section className="admin-result-document admin-result-print-only">
      <Panel title={"Liste d’émargement · " + occurrence.subject}>
        <p>INEDIT Université · {academicDate(occurrence.date)} · {occurrence.start} – {occurrence.end}</p>
        <DataTable caption="Émargement de l’épreuve" rows={rows} rowKey={({ studentId }) => studentId} pageSize={rows.length} columns={[
          { id: "student", label: "Matricule et candidat", render: ({ studentId, name }) => studentId + " · " + name },
          { id: "seat", label: "Salle et place", render: ({ studentId }) => places.get(studentId) ?? "—" },
          { id: "attendance", label: "Présence", render: (row) => row.status === "pending" ? "—" : justified(data.proofs, id, row) ? "Absence justifiée" : formatMark(row) },
          { id: "signature", label: "Signature", render: () => "" },
        ]} />
      </Panel>
    </section>}
    {sheet && <Panel title="Journal de l’appel">
      <ol className="admin-structure-list">{sheet.events.map((event) => {
        const account = accounts.find(({ id }) => id === event.actor.id);
        return <li key={event.id}><div className="ui-item-copy">
          <strong>{event.action}</strong>{(canReadProofs || event.method !== "Justificatif") && <small>{event.detail}</small>}
          <small>{account ? account.firstName + " " + account.lastName : event.actor.id} · {event.actor.roles.join(", ")} · {event.method}</small>
        </div><time dateTime={event.at}>{formatter.format(new Date(event.at))}</time></li>;
      })}</ol>
    </Panel>}
    {action && <Dialog title={actionLabels[action]} open onClose={closeDialog}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        if (run(() => operations.transition(id, action, actor, field(form, "reason"), sheet?.revision ?? 0),
          action === "close" ? "Appel clôturé." : action === "validate" ? "Appel validé." : "Appel annulé.")) setAction(undefined);
      }}>
        {action === "cancel" ? <Input label="Motif de l’annulation" name="reason" required maxLength={200} /> :
          <p>{action === "close" ? "La saisie sera verrouillée. " + (canCorrect ? "Toute correction devra être motivée." : "Seule une personne autorisée pourra la corriger.") :
            exam ? "Les présences de cette épreuve seront validées." : "Les présences seront intégrées aux statistiques d’assiduité."}</p>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={closeDialog}>Revenir à la feuille</Button>
          <Button variant={action === "cancel" ? "danger" : "primary"} type="submit">Confirmer</Button></div>
      </form>
    </Dialog>}
    {correction && <Dialog title={"Corriger la présence de " + correction.name} open onClose={closeDialog}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        if (run(() => operations.correct(id, correction, field(form, "reason"), actor, sheet?.revision ?? 0), "Correction enregistrée.", true)) setCorrection(undefined);
      }}>
        <AttendanceMarkFields mark={correction} name={correction.name} duration={minutes} onChange={(mark) => setCorrection({ ...correction, ...mark })} />
        <Input label="Motif de la correction" name="reason" required maxLength={200} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={closeDialog}>Annuler</Button>
          <Button type="submit">Enregistrer la correction</Button></div>
      </form>
    </Dialog>}
  </div>;
}
