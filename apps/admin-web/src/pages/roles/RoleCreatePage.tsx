import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Breadcrumb, PageHeader, Panel } from "@university/ui";
import { mockRoles } from "@university/mocks/roles/mockRoles";
import { RoleForm } from "../../features/roles/RoleForm";
import { useRefreshRoles } from "@university/mocks/roles/useRoles";

import type { NewRole } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function RoleCreatePage() {
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const refreshRoles = useRefreshRoles();
  const creation = useMutation({
    mutationFn: (input: NewRole) => mockRoles.create(input, profile.id),
    onSuccess: async (role) => {
      await refreshRoles();
      navigate("/roles/" + role.code, { replace: true, state: { notice: "Rôle créé." } });
    },
  });

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Administration", to: "/" }, { label: "Rôles", to: "/roles" }, { label: "Nouveau rôle" }]} />
    <PageHeader title="Nouveau rôle" description="Le rôle sera créé sans permission. Vous pourrez ensuite configurer ses droits dans la matrice." />
    <Panel title="Informations du rôle">
      <RoleForm pending={creation.isPending} error={creation.error?.message} onSubmit={(input) => creation.mutate(input)} />
    </Panel>
  </div>;
}
