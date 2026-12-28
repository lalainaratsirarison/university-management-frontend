import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Dialog, Select, Toggle } from "@university/ui";
import { AccountDirectory } from "../../features/accounts/AccountDirectory";
import { AccountForm } from "../../features/accounts/AccountForm";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import type { AccountDetails, NewAccount } from "@university/mocks/accounts/models";
import { useAdmin } from "../../layouts/AdminLayout";
import { useRefreshAccounts } from "@university/mocks/accounts/useAccounts";

const emptyAccount: AccountDetails = {
  firstName: "", lastName: "", email: "", phone: "", department: "", status: "EN_ATTENTE", twoFactor: true,
};

export function AccountCreatePage() {
  const navigate = useNavigate();
  const { profile, roles, canManageRoles } = useAdmin();
  const refreshAccounts = useRefreshAccounts();
  const mutation = useMutation({
    mutationFn: (input: NewAccount) => mockAccounts.create(input, profile.id),
    onSuccess: async (account) => {
      await refreshAccounts();
      navigate("/utilisateurs/" + account.id, { replace: true, state: { notice: "Compte de démonstration créé." } });
    },
  });

  return <>
    <AccountDirectory canManage />
    <Dialog open title="Nouvel utilisateur" className="admin-account-dialog"
      onClose={() => { if (!mutation.isPending) navigate("/utilisateurs", { replace: true }); }}>
      <AccountForm defaults={emptyAccount} pending={mutation.isPending} error={mutation.error?.message}
        cancelTo="/utilisateurs" submitLabel="Créer le compte"
        extra={<>
          {canManageRoles && <Select name="initialRole" label="Rôle initial" defaultValue="">
            <option value="">Attribuer un rôle plus tard</option>
            {roles.filter((entry) => entry.active).map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </Select>}
          <Toggle name="invitationPrepared">Simuler la préparation d’une invitation</Toggle>
        </>}
        onSubmit={(details, fields) => {
          const role = String(fields.get("initialRole") ?? "");
          mutation.mutate({ ...details, initialRole: canManageRoles && role ? role : null, invitationPrepared: fields.has("invitationPrepared") });
        }} />
    </Dialog>
  </>;
}
