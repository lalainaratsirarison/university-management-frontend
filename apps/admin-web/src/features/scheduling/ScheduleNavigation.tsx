import { useSearchParams } from "react-router-dom";
import { Select } from "@university/ui";
import { SectionLinks } from "../../layouts/SectionLinks";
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
  return <SectionLinks label="Rubriques de l’emploi du temps" links={[["/emploi-du-temps" + query, "Agenda"], ["/emploi-du-temps/conflits" + query, "Conflits"],
    ["/emploi-du-temps/versions" + query, "Versions et publication"], ["/salles", "Salles"], ["/creneaux", "Créneaux"], ["/disponibilites", "Disponibilités"]]} />;
}
