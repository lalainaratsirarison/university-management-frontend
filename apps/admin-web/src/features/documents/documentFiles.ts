import { documentFormats, type DocumentFormat, type StoredFile } from "./documentModels";

const database = "inedit.admin.demo.document-files";
const storeName = "files";

function readBytes(file: Blob): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Impossible de lire le fichier."));
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.readAsArrayBuffer(file);
  });
}

const signatures: Record<DocumentFormat, number[]> = {
  "application/pdf": [37, 80, 68, 70, 45],
  "image/png": [137, 80, 78, 71, 13, 10, 26, 10],
  "image/jpeg": [255, 216, 255],
};

async function checksum(bytes: ArrayBuffer) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, "0")).join("");
}

export async function checkStoredFile(blob: Blob, expected: StoredFile) {
  return blob.size === expected.size && blob.type === expected.mime && await checksum(await readBytes(blob)) === expected.checksum;
}

export async function inspectFile(file: File, formats: DocumentFormat[], maxKiB: number): Promise<{ meta: StoredFile; blob: Blob }> {
  if (!Object.hasOwn(documentFormats, file.type) || !formats.includes(file.type as DocumentFormat) || !file.size || file.size > maxKiB * 1024) {
    throw new Error("Choisissez un fichier " + formats.map((value) => documentFormats[value]).join(", ") + " de " + maxKiB + " Kio maximum.");
  }
  const mime = file.type as DocumentFormat;
  const bytes = await readBytes(file);
  const view = new Uint8Array(bytes);
  if (!signatures[mime].every((value, index) => view[index] === value)) throw new Error("Le contenu du fichier ne correspond pas au format annoncé.");
  const name = file.name.trim().replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 160);
  if (!name) throw new Error("Le fichier doit avoir un nom.");
  return { meta: { name, mime, size: file.size, checksum: await checksum(bytes) }, blob: new Blob([bytes], { type: mime }) };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) { reject(new Error("Le stockage des fichiers est indisponible dans ce navigateur.")); return; }
    const request = indexedDB.open(database, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Impossible d’ouvrir le stockage local des documents."));
  });
}

async function transaction<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const request = operation(tx.objectStore(storeName));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(new Error("Impossible d’accéder au fichier dans le stockage local."));
    });
  } finally { db.close(); }
}

export const documentFiles = {
  put(id: string, blob: Blob) { return transaction("readwrite", (store) => store.add(blob, id)); },
  get(id: string) { return transaction<Blob | undefined>("readonly", (store) => store.get(id)); },
  remove(id: string) { return transaction("readwrite", (store) => store.delete(id)); },
  clear() { return transaction("readwrite", (store) => store.clear()); },
};
