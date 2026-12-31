import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Badge, Card } from "@university/ui";
import type { HomeSession } from "./DayAgenda";
import { dayLabel } from "./useNow";

const minutes = (clock: string) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3));

function moment({ start, end }: HomeSession, clock: string) {
  if (start <= clock) return "En cours depuis " + start + ", se termine à " + end;
  const wait = minutes(start) - minutes(clock);
  return wait > 60 ? "Aujourd’hui à " + start : "Dans " + wait + (wait > 1 ? " minutes, à " : " minute, à ") + start;
}

/** Séance en cours ou prochaine. Un jour sans cours, ou terminé, n’est annoncé qu’ici. */
export function NextSession({ session, day, clock, hadSession, action }: {
  session?: HomeSession; day: string; clock: string;
  /** Une séance, maintenant terminée, a eu lieu aujourd’hui. */
  hadSession?: boolean; action?: ReactNode;
}) {
  const week = "/emploi-du-temps" + (session ? "?semaine=" + session.date : "");
  if (session?.date === day) return <Card tone="ink" className="home-next">
    <div><p>{moment(session, clock)}</p><h2>{session.title}</h2><p>{session.detail}</p>
      {session.moved && <Badge variant="warning">Reportée</Badge>}</div>
    {action}
  </Card>;
  return <Card className="home-next">
    <div>
      <h2>{session ? hadSession ? "Plus de cours aujourd’hui" : "Pas de cours aujourd’hui" : "Aucune séance à venir"}</h2>
      <p className="ui-muted">{session ? "Prochaine séance " + dayLabel(session.date) + " à " + session.start + " : " + session.title + ", " + session.detail + "."
        : "Le planning publié ne contient pas d’autre séance pour vous."}</p>
    </div>
    <Link to={week} className="ui-button ui-button--outline">Voir l’emploi du temps</Link>
  </Card>;
}

export const upcoming = (sessions: readonly HomeSession[], day: string, clock: string) =>
  sessions.find(({ cancelled, date, end }) => !cancelled && (date > day || (date === day && end > clock)));
