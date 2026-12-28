import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Ban, Laptop, Power, ShieldAlert, Smartphone } from "lucide-react";
import { Alert, Avatar, Badge, Button, Card, DataTable, Dialog, EmptyState, Metric, PageHeader, SearchInput, Select, Skeleton, type BadgeProps, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { accountName } from "@university/mocks/accounts/models";
import { useRefreshAudit } from "@university/mocks/audit/useAudit";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdminSession } from "./AdminSessionProvider";
import { mockSessions } from "@university/mocks/session/mockSessions";
import { isOpenSession, sessionLabels, sessionStatus, type SessionStatus, type UserSession } from "@university/mocks/session/sessionModels";
import { useRefreshSessions, useSessions } from "@university/mocks/session/useSessions";

const tones: Record<SessionStatus, BadgeProps["variant"]> = {
  active: "success", idle: "default", flagged: "danger", expired: "default", revoked: "danger", closed: "default",
};
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Indian/Antananarivo" });

interface Target {
  ids: string[];
  label: string;
}

export function SessionDirectory({ title, description, accountId, canRevoke }: {
  title: string;
  description: string;
  accountId?: string;
  canRevoke: boolean;
}) {
  const { accounts, roles } = useAdmin();
  const { session: current } = useAdminSession();
  const sessions = useSessions();
  const refreshSessions = useRefreshSessions();
  const refreshAudit = useRefreshAudit();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [device, setDevice] = useState("");
  const [status, setStatus] = useState("");
  const [target, setTarget] = useState<Target>();
  const [notice, setNotice] = useState("");
  const mutation = useMutation({
    mutationFn: (ids: readonly string[]) => {
      if (!current || !canRevoke) throw new Error("La révocation n’est pas autorisée.");
      return mockSessions.revoke(ids, current, accountId);
    },
    onSuccess: async (count) => {
      await Promise.all([refreshSessions(), refreshAudit()]);
      setTarget(undefined);
      setNotice(count === 1 ? "Session révoquée." : count > 1 ? count + " sessions révoquées." : "Les sessions sélectionnées sont déjà closes.");
    },
  });

  const records = (sessions.data ?? []).filter((entry) => !accountId || entry.accountId === accountId);
  const accountById = new Map(accounts.map((account) => [account.id, account]));
  const open = records.filter((entry) => isOpenSession(entry));
  const others = open.filter((entry) => entry.id !== current?.id);
  const matches = records.filter((entry) => {
    const account = accountById.get(entry.accountId);
    const roleNames = (account?.roles ?? []).map((code) => roles.find((entry) => entry.code === code)?.label ?? code);
    const searchable = normalizeSearch([account && accountName(account), account?.email, entry.browser, entry.ip, entry.location, ...roleNames].join(" "));
    return searchable.includes(normalizeSearch(query)) && (!role || account?.roles.includes(role))
      && (!device || entry.device === device) && (!status || sessionStatus(entry) === status);
  });

  function confirm(target: Target) {
    setNotice("");
    mutation.reset();
    setTarget(target);
  }

  function sessionAccountName(id: string) {
    const account = accountById.get(id);
    return account ? accountName(account) : id;
  }

  const columns: Column<UserSession>[] = [
    {
      id: "account", label: "Utilisateur", render: (session) => {
        const account = accountById.get(session.accountId);
        const name = sessionAccountName(session.accountId);
        return <div className="admin-account-person"><Avatar name={name} /><div>
          <strong>{name}</strong>{account && <small className="ui-muted">{account.department}</small>}
        </div></div>;
      },
    },
    { id: "device", label: "Appareil et navigateur", render: (session) => <div className="ui-inline">
      {session.device === "Mobile" ? <Smartphone size={18} aria-hidden="true" /> : <Laptop size={18} aria-hidden="true" />}
      <div><strong>{session.browser}</strong><small className="admin-security-secondary ui-muted">{session.device}</small></div>
    </div> },
    { id: "origin", label: "IP et localisation", render: (session) => <>
      <span>{session.ip}</span><small className="admin-security-secondary ui-muted">{session.location}</small>
    </> },
    { id: "activity", label: "Dernière activité", compare: (a, b) => a.lastActivityAt.localeCompare(b.lastActivityAt),
      render: (session) => dateTime.format(new Date(session.lastActivityAt)) },
    { id: "status", label: "Statut", render: (session) => {
      const state = sessionStatus(session);
      return <div className="ui-inline"><Badge variant={tones[state]}>{sessionLabels[state]}</Badge>
        {session.id === current?.id && <Badge variant="warning">Cette session</Badge>}</div>;
    } },
  ];
  if (canRevoke) columns.push({
    id: "action", label: "Action", render: (session) => isOpenSession(session) && session.id !== current?.id
      ? <Button variant={session.flagged ? "danger" : "outline"} size="sm"
          aria-label={"Révoquer la session " + session.browser + " de " + sessionAccountName(session.accountId)}
          onClick={() => confirm({ ids: [session.id], label: session.browser })}><Ban size={16} aria-hidden="true" /> Révoquer</Button>
      : <span className="ui-muted">—</span>,
  });

  return <div className="ui-dashboard">
    <PageHeader title={title} description={description} action={canRevoke && <Button variant="secondary" disabled={others.length === 0}
      onClick={() => confirm({ ids: others.map(({ id }) => id), label: accountId ? "Autres sessions du compte" : "Sessions ouvertes de tous les comptes" })}>
      <Power size={18} aria-hidden="true" /> {accountId ? "Révoquer les autres sessions" : "Révoquer les sessions ouvertes"}
    </Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    {sessions.isPending ? <Card className="ui-panel"><Skeleton label="Chargement des sessions" /></Card> :
      sessions.isError ? <Alert tone="danger">Impossible de charger les sessions.
        <Button variant="ghost" onClick={() => { void sessions.refetch(); }}>Réessayer</Button>
      </Alert> : <>
        <section className="ui-metrics admin-session-metrics" aria-label="Indicateurs des sessions">
          <Metric label="Sessions ouvertes" value={String(open.length)} icon={Laptop} />
          <Metric label="Appareils mobiles" value={String(open.filter((entry) => entry.device === "Mobile").length)} tone="coral" icon={Smartphone} />
          <Metric label="Alertes de connexion" value={String(open.filter((entry) => entry.flagged).length)} tone="danger" icon={ShieldAlert} />
        </section>
        <Card className="admin-account-filters admin-session-filters" data-scoped={Boolean(accountId)}>
          <SearchInput label="Rechercher une session" placeholder="Utilisateur, appareil, adresse IP…" value={query}
            onChange={(event) => setQuery(event.target.value)} />
          {!accountId && <Select aria-label="Filtrer les sessions par rôle" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">Tous les rôles</option>
            {roles.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </Select>}
          <Select aria-label="Filtrer les sessions par appareil" value={device} onChange={(event) => setDevice(event.target.value)}>
            <option value="">Tous les appareils</option><option>Ordinateur</option><option>Mobile</option>
          </Select>
          <Select aria-label="Filtrer les sessions par statut" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Tous les statuts</option>
            {Object.entries(sessionLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </Select>
        </Card>
        <Card className="admin-account-table">
          <div className="admin-security-table-heading"><h2>Sessions</h2><Badge>{matches.length} sur {records.length}</Badge></div>
          {matches.length ? <DataTable key={[query, role, device, status].join("|")} caption="Sessions utilisateur"
            columns={columns} rows={matches} rowKey={(entry) => entry.id} pageSize={8} /> :
            <EmptyState title="Aucune session trouvée" description="Modifiez les filtres ou choisissez un autre compte." />}
        </Card>
      </>}
    <Dialog open={Boolean(target)} title="Confirmer la révocation"
      onClose={() => { if (!mutation.isPending) setTarget(undefined); }}>
      {target && <div className="ui-stack">
        <p>{target.label} · {target.ids.length} session{target.ids.length > 1 ? "s" : ""} sélectionnée{target.ids.length > 1 ? "s" : ""}.</p>
        <p>La session actuelle reste ouverte.</p>
        {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" onClick={() => setTarget(undefined)} disabled={mutation.isPending}>Annuler</Button>
          <Button variant="danger" isLoading={mutation.isPending} onClick={() => mutation.mutate(target.ids)}>Confirmer la révocation</Button>
        </div>
      </div>}
    </Dialog>
  </div>;
}
