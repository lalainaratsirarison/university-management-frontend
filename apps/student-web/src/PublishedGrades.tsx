import type { ReactNode } from "react";
import { Alert, Button, EmptyState, Skeleton } from "@university/ui";
import { usePublishedGrades, type PublishedGrade } from "./usePublishedGrades";

/** Affiche les notes publiées, ou l’état du chargement tant qu’elles ne sont pas disponibles. */
export function PublishedGrades({ children }: { children: (grades: PublishedGrade[]) => ReactNode }) {
  const { data, isPending, isError, refetch } = usePublishedGrades();
  if (isPending) return <Skeleton label="Chargement des notes" />;
  if (isError) return <div className="ui-stack">
    <Alert tone="danger">Les notes n’ont pas pu être chargées.</Alert>
    <Button variant="outline" onClick={() => { void refetch(); }}>Réessayer</Button>
  </div>;
  return data.length ? children(data) : <EmptyState title="Aucune note publiée" />;
}
