import { Link } from "react-router-dom";
import { Alert, Button, Input, Textarea } from "@university/ui";
import type { AcademicYear, DateRange } from "@university/mocks/academic-years/mockAcademicYears";

export function AcademicYearForm({ year, error, onSave }: {
  year?: AcademicYear;
  error: string;
  onSave: (input: DateRange & { description: string }) => void;
}) {
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSave({ start: String(fields.get("start")), end: String(fields.get("end")), description: String(fields.get("description")) });
  }}>
    <div className="admin-settings-fields">
      <Input label="Date de début" name="start" type="date" defaultValue={year?.start} required />
      <Input label="Date de fin" name="end" type="date" defaultValue={year?.end} required />
    </div>
    <Textarea label="Description" name="description" rows={3} maxLength={500} defaultValue={year?.description} />
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Link className="ui-button ui-button--outline" to={year ? "/annees-universitaires/" + year.id : "/annees-universitaires"}>Annuler</Link>
      <Button type="submit" variant="primary">{year ? "Enregistrer les dates" : "Créer l’année"}</Button>
    </div>
  </form>;
}
