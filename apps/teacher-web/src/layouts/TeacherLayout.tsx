import { Outlet } from "react-router-dom";
import { PortalLayout } from "@university/ui";
import { teacherForAccount } from "@university/mocks/session/portalSessions";
import { teacherName } from "@university/mocks/teachers/teacherModels";
import { MissingRecord } from "../../../shared/session/MissingRecord";
import { usePortalSession } from "../../../shared/session/PortalSession";
import { teacherNavigation } from "./teacherNavigation";

const navigation = Object.values(teacherNavigation);
const mobile = [teacherNavigation.dashboard, { ...teacherNavigation.schedule, label: "Agenda" },
  teacherNavigation.attendance, { ...teacherNavigation.evaluations, label: "Notes" }];

export function TeacherLayout() {
  const { accountId, signOut } = usePortalSession();
  const teacher = accountId ? teacherForAccount(accountId) : undefined;
  if (!teacher) return <MissingRecord onSignOut={signOut} />;
  return <PortalLayout space="Espace enseignant" name={teacherName(teacher)} navigation={navigation} mobile={mobile} onSignOut={signOut}>
    <Outlet />
  </PortalLayout>;
}
