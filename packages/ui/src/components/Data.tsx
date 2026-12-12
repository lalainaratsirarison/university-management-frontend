import type { ReactNode } from "react";
import { cn } from "@university/utils";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

export function DataTable<T extends { id?: string }>({ columns, rows, empty }: {
  columns: Column<T>[];
  rows: T[];
  empty?: ReactNode;
}) {
  if (rows.length === 0 && empty) return <>{empty}</>;
  return (
    <div className="overflow-hidden rounded-lg bg-surface-container-lowest ambient-shadow">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-surface-container-low">
              {columns.map((col) => (
                <th key={col.key} scope="col" className={cn("px-5 py-3 font-label-sm text-on-surface-variant", col.className)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id ?? index} className="border-t border-outline-variant/30 hover:bg-surface-container-low/60">
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-5 py-3 font-body-sm text-on-surface", col.className)}>
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Pagination({ page, totalPages, onChange }: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-end gap-2">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className="h-9 rounded-full bg-surface-container px-4 font-label-sm text-on-surface disabled:opacity-40">Précédent</button>
      <span className="font-label-sm text-on-surface-variant">Page {page} / {Math.max(totalPages, 1)}</span>
      <button type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)} className="h-9 rounded-full bg-surface-container px-4 font-label-sm text-on-surface disabled:opacity-40">Suivant</button>
    </nav>
  );
}
