import { EmptyState, Panel } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import type { Evaluation } from "@university/mocks/evaluations/evaluationModels";

export function EvaluationHistory({ item }: { item: Evaluation }) {
  const { accounts } = useAdmin();
  const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
  return <Panel title="Journal de l’évaluation">
    {item.history.length ? <ol className="admin-structure-list">{item.history.map((entry) => {
      const actor = accounts.find(({ id }) => id === entry.actorId);
      return <li key={entry.id}><div className="ui-item-copy">
        <strong>{entry.action}</strong><small>{entry.detail}</small>
        <small>{actor ? actor.firstName + " " + actor.lastName : entry.actorId}</small>
      </div><time dateTime={entry.at}>{date.format(new Date(entry.at))}</time></li>;
    })}</ol> : <EmptyState title="Aucun changement enregistré" />}
  </Panel>;
}
