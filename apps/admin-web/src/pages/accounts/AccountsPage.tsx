import { AccountDirectory } from "../../features/accounts/AccountDirectory";
import { useAdmin } from "../../layouts/AdminLayout";

export function AccountsPage() {
  const { canManage } = useAdmin();
  return <AccountDirectory canManage={canManage} />;
}
