import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Cloud, HardDrive, Plus, RefreshCw, Trash2, UserMinus } from "lucide-react";
import { Alert, Badge, Button, Card, Dialog, PageHeader, Panel, Progress, Select, Textarea, Toggle } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { BackupHistory } from "./BackupHistory";
import { backupTypes, capacity, cleanupLabels, formatStorage, operationDate, usedStorage, type Backup, type BackupType, type CleanupKind, type OperationsState } from "@university/mocks/operations/models";
import { mockOperations, operationsKey } from "@university/mocks/operations/mockOperations";

type MaintenanceAction = { kind: "backup" } | { kind: "restore"; backup: Backup }
  | { kind: "mode"; enabled: boolean } | { kind: "clean"; target: CleanupKind };

const cleanupTools = [
  { target: "cache", name: "Vider le cache système", icon: RefreshCw, button: "Vider" },
  { target: "sessions", name: "Purger les sessions expirées", icon: UserMinus, button: "Purger" },
  { target: "temporary", name: "Nettoyer les fichiers temporaires", icon: Trash2, button: "Nettoyer" },
] as const;

export function MaintenanceDashboard({ state }: { state: OperationsState }) {
  const { profile, canManageMaintenance } = useAdmin();
  const client = useQueryClient();
  const [action, setAction] = useState<MaintenanceAction>();
  const [notice, setNotice] = useState("");
  const mutation = useMutation({
    mutationFn: async (fields: FormData) => {
      if (!action || !canManageMaintenance) throw new Error("Vous ne disposez pas du droit requis.");
      switch (action.kind) {
        case "backup": {
          const backup = await mockOperations.createBackup(fields.get("type") as BackupType, profile.id);
          return "Sauvegarde simulée créée : " + backup.id + ".";
        }
        case "restore":
          await mockOperations.verifyRestore(action.backup.id, profile.id);
          return "Test de restauration simulé réussi.";
        case "mode":
          await mockOperations.setMaintenance(action.enabled, String(fields.get("message") ?? ""), profile.id);
          return action.enabled ? "Mode maintenance simulé activé." : "Mode maintenance simulé désactivé.";
        case "clean": {
          const count = await mockOperations.clean(action.target, profile.id);
          return action.target === "sessions"
            ? count + " sessions expirées simulées purgées."
            : formatStorage(count) + " libérés dans la simulation.";
        }
      }
    },
    onSuccess: async (message) => {
      await client.invalidateQueries({ queryKey: operationsKey });
      setAction(undefined);
      setNotice(message);
    },
  });

  const used = usedStorage(state);
  const latest = state.backups[0];
  const mode = state.maintenance;
  const title = action?.kind === "backup" ? "Créer une sauvegarde"
    : action?.kind === "restore" ? "Tester la restauration"
    : action?.kind === "mode" ? (action.enabled ? "Activer le mode maintenance ?" : "Désactiver le mode maintenance ?")
    : action?.kind === "clean" ? cleanupLabels[action.target] : "";
  const confirmLabel = action?.kind === "backup" ? "Créer la sauvegarde simulée"
    : action?.kind === "restore" ? "Lancer le test de restauration"
    : action?.kind === "mode" ? (action.enabled ? "Activer" : "Désactiver") : "Confirmer le nettoyage";

  function open(next: MaintenanceAction) {
    mutation.reset();
    setNotice("");
    setAction(next);
  }
  function close() {
    if (!mutation.isPending) setAction(undefined);
  }

  return <div className="ui-dashboard">
    <PageHeader title="Maintenance et sauvegardes" description="Consultez les points de restauration et simulez les opérations de maintenance du portail."
      action={canManageMaintenance && <Button variant="secondary" onClick={() => open({ kind: "backup" })}>
        <Plus size={18} aria-hidden="true" /> Créer une sauvegarde
      </Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs de maintenance">
      <Card tone="ink" className="ui-panel">
        <div className="ui-panel-header"><h2>Espace utilisé</h2><HardDrive size={21} aria-hidden="true" /></div>
        <strong className="admin-operations-value">{formatStorage(used)} / {formatStorage(capacity)}</strong>
        <Progress label="Occupation du stockage simulé" value={used / capacity * 100} />
        <small>{formatStorage(capacity - used)} disponibles</small>
      </Card>
      <Card className="ui-panel">
        <div className="ui-panel-header"><h2>Dernière sauvegarde</h2><Cloud size={21} aria-hidden="true" /></div>
        {latest ? <>
          <strong className="admin-operations-value">{operationDate.format(new Date(latest.at))}</strong>
          <div><Badge variant="warning">{backupTypes[latest.type]} · {formatStorage(latest.size)}</Badge></div>
        </> : <p>Aucune sauvegarde disponible.</p>}
      </Card>
      <Card className="ui-panel">
        <div className="ui-panel-header"><h2>Mode maintenance</h2>
          {canManageMaintenance && <Toggle aria-label="Mode maintenance" checked={mode.enabled}
            onChange={(event) => open({ kind: "mode", enabled: event.target.checked })} />}
        </div>
        <strong className="admin-operations-value">{mode.enabled ? "Activé" : "Désactivé"}</strong>
        <p className="ui-muted">{mode.enabled ? mode.message : "Le mode maintenance est désactivé dans la démonstration."}</p>
      </Card>
    </section>
    <div className="admin-operations-grid">
      <BackupHistory backups={state.backups} onVerify={canManageMaintenance ? (backup) => open({ kind: "restore", backup }) : undefined} />
      <Panel title="Outils de nettoyage">
        <ul className="ui-item-list admin-cleanup-list">
          {cleanupTools.map(({ target, name, icon: Icon, button }) => {
            const amount = state.cleanup[target];
            return <li key={target}>
              <span className="admin-configuration-icon"><Icon size={18} aria-hidden="true" /></span>
              <div className="ui-item-copy"><strong>{name}</strong>
                <small className="ui-muted">{target === "sessions" ? amount + " sessions expirées" : formatStorage(amount)}</small>
              </div>
              {canManageMaintenance && <Button variant="outline" size="sm" disabled={amount === 0}
                aria-label={name} onClick={() => open({ kind: "clean", target })}>{button}</Button>}
            </li>;
          })}
        </ul>
      </Panel>
    </div>
    <Dialog title={title} open={Boolean(action)} onClose={close}>
      {action && <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        if (!mutation.isPending) mutation.mutate(new FormData(event.currentTarget));
      }}>
        {action.kind === "backup" && <Select name="type" label="Type de sauvegarde" defaultValue="incremental" disabled={mutation.isPending}>
          <option value="full">Complète</option><option value="incremental">Incrémentielle</option>
        </Select>}
        {action.kind === "restore" && <p>Vérifier le point de restauration <strong>{action.backup.id}</strong> dans la simulation.</p>}
        {action.kind === "mode" && action.enabled && <Textarea name="message" label="Message de maintenance"
          defaultValue={mode.message} maxLength={240} required disabled={mutation.isPending} rows={3} />}
        {action.kind === "mode" && !action.enabled && <p>Le message de maintenance sera masqué sur cet écran.</p>}
        {action.kind === "clean" && <p>Confirmez le nettoyage de cette ressource dans la démonstration.</p>}
        {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={mutation.isPending} onClick={close}>Annuler</Button>
          <Button variant="secondary" type="submit" isLoading={mutation.isPending}>{confirmLabel}</Button>
        </div>
      </form>}
    </Dialog>
  </div>;
}
