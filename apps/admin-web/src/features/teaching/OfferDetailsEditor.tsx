import { useState } from "react";
import { Alert, Button, Dialog, Textarea } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../academic-structure/StructureEditor";
import { mockOffers, offerTargets } from "@university/mocks/teaching/mockOffers";
import { OfferTargetPicker } from "./OfferTargetPicker";
import type { TeachingOffer } from "@university/mocks/teaching/offerModels";

export function OfferDetailsEditor({ offer, actorId, onSave, onClose }: {
  offer: TeachingOffer; actorId: string; onSave: (entry: TeachingOffer) => void; onClose: () => void;
}) {
  const [targets, setTargets] = useState(offer.targets);
  const [error, setError] = useState("");
  const available = offerTargets(mockAcademicStructure.list(), offer.programId, offer.yearId, offer.level);
  return <Dialog title="Modifier les cibles et la description" open onClose={onClose}>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      try { onSave(mockOffers.updateDetails(offer.id, { description: field(data, "description"), targets }, actorId)); }
      catch (failure) { setError((failure as Error).message); }
    }}>
      <OfferTargetPicker available={available} selected={targets} onChange={setTargets} />
      <Textarea label="Description" name="description" defaultValue={offer.description} rows={3} maxLength={500} />
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={onClose}>Annuler</Button>
        <Button type="submit" disabled={!targets.length}>Enregistrer les cibles</Button></div>
    </form>
  </Dialog>;
}
