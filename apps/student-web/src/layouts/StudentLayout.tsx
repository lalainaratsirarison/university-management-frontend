import { Outlet } from "react-router-dom";
import { PortalLayout } from "@university/ui";
import { studentNavigation } from "./studentNavigation";

const navigation = Object.values(studentNavigation);

export function StudentLayout() {
  return <PortalLayout space="Espace étudiant" name="Camille Dupont" detail="L3 Informatique" navigation={navigation}>
    <Outlet />
  </PortalLayout>;
}
