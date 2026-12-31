import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";
import { WeekAgenda } from "../../shared/scheduling/WeekAgenda";
import { dayLanes } from "../../shared/scheduling/dayLanes";

const entry = (id: string, date: string, start: string, end: string, status = "scheduled") => ({ id, offerId: "O", subject: "Cours " + id, activityId: "CM", activity: "CM",
  teacherId: "T", teacherName: "Marc Laurent", roomId: "R", roomLabel: "Amphi A", targets: [], date, start, end, status }) as unknown as Occurrence;
beforeEach(() => { vi.useFakeTimers({ now: new Date(2026, 8, 9, 10, 30), toFake: ["Date"] }); });
afterEach(() => { vi.useRealTimers(); cleanup(); });
const show = (entries: Occurrence[], onWeekChange = vi.fn()) => render(<MemoryRouter><WeekAgenda first="2026-09-07" entries={entries} onWeekChange={onWeekChange} /></MemoryRouter>);

it("place côte à côte les seules séances qui se chevauchent", () => {
  const lanes = dayLanes([entry("A", "d", "08:00", "10:00"), entry("B", "d", "09:00", "11:00"), entry("C", "d", "10:00", "12:00"), entry("D", "d", "14:00", "16:00")]);
  expect(lanes.map(({ entry: { id }, lane, lanes: total }) => [id, lane, total])).toEqual([["A", 0, 2], ["B", 1, 2], ["C", 0, 2], ["D", 0, 1]]);
});

it("affiche du lundi au samedi, et le dimanche seulement s’il a une séance", () => {
  const { unmount } = show([entry("A", "2026-09-07", "08:00", "10:00")]);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  unmount();
  show([entry("A", "2026-09-13", "08:00", "10:00")]);
  expect(screen.getByRole("heading", { level: 3, name: /Dimanche 13/ })).toBeInTheDocument();
});

it("situe chaque séance selon son horaire et marque l’heure actuelle", () => {
  show([entry("A", "2026-09-09", "07:30", "09:00"), entry("B", "2026-09-09", "14:00", "16:00", "cancelled")]);
  const day = within(screen.getByRole("region", { name: /Mercredi 9.*aujourd’hui/ }));
  expect(day.getByText("Cours A").closest("article")!.style.getPropertyValue("--from")).toBe("0.5");
  expect(day.getByText("Cours A").closest("article")!.style.getPropertyValue("--span")).toBe("1.5");
  expect(day.getByText("Annulée")).toBeInTheDocument();
  expect(day.getByText("Il est 10:30")).toBeInTheDocument();
});

it("change de semaine et revient à la semaine en cours", () => {
  const change = vi.fn();
  render(<MemoryRouter><WeekAgenda first="2026-09-21" entries={[]} onWeekChange={change} /></MemoryRouter>);
  expect(screen.getByText("Aucune séance pour cette semaine")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Semaine suivante" }));
  fireEvent.click(screen.getByRole("button", { name: "Cette semaine" }));
  expect(change.mock.calls).toEqual([["2026-09-28"], ["2026-09-07"]]);
});

it("rend chaque séance accessible au clavier, même sans lien", () => {
  show([entry("A", "2026-09-07", "08:00", "09:00")]);
  const article = screen.getByText("Cours A").closest("article")!;
  article.focus();
  expect(article).toHaveFocus();
});
