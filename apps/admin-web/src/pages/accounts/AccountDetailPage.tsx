import { useAdmin } from "../../layouts/AdminLayout";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import { Pencil, ShieldPlus } from "lucide-react";
import { Alert, Badge, Button, Dialog, Panel, Select } from "@university/ui";
import { AccountHeading, AccountRecord } from "../../features/accounts/AccountRecord";
import { RoleBadges } from "../../features/accounts/AccountBadges";
import { accountName, type Account } from "@university/mocks/accounts/models";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { useRefreshAccounts } from "@university/mocks/accounts/useAccounts";

const dateFormat = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Indian/Antananarivo" });
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });

function AssignRole({ account, open, onClose, onSuccess }: {
  account: Account;
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [selected, setSelected] = useState("");
  const { profile, roles } = useAdmin();
  const refreshAccounts = useRefreshAccounts();
  const mutation = useMutation({
    mutationFn: (role: string) => mockAccounts.assignRole(account.id, role, profile.id),
    onSuccess: async () => {
      await refreshAccounts();
      onSuccess();
    },
  });
  const available = roles.filter((role) => role.active && !account.roles.includes(role.code));
  const selection = available.find((role) => role.code === selected);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!mutation.isPending && selection) mutation.mutate(selection.code);
  }

  return <Dialog open={open} title="Attribuer un rôle"
    onClose={() => { if (!mutation.isPending) onClose(); }}>
    <form className="ui-form" onSubmit={submit}>
      <p>Compte de {accountName(account)}</p>
      {available.length > 0 ? <>
        <Select label="Rôle à attribuer" value={selected} onChange={(event) => setSelected(event.target.value)}
          helperText={selection?.description} required>
          <option value="" disabled>Choisir un rôle</option>
          {available.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
        </Select>
        {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
      </> : <Alert>Aucun rôle actif supplémentaire ne peut être attribué à ce compte.</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" disabled={mutation.isPending} onClick={onClose}>Annuler</Button>
        {available.length > 0 && <Button variant="secondary" type="submit" isLoading={mutation.isPending}>Confirmer l’attribution</Button>}
      </div>
    </form>
  </Dialog>;
}

function AccountDetail({ account, canManage }: { account: Account; canManage: boolean }) {
  const location = useLocation();
  const { canManageRoles, canReadSessions, canReadAudit } = useAdmin();
  const [assigning, setAssigning] = useState(false);
  const [roleNotice, setRoleNotice] = useState(false);
  const notice = roleNotice ? "Rôle attribué." : location.state?.notice;

  return <div className="ui-dashboard">
    <AccountHeading account={account} actions={canManage && <>
      <Link to={"/utilisateurs/" + account.id + "/modifier"} className="ui-button ui-button--secondary">
        <Pencil size={16} aria-hidden="true" /> Modifier le compte
      </Link>
      {canManageRoles && <Button variant="outline" onClick={() => { setRoleNotice(false); setAssigning(true); }}>
        <ShieldPlus size={18} aria-hidden="true" /> Attribuer un rôle
      </Button>}
    </>} />
    {typeof notice === "string" && <Alert tone="success">{notice}</Alert>}
    <div className="admin-account-detail-grid">
      <Panel title="Informations du compte">
        <dl className="admin-record-values">
          <div><dt>Identifiant</dt><dd>{account.id}</dd></div>
          <div><dt>Département ou faculté</dt><dd>{account.department}</dd></div>
          <div><dt>Téléphone</dt><dd>{account.phone || "Non renseigné"}</dd></div>
          <div><dt>Date de création</dt><dd>{dateFormat.format(new Date(account.createdAt))}</dd></div>
          <div><dt>Dernière connexion</dt><dd>{account.lastLogin ? dateTime.format(new Date(account.lastLogin)) : "Jamais"}</dd></div>
        </dl>
      </Panel>
      <Panel title="Sécurité et accès">
        <dl className="admin-record-values">
          <div><dt>Authentification à deux facteurs</dt><dd>
            <Badge variant={account.twoFactor ? "warning" : "default"}>{account.twoFactor ? "Activée" : "Désactivée"}</Badge>
          </dd></div>
          <div><dt>Rôles attribués</dt><dd><RoleBadges assigned={account.roles} /></dd></div>
          {account.invitationPrepared && <div><dt>Invitation</dt><dd>Préparée dans la simulation</dd></div>}
        </dl>
        {(canReadSessions || canReadAudit) && <div className="ui-inline">
          {canReadSessions && <Link to="sessions" className="ui-button ui-button--outline">Consulter les sessions</Link>}
          {canReadAudit && <Link to="activite" className="ui-button ui-button--outline">Consulter le journal d’activité</Link>}
        </div>}
      </Panel>
    </div>
    {assigning && canManageRoles && <AssignRole account={account} open onClose={() => setAssigning(false)}
      onSuccess={() => { setAssigning(false); setRoleNotice(true); }} />}
  </div>;
}

export function AccountDetailPage() {
  const { canManage } = useAdmin();
  return <AccountRecord>{(account) => <AccountDetail key={account.id} {...{ account, canManage }} />}</AccountRecord>;
}
