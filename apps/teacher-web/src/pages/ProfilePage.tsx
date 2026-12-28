import { teacherName } from "@university/mocks/teachers/teacherModels";
import { PortalPreferences } from "../../../shared/PortalPreferences";
import { useTeacher } from "../useTeacher";

export function ProfilePage() {
  const teacher = useTeacher();
  return <PortalPreferences name={teacherName(teacher)} />;
}
