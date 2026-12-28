import { useState } from "react";
import { Download, History } from "lucide-react";
import { Badge, Button, Card, DataTable, EmptyState, SearchInput, type Column } from "@university/ui";
import { backupTypes, downloadManifest, formatStorage, operationDate, type Backup, type BackupType } from "@university/mocks/operations/models";

export function BackupHistory({ backups, onVerify }: { backups: readonly Backup[]; onVerify?: (backup: Backup) => void }) {
  const [filter, setFilter] = useState<BackupType | "">("");
  const [search, setSearch] = useState("");
  const matches = backups.filter((backup) => (!filter || backup.type === filter) && backup.id.includes(search.trim().toLowerCase()));
  const columns: Column<Backup>[] = [
    { id: "date", label: "Date", compare: (a, b) => a.at.localeCompare(b.at), render: (backup) =>
      <div className="ui-item-copy"><strong>{operationDate.format(new Date(backup.at))}</strong><small className="ui-muted">{backup.id}</small></div> },
    { id: "type", label: "Type", render: (backup) => <Badge>{backupTypes[backup.type]}</Badge> },
    { id: "size", label: "Taille", render: (backup) => formatStorage(backup.size) },
    { id: "status", label: "Statut", render: (backup) => backup.verifiedAt
      ? <Badge variant="success" title={operationDate.format(new Date(backup.verifiedAt))}>Restauration testée</Badge>
      : <Badge variant="warning">Succès</Badge> },
    { id: "actions", label: "Actions", render: (backup) => <div className="ui-inline">
      <Button variant="ghost" size="sm" aria-label={"Télécharger le manifeste " + backup.id} title="Télécharger le manifeste simulé"
        onClick={() => downloadManifest(backup)}><Download size={17} aria-hidden="true" /></Button>
      {onVerify && <Button variant="ghost" size="sm" aria-label={"Tester la restauration " + backup.id} title="Tester la restauration"
        onClick={() => onVerify(backup)}><History size={17} aria-hidden="true" /></Button>}
    </div> },
  ];
  return <Card className="ui-panel admin-configuration-list">
    <div className="ui-panel-header">
      <h2>Sauvegardes récentes</h2>
      <div className="ui-inline" role="group" aria-label="Filtrer par type de sauvegarde">
        <Button variant={filter ? "outline" : "primary"} aria-pressed={!filter} size="sm" onClick={() => setFilter("")}>Toutes</Button>
        <Button variant={filter === "full" ? "primary" : "outline"} aria-pressed={filter === "full"} size="sm" onClick={() => setFilter("full")}>Complètes</Button>
        <Button variant={filter === "incremental" ? "primary" : "outline"} aria-pressed={filter === "incremental"} size="sm" onClick={() => setFilter("incremental")}>Incrémentielles</Button>
      </div>
    </div>
    <SearchInput label="Rechercher une sauvegarde" placeholder="Identifiant de sauvegarde…" value={search} onChange={(event) => setSearch(event.target.value)} />
    {matches.length ? <DataTable key={filter + search} caption="Historique des sauvegardes" rows={matches} columns={columns}
      rowKey={(backup) => backup.id} pageSize={6} /> : <EmptyState title="Aucune sauvegarde trouvée" />}
  </Card>;
}
