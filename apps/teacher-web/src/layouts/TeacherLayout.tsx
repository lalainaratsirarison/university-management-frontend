import { Outlet } from "react-router-dom";
import { PortalLayout } from "@university/ui";
import { teacherNavigation } from "./teacherNavigation";

const navigation = Object.values(teacherNavigation);

export function TeacherLayout() {
  return <PortalLayout space="Espace enseignant" name="Prof. Marc Laurent" navigation={navigation}>
    <Outlet />
  </PortalLayout>;
}
