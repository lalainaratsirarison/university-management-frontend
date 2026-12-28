import { addDays, monday } from "../scheduling/scheduleModels";

/** Date du jour (AAAA-MM-JJ) à l’heure locale. */
export function today() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}

/** Lundi à afficher : la semaine du jour si elle contient une séance, sinon la prochaine, sinon la dernière. */
export function defaultWeek(dates: readonly string[], day: string) {
  const current = monday(day);
  const weeks = [...new Set(dates.map(monday))].sort();
  if (weeks.includes(current)) return current;
  return weeks.find((week) => week >= addDays(current, 7)) ?? weeks.at(-1) ?? current;
}
