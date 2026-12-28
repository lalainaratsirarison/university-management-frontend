import { useId, useState, type Key, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../actions/Button";
import { EmptyState } from "../feedback/EmptyState";

export interface Column<T> {
  id: string;
  label: string;
  render: (row: T) => ReactNode;
  compare?: (a: T, b: T) => number;
}
export function DataTable<T>({ caption, columns, rows, rowKey, pageSize = 10 }: {
  caption: string;
  columns: readonly Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => Key;
  pageSize?: number;
}) {
  const captionId = useId();
  const [sort, setSort] = useState<{ id: string; descending: boolean }>();
  const [page, setPage] = useState(0);
  const size = Math.max(1, Math.floor(pageSize) || 1);
  const lastPage = Math.max(0, Math.ceil(rows.length / size) - 1);
  const visiblePage = Math.min(page, lastPage);
  const compare = columns.find((column) => column.id === sort?.id)?.compare;
  const sorted = compare ? [...rows].sort((a, b) => compare(a, b) * (sort?.descending ? -1 : 1)) : rows;
  if (!rows.length) return <EmptyState title="Aucun résultat" description="Modifiez vos critères de recherche." />;
  return <>
    <div className="ui-table-scroll" tabIndex={0} role="region" aria-labelledby={captionId}>
      <table className="ui-table">
        <caption id={captionId} className="ui-visually-hidden">{caption}</caption>
        <thead><tr>{columns.map(({ id, label, compare: sortable }) => {
          const active = sort?.id === id;
          const Icon = sort?.descending ? ArrowDown : ArrowUp;
          return <th key={id} scope="col" aria-sort={active ? (sort.descending ? "descending" : "ascending") : undefined}>
            {sortable ? <button type="button" onClick={() => {
              setSort({ id, descending: active && !sort.descending });
              setPage(0);
            }}>{label}{active && <Icon size={14} aria-hidden="true" />}</button> : label}
          </th>;
        })}</tr></thead>
        <tbody>{sorted.slice(visiblePage * size, (visiblePage + 1) * size).map((row) => (
          <tr key={rowKey(row)}>{columns.map((column) => <td key={column.id}>{column.render(row)}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
    {lastPage > 0 && <nav aria-label="Pagination" className="ui-pagination">
      <Button variant="ghost" aria-label="Page précédente" disabled={visiblePage === 0} onClick={() => setPage(visiblePage - 1)}><ChevronLeft size={18} aria-hidden="true" /></Button>
      <span aria-live="polite">Page {visiblePage + 1} sur {lastPage + 1}</span>
      <Button variant="ghost" aria-label="Page suivante" disabled={visiblePage === lastPage} onClick={() => setPage(visiblePage + 1)}><ChevronRight size={18} aria-hidden="true" /></Button>
    </nav>}
  </>;
}
