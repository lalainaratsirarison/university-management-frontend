import { Link, useParams } from "react-router-dom";
import { EmptyState } from "@university/ui";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { UnitEditor } from "../../features/teaching/UnitEditor";

export function UnitEditPage() {
  const { id } = useParams();
  const unit = mockCurricula.list().units.find((entry) => entry.id === id);
  return unit ? <UnitEditor unit={unit} />
    : <EmptyState title="Unité d’enseignement introuvable" action={<Link to="/ues">Voir les UE</Link>} />;
}
