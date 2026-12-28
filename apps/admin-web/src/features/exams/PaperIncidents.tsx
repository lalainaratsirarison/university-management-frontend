import { useState } from "react";
import { Badge, Button, DataTable, Dialog, Panel, Select, Textarea, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { studentDate } from "@university/mocks/students/models";
import { ExamFormDialog } from "./ExamFormDialog";
import { incidentDecisions, incidentTypes, severities, type ExamIncident, type IncidentInput } from "@university/mocks/exams/examExecutionModels";
import { activeCandidates, type ExamPaper } from "@university/mocks/exams/examModels";
import { mockExamExecution } from "@university/mocks/exams/mockExamExecution";

export function PaperIncidents({ paper, active, onChange }: { paper: ExamPaper; active: boolean; onChange: (paper: ExamPaper) => void }) {
  const { profile, canEditExams, canPublishExams } = useAdmin();
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState<ExamIncident>();
  const candidates = activeCandidates(paper);
  const columns: Column<ExamIncident>[] = [
    { id: "type", label: "Incident", render: ({ type, at }) => <div className="ui-item-copy"><strong>{incidentTypes[type]}</strong><small>{studentDate.format(new Date(at))}</small></div> },
    { id: "location", label: "Salle / candidat", render: (item) => <div className="ui-item-copy">
      <strong>{paper.rooms.find(({ roomId }) => roomId === item.roomId)?.label ?? "Épreuve entière"}</strong>
      {item.studentId && <small>{candidates.find(({ studentId }) => studentId === item.studentId)?.name ?? item.studentId}</small>}
    </div> },
    { id: "severity", label: "Gravité", render: ({ severity }) => <Badge variant={severity === "critical" || severity === "high" ? "danger" : "default"}>{severities[severity]}</Badge> },
    { id: "decision", label: "Décision", render: ({ resolution }) => resolution ? incidentDecisions[resolution.decision] : <Badge variant="warning">À traiter</Badge> },
    { id: "detail", label: "Action", render: (entry) => <Button size="sm" variant="outline" onClick={() => setSelected(entry)}>Consulter</Button> },
  ];
  return <Panel title="Registre des incidents"
    action={active && canEditExams && <Button onClick={() => setAdding(true)}>Déclarer un incident</Button>}>
    <DataTable caption="Incidents de l’épreuve" rows={paper.incidents ?? []} columns={columns} rowKey={({ id }) => id} />
    {adding && <ExamFormDialog title="Déclarer un incident" onClose={() => setAdding(false)} onSave={(form) => onChange(mockExamExecution.report(paper.id, paper.revision, {
      type: field(form, "type") as IncidentInput["type"], severity: field(form, "severity") as IncidentInput["severity"],
      studentId: field(form, "student"), roomId: field(form, "room"), description: field(form, "description"),
    }, profile.id))}>
      <div className="admin-settings-fields">
        <Select label="Type d’incident" name="type" defaultValue="other">{Object.entries(incidentTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</Select>
        <Select label="Gravité" name="severity">{Object.entries(severities).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</Select>
        <Select label="Salle concernée" name="room"><option value="">Épreuve entière</option>
          {paper.rooms.map(({ roomId, label }) => <option key={roomId} value={roomId}>{label}</option>)}
        </Select>
        <Select label="Candidat concerné" name="student"><option value="">Aucun candidat en particulier</option>
          {candidates.map(({ studentId, name }) => <option key={studentId} value={studentId}>{name}</option>)}
        </Select>
      </div>
      <Textarea label="Faits et mesures immédiates" name="description" required maxLength={1000} rows={5} />
    </ExamFormDialog>}
    {selected && <IncidentDetail incident={selected} canResolve={active && canPublishExams} onClose={() => setSelected(undefined)}
      onSave={(form) => onChange(mockExamExecution.resolve(paper.id, paper.revision, selected.id,
        field(form, "decision") as keyof typeof incidentDecisions, field(form, "reason"), profile.id))} />}
  </Panel>;
}

function IncidentDetail({ incident, canResolve, onClose, onSave }: {
  incident: ExamIncident; canResolve: boolean; onClose: () => void; onSave: (form: FormData) => void;
}) {
  const { resolution } = incident;
  const details = <div className="ui-stack">
    <p>{incident.description}</p>
    <small>Déclaration du {studentDate.format(new Date(incident.at))} · {incident.actorId}</small>
    {resolution && <p>{incidentDecisions[resolution.decision]} · {resolution.detail} · {resolution.actorId} · {studentDate.format(new Date(resolution.at))}</p>}
  </div>;
  if (canResolve && !resolution) return <ExamFormDialog title="Décision sur l’incident" onClose={onClose} onSave={onSave}>
    {details}
    <Select label="Décision" name="decision">
      {Object.entries(incidentDecisions).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </Select>
    <Textarea label="Motif de la décision" name="reason" required maxLength={500} rows={3} />
    <p>La décision est consignée au registre. Les notes et l’émargement sont traités dans leurs propres écrans.</p>
  </ExamFormDialog>;
  return <Dialog title={incidentTypes[incident.type]} open onClose={onClose}>{details}</Dialog>;
}
