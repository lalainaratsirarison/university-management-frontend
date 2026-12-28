import { Link } from "react-router-dom";
import { EmptyState, Panel } from "@university/ui";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { formatHours, teacherName } from "@university/mocks/teachers/teacherModels";

export function ClassTeacherAssignments({ cohortId, waveId }: { cohortId: string; waveId?: string }) {
  const { teachers, assignments } = mockTeachers.list();
  const current = assignments.filter((entry) => entry.cohortId === cohortId && !entry.closedAt &&
    (!waveId || !entry.waveId || entry.waveId === waveId));
  return <Panel title="Enseignants affectés">
    {current.length ? <ul className="admin-structure-list">{current.map((assignment) => {
      const teacher = teachers.find(({ id }) => id === assignment.teacherId);
      return <li key={assignment.id}><div className="ui-item-copy">
        <strong>{teacher ? <Link to={"/enseignants/" + teacher.id}>{teacherName(teacher)}</Link> : assignment.teacherId}</strong>
        <small>{assignment.subjectLabel} · {assignment.waveLabel || "Toute la classe"}</small>
      </div><span>{formatHours(assignment.hours)}</span></li>;
    })}</ul> : <EmptyState title="Aucun enseignant affecté" />}
  </Panel>;
}
