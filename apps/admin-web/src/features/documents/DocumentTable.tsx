import { Link } from "react-router-dom";
import { Badge, DataTable, type Column } from "@university/ui";
import { studentDate } from "@university/mocks/students/models";
import { documentCategories, documentStatus, documentStatuses, type DocumentRecord } from "@university/mocks/documents/documentModels";

export function DocumentStatusBadge({ record }: { record: DocumentRecord }) {
  const status = documentStatus(record);
  return <Badge variant={status === "validated" || status === "published" ? "success" : status === "rejected" ? "danger" : status === "pending" || status === "expired" ? "warning" : "default"}>
    {documentStatuses[status]}
  </Badge>;
}

export function DocumentTable({ rows, caption = "Registre des documents", selected, onSelect }: {
  rows: DocumentRecord[]; caption?: string; selected?: string; onSelect?: (row: DocumentRecord) => void;
}) {
  const columns: Column<DocumentRecord>[] = [
    { id: "document", label: "Document", render: (row) => <div className="ui-item-copy"><Link to={"/documents/" + row.id}>{row.title}</Link>
      <small>{row.reference} · {row.typeName}{row.confidential ? " · Confidentiel" : ""}</small></div> },
    { id: "folder", label: "Dossier principal", render: ({ links }) => links.find(({ role }) => role === "owner")?.label ?? "—" },
    { id: "category", label: "Catégorie", render: ({ category }) => documentCategories[category] },
    { id: "version", label: "Dernière version", render: (row) => <div className="ui-item-copy"><strong>V{row.versions[0].number}</strong>
      <small>{studentDate.format(new Date(row.versions[0].uploadedAt))}</small></div> },
    { id: "status", label: "Statut", render: (row) => <DocumentStatusBadge record={row} /> },
  ];
  return <DataTable columns={columns} rows={rows} caption={caption} rowKey={({ id }) => id} selected={selected} onSelect={onSelect} />;
}
