import { Select } from "@university/ui";
import { relatedEntities } from "@university/mocks/documents/documentEntities";
import { entityTypes, linkRoles, type EntityType } from "@university/mocks/documents/documentModels";
import type { LinkInput } from "@university/mocks/documents/mockDocuments";

export function DocumentLinkFields({ value, onChange, allowed }: {
  value: LinkInput; onChange: (value: LinkInput) => void; allowed: EntityType[];
}) {
  const entities = allowed.includes(value.type) ? relatedEntities(value.type) : [];
  return <div className="admin-settings-fields">
    <Select label="Type de dossier" value={value.type} onChange={(event) =>
      onChange({ ...value, type: event.target.value as EntityType, id: "" })}>
      {allowed.map((type) => <option key={type} value={type}>{entityTypes[type]}</option>)}
    </Select>
    <Select label={value.role === "owner" ? "Dossier principal" : "Dossier associé"} value={value.id} onChange={(event) => onChange({ ...value, id: event.target.value })} required>
      <option value="">Choisir un dossier</option>
      {entities.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
    </Select>
    {value.role !== "owner" && <Select label="Rôle du lien" value={value.role} onChange={(event) =>
      onChange({ ...value, role: event.target.value as LinkInput["role"] })}>
      <option value="proof">{linkRoles.proof}</option><option value="source">{linkRoles.source}</option>
    </Select>}
  </div>;
}
