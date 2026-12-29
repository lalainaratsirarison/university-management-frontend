import { Outlet } from "react-router-dom";
import { PortalLayout } from "@university/ui";
import { studentForAccount } from "@university/mocks/session/portalSessions";
import { currentAcademicYear, enrolledLevel } from "@university/mocks/students/models";
import { MissingRecord } from "../../../shared/session/MissingRecord";
import { usePortalSession } from "../../../shared/session/PortalSession";
import { studentNavigation } from "./studentNavigation";

const navigation = Object.values(studentNavigation);
const mobile = [studentNavigation.dashboard, { ...studentNavigation.schedule, label: "Agenda" },
  { ...studentNavigation.grades, label: "Notes" }, studentNavigation.attendance];

export function StudentLayout() {
  const { accountId, signOut } = usePortalSession();
  const student = accountId ? studentForAccount(accountId) : undefined;
  if (!student) return <MissingRecord onSignOut={signOut} />;
  const enrollment = student.enrollments.find(({ year }) => year === currentAcademicYear) ?? student.enrollments[0];
  return <PortalLayout space="Espace étudiant" name={student.name}
    detail={enrollment && enrollment.program + " · " + enrolledLevel(enrollment)} navigation={navigation} mobile={mobile} onSignOut={signOut}>
    <Outlet />
  </PortalLayout>;
}
