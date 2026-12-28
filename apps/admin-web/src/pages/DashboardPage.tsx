import { useAdmin } from "../layouts/AdminLayout";
import { ArrowRight, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, Badge, Card, ItemList, PageHeader, Panel } from "@university/ui";
import { dashboardIllustration } from "../dashboardIllustration";
import { accountName } from "@university/mocks/accounts/models";
import { roleLabel } from "@university/mocks/roles/models";
import { RoleBadges, StatusBadge } from "../features/accounts/AccountBadges";

export function DashboardPage() {
  const { profile, accounts, roles, canReadAccounts, canManage, canReadRoles } = useAdmin();
  const active = accounts.filter((account) => account.status === "ACTIF").length;
  const recent = [...accounts].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);

  return <div className="admin-dashboard">
    <div className="ui-stack admin-intro">
      <div className="ui-inline">
        <Avatar name={accountName(profile)} />
        <div><strong>{accountName(profile)}</strong><p className="ui-muted">{profile.department}</p></div>
      </div>
      <PageHeader title="Gestion académique et campus"
        description="Retrouvez les comptes, les accès et les indicateurs de votre espace d’administration." />
      {canReadAccounts && <Panel title="Comptes récents" action={<Link to="/utilisateurs">Voir tout</Link>}>
        <ItemList items={recent.map((account) => ({
          id: account.id,
          title: accountName(account),
          description: account.department,
          end: <StatusBadge status={account.status} />,
        }))} />
      </Panel>}
    </div>
    <div className="ui-stack">
      <Card tone="ink" className="ui-feature admin-hero">
        <div className="ui-stack">
          <div><Badge variant="warning">Démonstration</Badge></div>
          <h2>Administration du campus</h2>
          {canReadAccounts && <div className="ui-inline"><GraduationCap size={18} aria-hidden="true" /> {accounts.length} comptes · {active} actifs</div>}
          {canReadAccounts && <div><Link className="ui-button ui-button--primary" to="/utilisateurs">
            {canManage ? "Gérer les utilisateurs" : "Consulter les utilisateurs"} <ArrowRight size={17} aria-hidden="true" />
          </Link></div>}
        </div>
        <img src={dashboardIllustration} alt="" />
      </Card>
      <div className="admin-secondary">
        {canReadAccounts && <Card tone="coral" className="ui-feature">
          <h2>{canManage ? "Créer un compte" : "Accès en lecture seule"}</h2>
          <p>{canManage ? "Ajoutez un utilisateur et préparez ses accès au portail." : "Consultez les comptes et leurs rôles depuis l’annuaire."}</p>
          <Link className="ui-button ui-button--secondary" to={canManage ? "/utilisateurs/nouveau" : "/utilisateurs"}>
            {canManage ? "Nouvel utilisateur" : "Ouvrir l’annuaire"} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Card>}
        <Panel title="Accès et sécurité" action={canReadRoles ? <Link to="/roles">Voir les rôles</Link> : undefined}>
          <ItemList items={[
            ...(canReadAccounts ? [{ id: "accounts", title: "Comptes actifs", icon: Users, end: <Badge>{active} / {accounts.length}</Badge> },
            { id: "2fa", title: "Authentification à deux facteurs", icon: ShieldCheck,
              end: <Badge variant="warning">{accounts.filter((account) => account.twoFactor).length} comptes</Badge> }] : []),
            { id: "role", title: "Rôle de votre compte", description: profile.roles.map((role) => roleLabel(role, roles)).join(", "),
              end: <RoleBadges assigned={profile.roles} /> },
          ]} />
        </Panel>
      </div>
    </div>
  </div>;
}
