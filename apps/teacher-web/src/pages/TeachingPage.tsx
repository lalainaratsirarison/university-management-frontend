import { Badge, EmptyState, ItemList, Panel } from "@university/ui";
import { mockOffers } from "@university/mocks/teaching/mockOffers";
import { offerStatuses } from "@university/mocks/teaching/offerModels";
import { PortalPage } from "../../../shared/PortalPage";
import { useTeacher } from "../useTeacher";

export function TeachingPage() {
  const teacher = useTeacher();
  const offers = mockOffers.list().filter(({ team }) => team.some(({ teacherId }) => teacherId === teacher.id));
  return <PortalPage title="Enseignements">
    <Panel title="Mes enseignements">
      {offers.length ? <ItemList items={offers.map((offer) => ({
        id: offer.id, title: offer.subjectLabel,
        description: [offer.programLabel, offer.levelLabel, offer.yearId, offer.periodLabel, ...offer.targets.map(({ label }) => label)].join(" · "),
        end: <Badge>{offerStatuses[offer.status]}</Badge>,
      }))} /> : <EmptyState title="Aucun enseignement attribué" />}
    </Panel>
  </PortalPage>;
}
