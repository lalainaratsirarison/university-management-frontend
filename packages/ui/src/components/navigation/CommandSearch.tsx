import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dialog } from "../feedback/Dialog";
import { SearchInput } from "../forms/SearchInput";
import type { NavigationItem } from "./PortalNavigation";

export interface SearchResult { id: string; group: string; label: string; detail?: string; to: string }

const plain = (value: string) => value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr");

export function CommandSearch({ open, onClose, sections, onSearch, placeholder }: {
  open: boolean;
  onClose: () => void;
  sections: readonly NavigationItem[];
  onSearch?: (query: string) => readonly SearchResult[];
  placeholder: string;
}) {
  return <Dialog title="Rechercher" open={open} onClose={onClose} className="ui-command">
    {open && <SearchPanel sections={sections} onSearch={onSearch} placeholder={placeholder} onClose={onClose} />}
  </Dialog>;
}

function SearchPanel({ sections, onSearch, placeholder, onClose }: Omit<Parameters<typeof CommandSearch>[0], "open">) {
  const [query, setQuery] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const prefix = useId();
  const navigate = useNavigate();
  const search = plain(query);
  let records: readonly SearchResult[] = [];
  let failed = false;
  if (onSearch && search.length > 1) {
    try { records = onSearch(query); } catch { failed = true; }
  }
  const results: SearchResult[] = [...records, ...sections.filter(({ label }) => plain(label).includes(search))
    .map(({ to, label }) => ({ id: to, group: "Rubriques", label, to }))];
  const groups = [...new Set(results.map(({ group }) => group))];

  function onKeyDown(event: KeyboardEvent) {
    const stops = [...panel.current?.querySelectorAll<HTMLElement>("input, a") ?? []];
    const index = stops.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const current = event.target instanceof HTMLInputElement ? 0 : index;
      stops[Math.max(0, Math.min(stops.length - 1, current + (event.key === "ArrowDown" ? 1 : -1)))]?.focus();
    } else if (event.key === "Enter" && event.target instanceof HTMLInputElement && search && results[0]) {
      event.preventDefault();
      navigate(results[0].to);
      onClose();
    }
  }

  return <div ref={panel} className="ui-stack" onKeyDown={onKeyDown}>
    <SearchInput label="Rechercher" placeholder={placeholder} value={query} data-autofocus autoComplete="off" onChange={(event) => setQuery(event.target.value)} />
    <div role="status" className="ui-muted">
      {failed && <p>Les dossiers n’ont pas pu être lus. Seules les rubriques sont proposées.</p>}
      {!failed && !results.length && <p>Aucun résultat. Vérifiez l’orthographe, ou essayez un matricule ou une rubrique.</p>}
    </div>
    <div className="ui-command-results">
      {groups.map((group, index) => <div key={group} role="group" aria-labelledby={prefix + index}>
        <strong id={prefix + index} className="ui-muted">{group}</strong>
        {results.filter((entry) => entry.group === group).map(({ id, label, detail, to }) => <Link key={id} to={to} onClick={onClose}>
          <span>{label}</span>{detail && <small className="ui-muted">{detail}</small>}
        </Link>)}
      </div>)}
    </div>
  </div>;
}
