import { useId, useState, type ReactNode } from "react";

export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  return <span className="ui-tooltip" data-dismissed={dismissed}
    onPointerEnter={() => setDismissed(false)}
    onFocus={() => setDismissed(false)}
    onKeyDown={(event) => { if (event.key === "Escape") setDismissed(true); }}>
    <span aria-describedby={id} tabIndex={0}>{children}</span>
    <span id={id} role="tooltip">{text}</span>
  </span>;
}
