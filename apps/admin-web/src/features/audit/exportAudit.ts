import { downloadCsv } from "../import/downloadCsv";

export function downloadAudit(rows: readonly (readonly string[])[]) {
  downloadCsv("audit-universite.csv", rows);
}
