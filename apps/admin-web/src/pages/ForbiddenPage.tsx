import { Link } from "react-router-dom";
import { useAdmin } from "../layouts/AdminLayout";
import { Card, EmptyState } from "@university/ui";

export function ForbiddenPage() {
  const { canReadAccounts } = useAdmin();
  return <Card><EmptyState title="Accès interdit"
    description="Votre profil de démonstration ne dispose pas du droit requis pour cette page."
    action={canReadAccounts ? <Link to="/utilisateurs">Revenir à la liste des utilisateurs</Link> : <Link to="/">Revenir au tableau de bord</Link>} /></Card>;
}
