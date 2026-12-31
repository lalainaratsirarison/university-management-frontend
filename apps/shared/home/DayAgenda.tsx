import { Fragment, type ReactNode } from "react";
import { Badge } from "@university/ui";

export interface HomeSession {
  id: string; title: string; detail: string; date: string; start: string; end: string; cancelled: boolean; moved?: boolean;
  action?: ReactNode;
}

/** Séances d’une journée, avec l’heure actuelle à sa place. */
export function DayAgenda({ sessions, clock }: { sessions: readonly HomeSession[]; clock: string }) {
  const next = sessions.findIndex(({ start }) => start > clock);
  const position = next < 0 ? sessions.length : next;
  const now = <li className="home-now"><span aria-hidden="true">{clock}</span><i aria-hidden="true" /><span className="ui-visually-hidden">Maintenant, {clock}</span></li>;
  return <ol className="home-day">
    {sessions.map(({ id, title, detail, start, end, cancelled, moved, action }, index) => <Fragment key={id}>
      {index === position && now}
      <li data-state={end <= clock ? "past" : start <= clock && !cancelled ? "current" : "later"}>
        <time>{start}<small>{end}</small></time>
        <div>
          <span className="ui-item-copy"><strong>{title}</strong><small className="ui-muted">{detail}</small></span>
          {cancelled && <Badge variant="danger">Annulée</Badge>}
          {moved && !cancelled && <Badge variant="warning">Reportée</Badge>}
          {action}
        </div>
      </li>
    </Fragment>)}
    {position === sessions.length && now}
  </ol>;
}
