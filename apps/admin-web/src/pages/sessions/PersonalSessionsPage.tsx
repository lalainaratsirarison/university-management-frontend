import { Breadcrumb } from "@university/ui";
import { SessionDirectory } from "../../features/session/SessionDirectory";
import { useAdmin } from "../../layouts/AdminLayout";

export function PersonalSessionsPage() {
  const { profile } = useAdmin();
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Profil", to: "/profil" }, { label: "Mes sessions" }]} />
    <SessionDirectory title="Mes sessions" description="Retrouvez les connexions à votre compte et fermez celles que vous n’utilisez plus."
      accountId={profile.id} canRevoke />
  </div>;
}
