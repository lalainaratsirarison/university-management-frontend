import { mockAudit } from "../audit/mockAudit";
import { isDay } from "../scheduling/scheduleModels";
import { relatedEntities } from "./documentEntities";
import { checkStoredFile, documentFiles, inspectFile } from "./documentFiles";
import { renderDocumentPdf } from "./documentPdf";
import { documentSources, type DocumentSource, type DocumentSourceAccess } from "./documentSources";
import { generatedTypeId, generatedTypes, initialTemplates } from "./documentTemplateFixtures";
import { generatedKinds, templateFields, type DocumentTemplate, type GeneratedKind, type RenderDocument, type TemplateFields } from "./templateModels";
import { documentCategories, documentFormats, entityTypes, linkRoles, mayReadDocument, type DocumentAccess,
  documentDay, type DocumentData, type DocumentLink, type DocumentRecord, type DocumentType, type DocumentTypeFields, type DocumentVersion, type EntityType } from "./documentModels";

const key = "inedit.admin.demo.documents.v1";
const time = () => new Date().toISOString();

const types: DocumentType[] = [
  { id: "PIECE-ID", code: "IDENTITE", name: "Pièce d’identité", category: "identity", formats: ["application/pdf", "image/png", "image/jpeg"],
    maxKiB: 2048, requiresValidation: true, requiresExpiry: false, confidential: true, official: false, active: true, revision: 1 },
  { id: "ATTESTATION", code: "ATTESTATION", name: "Attestation de scolarité", category: "academic", formats: ["application/pdf"],
    maxKiB: 4096, requiresValidation: true, requiresExpiry: false, confidential: false, official: true, active: true, revision: 1 },
  { id: "JUSTIFICATIF", code: "JUSTIFICATIF", name: "Justificatif administratif", category: "administrative", formats: ["application/pdf", "image/png", "image/jpeg"],
    maxKiB: 2048, requiresValidation: true, requiresExpiry: false, confidential: false, official: false, active: true, revision: 1 },
  { id: "FINANCIER", code: "PREUVE-PAIEMENT", name: "Justificatif de paiement", category: "financial", formats: ["application/pdf", "image/png", "image/jpeg"],
    maxKiB: 2048, requiresValidation: true, requiresExpiry: false, confidential: true, official: false, active: true, revision: 1 },
];

export interface LinkInput { type: EntityType; id: string; role: DocumentLink["role"] }
export interface DepositInput { title: string; description: string; typeId: string; expiry: string; links: LinkInput[] }
export interface GenerationInput { kind: GeneratedKind; sourceId: string; templateId: string; expiry: string }

function read(): DocumentData {
  const saved = localStorage.getItem(key);
  const data = saved ? JSON.parse(saved) as DocumentData : { documents: [], types: structuredClone(types), templates: initialTemplates(), nextNumber: 1 };
  return { ...data, types: [...data.types, ...generatedTypes().filter((type) => !data.types.some(({ id }) => id === type.id))],
    templates: data.templates ?? initialTemplates() };
}

function write(data: DocumentData) {
  localStorage.setItem(key, JSON.stringify(data));
}

function audit(actorId: string, target: string, detail: string) {
  mockAudit.record({ action: "DOCUMENT_UPDATED", actorId, outcome: "recorded", target, detail });
}

function note(record: DocumentRecord, actorId: string, label: string, detail: string) {
  record.history.unshift({ at: time(), actorId, label, detail });
  record.revision++;
}

function text(value: string, max: number, required = false) {
  const result = value.trim();
  if ((required && !result) || result.length > max) throw new Error("Vérifiez les champs requis et leur longueur.");
  return result;
}

function get(data: DocumentData, id: string, access: DocumentAccess, revision?: number) {
  const record = data.documents.find((item) => item.id === id && mayReadDocument(item, access));
  if (!record) throw new Error("Ce document est introuvable ou son accès est restreint.");
  if (revision !== undefined && record.revision !== revision) throw new Error("Le document a changé. Rechargez l’écran.");
  return record;
}

