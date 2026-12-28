import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Plus } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, Card, EmptyState, PageHeader, SearchInput, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { mockRoles } from "@university/mocks/roles/mockRoles";
import { normalizeSearch, type PermissionChange } from "@university/mocks/roles/models";
import { permissionGroups } from "@university/mocks/roles/permissions";
import { PermissionMatrix } from "../../features/roles/PermissionMatrix";
import { useRefreshRoles } from "@university/mocks/roles/useRoles";

export function PermissionsPage() {
  const { profile, roles, canManageRoles } = useAdmin();
  const refreshRoles = useRefreshRoles();
  const [params, setParams] = useSearchParams();
  const selectedRole = params.get("role") ?? "";
  const [group, setGroup] = useState("");
  const [search, setSearch] = useState("");
  const [changes, setChanges] = useState<PermissionChange[]>([]);
  const hasChanges = changes.length > 0;

  const save = useMutation({
    mutationFn: (updates: readonly PermissionChange[]) => mockRoles.applyPermissions(updates, profile.id),
    onSuccess: async () => {
      await refreshRoles();
      setChanges([]);
    },
  });

  useEffect(() => {
    if (!hasChanges) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasChanges]);

  const visibleRoles = selectedRole ? roles.filter((role) => role.code === selectedRole) : roles;
  const query = normalizeSearch(search);
  const groups = permissionGroups.filter(({ id }) => !group || group === id)
    .map((entry) => ({
      ...entry,
      permissions: entry.permissions.filter(({ code, label, description }) => normalizeSearch([code, label, description].join(" ")).includes(query)),
    })).filter(({ permissions }) => permissions.length > 0);

  function edit(change: PermissionChange) {
    if (!canManageRoles || save.isPending) return;
    const role = roles.find(({ code }) => code === change.roleCode);
    if (!role) return;
    save.reset();
    setChanges((current) => {
      const remaining = current.filter((entry) => entry.roleCode !== change.roleCode || entry.permission !== change.permission);
      return role.permissions.includes(change.permission) === change.enabled ? remaining : [...remaining, change];
    });
  }

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Administration", to: "/" }, { label: "Rôles", to: "/roles" }, { label: "Matrice des permissions" }]} />
    <PageHeader title="Matrice des permissions et rôles"
      description={canManageRoles ? "Configurez les droits par catégorie. Les changements s’appliquent à la démonstration après enregistrement." :
        "Consultez les droits associés à chaque rôle."}
      action={canManageRoles && <Link to="/roles/nouveau" className="ui-button ui-button--secondary">
        <Plus size={18} aria-hidden="true" /> Nouveau rôle
      </Link>} />
    <div className="admin-permissions-toolbar">
      <div className="ui-inline" role="group" aria-label="Catégorie de permissions">
        <Button variant={group ? "outline" : "secondary"} aria-pressed={!group} onClick={() => setGroup("")}>Tous les modules</Button>
        {permissionGroups.map(({ id, label }) => <Button key={id} variant={group === id ? "secondary" : "outline"}
          aria-pressed={group === id} onClick={() => setGroup(id)}>{label}</Button>)}
      </div>
      <div className="admin-role-filters">
        <SearchInput label="Rechercher une permission" placeholder="Nom, code ou description…" value={search}
          onChange={(event) => setSearch(event.target.value)} />
        <Select aria-label="Rôle affiché" value={selectedRole} onChange={(event) => {
          const role = event.target.value;
          setParams(role ? { role } : {}, { replace: true });
        }}>
          <option value="">Tous les rôles</option>
          {roles.map((role) => <option key={role.code} value={role.code}>{role.label}</option>)}
        </Select>
      </div>
    </div>
    <Card className="admin-account-table">
      {groups.length > 0 && visibleRoles.length > 0 ?
        <PermissionMatrix roles={visibleRoles} groups={groups} changes={changes} onChange={edit}
          readOnly={!canManageRoles} pending={save.isPending} /> :
        <EmptyState title="Aucune permission à afficher" description="Modifiez la catégorie, la recherche ou le rôle affiché."
          action={<Button variant="outline" onClick={() => { setGroup(""); setSearch(""); setParams({}, { replace: true }); }}>
            Réinitialiser les filtres
          </Button>} />}
      {canManageRoles && <footer className="admin-permissions-footer">
        <div className="ui-stack">
          <p className="ui-muted" role="status">{hasChanges ?
            changes.length + " droit" + (changes.length > 1 ? "s modifiés" : " modifié") + " · enregistrement en attente" :
            save.isSuccess ? "Permissions enregistrées." : "Toutes les permissions sont à jour."}</p>
          {save.error && <Alert tone="danger">{save.error.message}</Alert>}
        </div>
        <div className="ui-inline">
          {hasChanges && <Button variant="ghost" disabled={save.isPending} onClick={() => { setChanges([]); save.reset(); }}>
            Annuler les changements
          </Button>}
          <Button disabled={!hasChanges} isLoading={save.isPending} onClick={() => save.mutate(changes)}>
            <CheckCircle2 size={18} aria-hidden="true" /> Enregistrer les modifications
          </Button>
        </div>
      </footer>}
    </Card>
  </div>;
}
