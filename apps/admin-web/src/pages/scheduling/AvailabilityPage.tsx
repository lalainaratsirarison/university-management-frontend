import { Link } from "react-router-dom";
import { Breadcrumb, EmptyState, PageHeader, Panel } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { teacherName, weekdays } from "@university/mocks/teachers/teacherModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function AvailabilityPage() {
  const { canReadTeachers } = useAdmin();
  const data = mockSchedule.list();
  const teachers = mockTeachers.list().teachers.filter(({ status }) => status === "active");
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" }, { label: "Disponibilités" }]} />
    <PageHeader title="Disponibilités" description="Vérifiez les préférences des enseignants et les fermetures de salles utilisées lors de la planification." />
    <div className="admin-structure-grid">
      <Panel title="Préférences des enseignants">
        <ul className="admin-structure-list">{teachers.map((teacher) => <li key={teacher.id}><div className="ui-item-copy">
          <strong>{canReadTeachers ? <Link to={"/enseignants/" + teacher.id}>{teacherName(teacher)}</Link> : teacherName(teacher)}</strong>
          <small>{teacher.availability.map((slot) => weekdays[slot.weekday] + " " + slot.start + "–" + slot.end).join(" · ") || "Aucune préférence renseignée"}</small>
        </div></li>)}</ul>
      </Panel>
      <Panel title="Fermetures de salle" action={<Link to="/salles">Voir les salles</Link>}>
        {data.closures.length ? <ul className="admin-structure-list">{data.closures.map((entry) => <li key={entry.id}>
          <div className="ui-item-copy"><Link to={"/salles/" + entry.roomId}>{data.rooms.find(({ id }) => id === entry.roomId)?.label ?? entry.roomId}</Link>
            <small>{academicDate(entry.date)} · {entry.start}–{entry.end} · {entry.reason}</small></div>
        </li>)}</ul> : <EmptyState title="Aucune fermeture de salle" />}
      </Panel>
    </div>
  </div>;
}