function policy(data: DocumentData, id: string, expiry: string, access: DocumentAccess) {
  const type = data.types.find((item) => item.id === id && item.active);
  if (!type || !access.read || (type.confidential && !access.confidential)) throw new Error("Choisissez un type de document actif et autorisé.");
  if ((type.requiresExpiry || expiry) && !isDay(expiry)) throw new Error("Renseignez une date d’expiration valide.");
  return type;
}

function link(input: LinkInput): DocumentLink {
  if (!Object.hasOwn(entityTypes, input.type) || !Object.hasOwn(linkRoles, input.role)) throw new Error("Ce type de lien est indisponible.");
  const entity = relatedEntities(input.type).find(({ id }) => id === input.id);
  if (!entity) throw new Error("Choisissez un dossier disponible.");
  return { ...entity, role: input.role };
}

function linksFor(inputs: LinkInput[]) {
  if (!inputs.length || inputs.filter(({ role }) => role === "owner").length !== 1
    || new Set(inputs.map(({ type, id }) => type + "|" + id)).size !== inputs.length) {
    throw new Error("Renseignez un dossier principal et des dossiers associés distincts.");
  }
  return inputs.map(link);
}

function versionFor(file: Awaited<ReturnType<typeof inspectFile>>, type: DocumentType, expiry: string, actorId: string, number: number): DocumentVersion {
  return { ...file.meta, id: crypto.randomUUID(), number, expiry, uploadedBy: actorId, uploadedAt: time(),
    status: type.requiresValidation ? "pending" : "validated" };
}

async function storeWithFile(data: DocumentData, version: DocumentVersion, blob: Blob, verify: (latest: DocumentData) => boolean) {
  await documentFiles.put(version.id, blob);
  try {
    if (!verify(read())) throw new Error("Le registre a changé pendant le dépôt. Réessayez.");
    write(data);
  } catch (failure) {
    await documentFiles.remove(version.id).catch(() => undefined);
    throw failure;
  }
}

function dataFingerprint(data: DocumentData) {
  return JSON.stringify(data);
}

function renderInput(template: DocumentTemplate, source: DocumentSource, day: string): RenderDocument {
  const replace = (value: string) => value.replace(/\{\{(?:titulaire|reference|date)\}\}/g, (token) =>
    token === "{{titulaire}}" ? source.holder : token === "{{reference}}" ? source.reference : day.split("-").reverse().join("/"));
  return { heading: replace(template.heading), introduction: replace(template.introduction), closing: replace(template.closing), lines: source.lines };
}

function generationPreview(data: DocumentData, input: GenerationInput, access: DocumentAccess, rights: DocumentSourceAccess, day: string) {
  const template = data.templates.find((item) => item.id === input.templateId && item.kind === input.kind && item.status === "active");
  const source = documentSources(input.kind, rights).find(({ id }) => id === input.sourceId);
  if (!template || !source) throw new Error("Choisissez un modèle actif et une source métier disponible.");
  const type = policy(data, generatedTypeId(input.kind), input.expiry, access);
  if (!type.formats.includes("application/pdf")) throw new Error("Autorisez le format PDF pour ce type de document.");
  if (input.expiry && input.expiry < day) throw new Error("Choisissez une date d’expiration à venir.");
  const generatedFrom = { kind: input.kind, sourceId: source.id, sourceRevision: source.revision, label: source.label, to: source.to,
    templateId: template.id, templateVersion: template.version, templateName: template.name, templateCode: template.code };
  const previous = data.documents.find((item) => item.generatedFrom?.templateId === template.id &&
    item.generatedFrom.sourceId === source.id && item.generatedFrom.sourceRevision === source.revision);
  return { template, source, type, content: renderInput(template, source, day), generatedFrom, previous };
}

