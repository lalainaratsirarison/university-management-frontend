import { PortalPreferences } from "../../../shared/PortalPreferences";
import { useStudent } from "../useStudent";

export function ProfilePage() {
  const student = useStudent();
  return <PortalPreferences name={student.name} />;
}
