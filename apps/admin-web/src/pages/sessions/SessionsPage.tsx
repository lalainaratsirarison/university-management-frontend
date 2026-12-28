import { SessionDirectory } from "../../features/session/SessionDirectory";
import { useAdmin } from "../../layouts/AdminLayout";

export function SessionsPage() {
  const { canRevokeSessions } = useAdmin();
  return <SessionDirectory title="Sessions actives et sécurité"
    description="Consultez les connexions de la démonstration et révoquez les sessions ouvertes." canRevoke={canRevokeSessions} />;
}