export const mockDocuments = {
  types() { return read().types; },
  templates() { return read().templates; },
  list(access: DocumentAccess) { return read().documents.filter((item) => mayReadDocument(item, access)); },

  async reset() {
    if (globalThis.indexedDB) await documentFiles.clear();
    localStorage.removeItem(key);
  },

  saveType(input: DocumentTypeFields, actorId: string, previous?: DocumentType) {
    const data = read();
    const existing = previous && data.types.find((item) => item.id === previous.id && item.revision === previous.revision);
    if (previous && !existing) throw new Error("Le type de document a changé.");
    const code = existing?.code ?? input.code.trim().toUpperCase();
    if (!/^[A-Z0-9][A-Z0-9-]{0,23}$/.test(code) || data.types.some((item) => item.code === code && item.id !== existing?.id)) {
      throw new Error("Choisissez un code unique avec des lettres, chiffres ou tirets.");
    }
    const formats = [...new Set(input.formats)];
    if (!Object.hasOwn(documentCategories, input.category) || !formats.length || formats.some((value) => !Object.hasOwn(documentFormats, value))
      || !Number.isInteger(input.maxKiB) || input.maxKiB < 1 || input.maxKiB > 10240) {
      throw new Error("Choisissez des formats autorisés et une taille limite entre 1 et 10 240 Kio.");
    }
    const fields = { code, name: text(input.name, 100, true), category: input.category, formats, maxKiB: input.maxKiB,
      requiresValidation: input.requiresValidation, requiresExpiry: input.requiresExpiry, confidential: input.confidential, official: input.official };
    const next = existing ?? { ...fields, id: crypto.randomUUID(), revision: 0, active: true };
    Object.assign(next, fields);
    next.revision++;
    if (!existing) data.types.push(next);
    write(data);
    audit(actorId, next.code, existing ? "Type de document modifié" : "Type de document créé");
  },

  setTypeActive(id: string, revision: number, active: boolean, actorId: string) {
    const data = read();
    const type = data.types.find((item) => item.id === id && item.revision === revision);
    if (!type) throw new Error("Le type de document a changé.");
    type.active = active;
    type.revision++;
    write(data);
    audit(actorId, type.code, active ? "Type réactivé" : "Type désactivé");
  },

  saveTemplate(input: TemplateFields, actorId: string, current?: DocumentTemplate, base?: DocumentTemplate) {
    const data = read();
    const item = current && data.templates.find(({ id, revision }) => id === current.id && revision === current.revision);
    const original = base && data.templates.find(({ id, revision }) => id === base.id && revision === base.revision);
    if ((current && item?.status !== "draft") || (base && (!original || original.status === "draft"
      || data.templates.some((entry) => entry.code === original.code && entry.version > original.version)))) {
      throw new Error("Le modèle a changé ou une nouvelle version existe déjà.");
    }
    const code = item?.code ?? original?.code ?? input.code.trim().toUpperCase();
    if (!/^[A-Z0-9][A-Z0-9-]{0,31}$/.test(code) || (!item && !original && data.templates.some((entry) => entry.code === code))) {
      throw new Error("Renseignez un code de modèle unique composé de lettres, chiffres ou tirets.");
    }
    const kind = item?.kind ?? original?.kind ?? input.kind;
    if (!Object.hasOwn(generatedKinds, kind)) throw new Error("Choisissez un type de document généré.");
    const fields = { code, kind, name: text(input.name, 100, true), heading: text(input.heading, 140, true),
      introduction: text(input.introduction, 600), closing: text(input.closing, 600) };
    for (const value of [fields.heading, fields.introduction, fields.closing]) {
      const clean = templateFields.reduce((result, token) => result.replaceAll(token, ""), value);
      if (/[{}]/.test(clean)) throw new Error("Utilisez uniquement les champs personnalisables indiqués dans le formulaire.");
    }
    const next = item ?? { ...fields, id: crypto.randomUUID(), version: (original?.version ?? 0) + 1,
      revision: 0, status: "draft" as const, actorId, createdAt: time() };
    Object.assign(next, fields);
    next.revision++;
    if (!item) data.templates.push(next);
    write(data);
    audit(actorId, next.code, "Brouillon du modèle · V" + next.version);
    return next;
  },

  activateTemplate(id: string, revision: number, actorId: string) {
    const data = read();
    const current = data.templates.find((item) => item.id === id && item.revision === revision && item.status === "draft");
    if (!current) throw new Error("Seule une version en brouillon peut être activée.");
    for (const item of data.templates.filter((template) => template.kind === current.kind && template.status === "active")) {
      item.status = "archived";
      item.revision++;
    }
    current.status = "active";
    current.revision++;
    write(data);
    audit(actorId, current.code, "Modèle activé · V" + current.version);
  },

  prepare(input: GenerationInput, access: DocumentAccess, rights: DocumentSourceAccess) {
    const { previous, ...preview } = generationPreview(read(), input, access, rights, documentDay());
    return { ...preview, existing: previous && mayReadDocument(previous, access) ? previous.id : undefined, duplicate: Boolean(previous) };
  },

  async generate(input: GenerationInput, expected: { sourceRevision: string; templateRevision: number; typeRevision: number },
    actorId: string, access: DocumentAccess, rights: DocumentSourceAccess) {
    const data = read();
    const before = dataFingerprint(data);
    const day = documentDay();
    const { template, source, content, type, generatedFrom, previous } = generationPreview(data, input, access, rights, day);
    if (previous) throw new Error("Ce document a déjà été généré pour cette source et cette version de modèle.");
    if (source.revision !== expected.sourceRevision || template.revision !== expected.templateRevision || type.revision !== expected.typeRevision) {
      throw new Error("La source ou le modèle a changé. Actualisez l’aperçu.");
    }
    const reference = "DOC-" + String(data.nextNumber++).padStart(5, "0");
    const bytes = renderDocumentPdf(content);
    const pdf = new File([new Uint8Array(bytes)], reference + ".pdf", { type: "application/pdf" });
    const inspection = await inspectFile(pdf, type.formats, type.maxKiB);
    const version = versionFor(inspection, type, input.expiry, actorId, 1);
    version.status = "generated";
    const record: DocumentRecord = { id: crypto.randomUUID(), revision: 0, reference, title: generatedKinds[input.kind] + " · " + source.label,
      description: "", typeId: type.id, typeName: type.name, category: type.category, confidential: type.confidential, official: true,
      links: linksFor(source.links), versions: [version], history: [], generatedFrom };
    note(record, actorId, "PDF généré", template.code + " · V" + template.version);
    data.documents.unshift(record);
    await storeWithFile(data, version, inspection.blob, (latest) => dataFingerprint(latest) === before
      && documentSources(input.kind, rights).some((item) => item.id === source.id && item.revision === source.revision));
    audit(actorId, reference, "PDF généré · " + template.code + " · V" + template.version);
    return record;
  },

  publish(id: string, revision: number, actorId: string, access: DocumentAccess, rights: DocumentSourceAccess) {
    const data = read();
    const record = get(data, id, access, revision);
    const current = record.versions[0];
    const source = record.generatedFrom;
    if (!source || record.archived || current.status !== "validated" || (current.expiry && current.expiry < documentDay())) {
      throw new Error("La publication exige un document généré, validé et en cours de validité.");
    }
    if (!documentSources(source.kind, rights).some((item) => item.id === source.sourceId && item.revision === source.sourceRevision)) {
      throw new Error("La source métier a changé. Générez un document à partir de son état actuel.");
    }
    current.status = "published";
    note(record, actorId, "Document publié", "V" + current.number);
    write(data);
    audit(actorId, record.reference, "Document publié");
  },

  async deposit(input: DepositInput, file: File, actorId: string, access: DocumentAccess) {
    const initialType = policy(read(), input.typeId, input.expiry, access);
    if (initialType.generationOnly) throw new Error("Ce type de document doit être généré depuis sa source métier.");
    const inspection = await inspectFile(file, initialType.formats, initialType.maxKiB);
    const data = read();
    const before = dataFingerprint(data);
    const type = policy(data, input.typeId, input.expiry, access);
    if (initialType.revision !== type.revision) throw new Error("Les règles du type ont changé. Vérifiez le fichier avant de le redéposer.");
    const version = versionFor(inspection, type, input.expiry, actorId, 1);
    const record: DocumentRecord = { id: crypto.randomUUID(), reference: "DOC-" + String(data.nextNumber++).padStart(5, "0"),
      revision: 0, title: text(input.title, 140, true), description: text(input.description, 800), typeId: type.id, typeName: type.name,
      category: type.category, confidential: type.confidential, official: type.official, links: linksFor(input.links), versions: [version], history: [] };
    note(record, actorId, "Document déposé", version.name);
    data.documents.unshift(record);
    await storeWithFile(data, version, inspection.blob, (latest) => dataFingerprint(latest) === before);
    audit(actorId, record.reference, "Document déposé · V1");
    return record;
  },

  async newVersion(id: string, revision: number, file: File, expiry: string, reason: string, actorId: string, access: DocumentAccess) {
    const initial = read();
    const entry = get(initial, id, access, revision);
    if (entry.archived) throw new Error("Les versions d’un document archivé sont en consultation.");
    if (entry.generatedFrom) throw new Error("Générez la pièce à partir de ses données métier pour la remplacer.");
    if (entry.official && entry.versions.some(({ status }) => status === "validated")) throw new Error("Déposez un nouveau document pour remplacer une pièce officielle validée.");
    const initialType = policy(initial, entry.typeId, expiry, access);
    const inspection = await inspectFile(file, initialType.formats, initialType.maxKiB);
    const data = read();
    const before = dataFingerprint(data);
    const record = get(data, id, access, revision);
    const type = policy(data, record.typeId, expiry, access);
    if (initialType.revision !== type.revision) throw new Error("Les règles du type ont changé. Vérifiez le fichier avant de le redéposer.");
    if (record.versions.some(({ checksum }) => checksum === inspection.meta.checksum)) throw new Error("Ce fichier est déjà présent dans l’historique.");
    const version = versionFor(inspection, type, expiry, actorId, record.versions[0].number + 1);
    record.confidential ||= type.confidential;
    record.official ||= type.official;
    record.versions.unshift(version);
    note(record, actorId, "Version " + version.number + " déposée", text(reason, 250, true));
    await storeWithFile(data, version, inspection.blob, (latest) => dataFingerprint(latest) === before);
    audit(actorId, record.reference, "Nouvelle version · V" + version.number);
    return record;
  },

  review(id: string, revision: number, status: "validated" | "rejected", reason: string, actorId: string, access: DocumentAccess) {
    const data = read();
    const record = get(data, id, access, revision);
    const version = record.versions[0];
    if (record.archived || (version.status !== "pending" && version.status !== "generated")
      || (status !== "validated" && status !== "rejected")) throw new Error("Cette version n’est plus à vérifier.");
    const detail = text(reason, 250, status === "rejected");
    version.status = status;
    version.decision = { actorId, reason: detail, at: time() };
    note(record, actorId, status === "validated" ? "Version validée" : "Version rejetée", "V" + version.number + (detail ? " · " + detail : ""));
    write(data);
    audit(actorId, record.reference, record.history[0].label + " · " + record.history[0].detail);
    return record;
  },

  addLink(id: string, revision: number, input: LinkInput, actorId: string, access: DocumentAccess) {
    const data = read();
    const record = get(data, id, access, revision);
    if (record.archived || input.role === "owner" || record.links.some((item) => item.type === input.type && item.id === input.id)) {
      throw new Error("Ce document est archivé ou ce lien existe déjà.");
    }
    const related = link(input);
    record.links.push(related);
    note(record, actorId, "Dossier associé", related.label);
    write(data);
    audit(actorId, record.reference, "Dossier associé · " + entityTypes[related.type]);
    return record;
  },

  archive(id: string, revision: number, reason: string, actorId: string, access: DocumentAccess) {
    const data = read();
    const record = get(data, id, access, revision);
    if (record.archived) throw new Error("Ce document est déjà archivé.");
    const detail = text(reason, 250, true);
    record.archived = { actorId, reason: detail, at: time() };
    note(record, actorId, "Document archivé", detail);
    write(data);
    audit(actorId, record.reference, "Document archivé · " + detail);
    return record;
  },

  async file(id: string, versionId: string, actorId: string, access: DocumentAccess, action: "Aperçu" | "Téléchargement") {
    const record = get(read(), id, access);
    const version = record.versions.find((item) => item.id === versionId);
    if (!version) throw new Error("Version introuvable.");
    const blob = await documentFiles.get(version.id);
    if (!blob || !await checkStoredFile(blob, version)) throw new Error("Le fichier local est introuvable ou son intégrité ne correspond plus à cette version.");
    get(read(), id, access);
    audit(actorId, record.reference, action + " · V" + version.number);
    return { blob, version };
  },
};
