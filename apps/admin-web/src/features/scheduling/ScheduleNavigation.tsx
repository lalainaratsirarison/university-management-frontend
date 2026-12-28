import { Link, useSearchParams } from "react-router-dom";
import { Select } from "@university/ui";
import { activeAcademicYear, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";

export function useScheduleYear() {
  const [params, setParams] = useSearchParams();
  const years = mockAcademicYears.list();
  const year = years.find(({ id }) => id === params.get("annee")) ?? years.find(({ id }) => id === activeAcademicYear()) ?? years[0];
  function setYear(id: string) {
    const next = new URLSearchParams(params);
    next.set("annee", id);
    next.delete("date");
    next.delete("version");
    setParams(next, { replace: true });
  }
  return { year, years, setYear };
}

export function ScheduleYearSelect({ year, years, setYear }: ReturnType<typeof useScheduleYear>) {
  return <Select label="Année universitaire" value={year.id} onChange={(event) => setYear(event.target.value)}>
    {years.map(({ id }) => <option key={id}>{id}</option>)}
  </Select>;
}

export function ScheduleLinks({ yearId }: { yearId: string }) {
  const query = "?annee=" + encodeURIComponent(yearId);
  return <nav className="ui-inline" aria-label="Rubriques de l’emploi du temps">
    <Link className="ui-button ui-button--outline ui-button--sm" to={"/emploi-du-temps" + query}>Agenda</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to={"/emploi-du-temps/conflits" + query}>Conflits</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to={"/emploi-du-temps/versions" + query}>Versions et publication</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/salles">Salles</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/creneaux">Créneaux</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/disponibilites">Disponibilités</Link>
  </nav>;
}
