import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { TariffEditor } from "../../features/finance/TariffEditor";
import { financeStatuses, formatMoney, frequencies, type Tariff } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

type Action = { kind: "new"; tariff?: Tariff } | { kind: "edit" | "revise" | "active" | "archived"; tariff: Tariff };

export function TariffsPage() {
  const { profile, canConfigureFinance, canManageCharges } = useAdmin();
  const [action, setAction] = useState<Action>();
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const { tariffs } = mockFinance.list();
  const rows = tariffs.filter((row) => (!year || row.year === year) && (!status || row.status === status)
    && normalizeSearch([row.label, row.code, row.feeLabel, row.program].join(" ")).includes(normalizeSearch(query)));
  const columns: Column<Tariff>[] = [
    { id: "tariff", label: "Tarif", render: (row) => <div className="ui-item-copy"><strong>{row.label}</strong><small>{row.code} · V{row.version} · {row.feeLabel}</small></div> },
    { id: "scope", label: "Contexte", render: (row) => <div className="ui-item-copy"><strong>{row.program}</strong><small>{row.year} · {row.levelLabel}</small></div> },
    { id: "amount", label: "Montant", render: (row) => <div className="ui-item-copy"><strong>{formatMoney(row.amountMinor, row.currency)}</strong><small>{frequencies[row.frequency]}</small></div> },
    { id: "dates", label: "Période d’application", render: (row) => <div className="ui-item-copy"><strong>{academicDate(row.start)} – {academicDate(row.end)}</strong>
      {row.supersededFrom && <small>Remplacé à partir du {academicDate(row.supersededFrom)}</small>}</div> },
    { id: "status", label: "Statut", render: ({ status: value }) => <Badge variant={value === "active" ? "success" : "default"}>{financeStatuses[value]}</Badge> },
  ];
  if (canConfigureFinance || canManageCharges) columns.push({ id: "action", label: "Actions", render: (tariff) => <div className="ui-inline">
    {canConfigureFinance && tariff.status === "draft" && <>
      <Button size="sm" variant="outline" onClick={() => setAction({ kind: "edit", tariff })}>Modifier</Button>
      <Button size="sm" onClick={() => setAction({ kind: "active", tariff })}>Activer</Button>
    </>}
    {canConfigureFinance && tariff.status !== "draft" && !tariffs.some((row) => row.code === tariff.code && row.version > tariff.version) &&
      <Button size="sm" variant="outline" onClick={() => setAction({ kind: "revise", tariff })}>Nouvelle version</Button>}
    {canConfigureFinance && tariff.status !== "archived" && <Button size="sm" variant="ghost" onClick={() => setAction({ kind: "archived", tariff })}>Archiver</Button>}
    {canManageCharges && tariff.status === "active" && <Link className="ui-button ui-button--outline ui-button--sm"
      to={"/finance/charges?tarif=" + tariff.id}>Générer des charges</Link>}
  </div> });
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Tarifs" }]} />
    <PageHeader title="Tarifs" description="Définissez les montants par année universitaire, formation et niveau."
      action={canConfigureFinance && <Button onClick={() => setAction({ kind: "new" })}>Nouveau tarif</Button>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Tarifs et versions">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un tarif" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
          <option value="">Toutes les années</option>
          {[...new Set(tariffs.map((row) => row.year))].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {(["draft", "active", "archived"] as const).map((value) => <option key={value} value={value}>{financeStatuses[value]}</option>)}
        </Select>
      </div>
      <DataTable key={[query, year, status].join("|")} caption="Tarifs et versions" columns={columns} rows={rows} rowKey={({ id }) => id} />
    </Panel>
    {action && (action.kind === "new" || action.kind === "edit" || action.kind === "revise") &&
      <TariffEditor current={action.kind === "edit" ? action.tariff : undefined} source={action.kind === "revise" ? action.tariff : undefined}
        actorId={profile.id} onClose={() => setAction(undefined)} onSave={() => setMessage("Brouillon du tarif enregistré.")} />}
    {action && (action.kind === "active" || action.kind === "archived") &&
      <AdminFormDialog title={action.kind === "active" ? "Activer le tarif" : "Archiver le tarif"} submit="Confirmer" onClose={() => setAction(undefined)}
        onSave={() => {
          mockFinance.transitionTariff(action.tariff.id, action.tariff.revision, action.kind as "active" | "archived", profile.id);
          setMessage(action.kind === "active" ? "Tarif activé." : "Tarif archivé.");
        }}>
        <p>{action.tariff.label} · V{action.tariff.version}. Les charges déjà générées conservent leur montant d’origine.</p>
      </AdminFormDialog>}
  </div>;
}
