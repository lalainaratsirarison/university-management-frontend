import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DayAgenda } from "../../shared/home/DayAgenda";
import { NextSession } from "../../shared/home/NextSession";
import { useNow } from "../../shared/home/useNow";

const session = (id: string, start: string, end: string, cancelled = false) => ({ id, title: "Cours " + id, detail: "Salle " + id, date: "2026-09-07", start, end, cancelled });
beforeEach(() => { vi.useFakeTimers({ now: new Date(2026, 8, 7, 9) }); });
afterEach(() => { vi.useRealTimers(); });
const order = () => screen.getAllByRole("listitem").map(({ textContent }) => textContent);

it("place l’heure actuelle entre les séances et distingue celles qui sont en cours", () => {
  render(<DayAgenda clock="10:30" sessions={[session("A", "08:00", "10:00"), session("B", "10:15", "12:15"), session("C", "10:15", "11:00"), session("D", "14:00", "16:00", true)]} />);
  expect(order()).toHaveLength(5);
  expect(order()[3]).toContain("Maintenant, 10:30");
  expect(screen.getByText("Cours A").closest("li")).toHaveAttribute("data-state", "past");
  for (const name of ["Cours B", "Cours C"]) expect(screen.getByText(name).closest("li")).toHaveAttribute("data-state", "current");
  expect(screen.getByText("Annulée")).toBeInTheDocument();
});

it("annonce la séance en cours, la suivante du jour et celle d’un autre jour", () => {
  const show = (clock: string, day = "2026-09-07") => render(<MemoryRouter><NextSession day={day} clock={clock} session={session("A", "10:15", "12:15")} /></MemoryRouter>);
  const { unmount } = show("10:32");
  expect(screen.getByText("En cours depuis 10:15, se termine à 12:15")).toBeInTheDocument();
  unmount();
  const soon = show("09:47");
  expect(screen.getByText("Dans 28 minutes, à 10:15")).toBeInTheDocument();
  soon.unmount();
  const today = show("07:00");
  expect(screen.getByText("Aujourd’hui à 10:15")).toBeInTheDocument();
  today.unmount();
  show("09:00", "2026-09-04");
  expect(screen.getByRole("heading", { name: "Pas de cours aujourd’hui" })).toBeInTheDocument();
  expect(screen.getByText(/lundi 7 septembre à 10:15/)).toBeInTheDocument();
});

it("fait avancer l’heure et change de jour sans recharger", () => {
  function Clock() { const { day, clock } = useNow(); return <p>{day} {clock}</p>; }
  vi.setSystemTime(new Date(2026, 8, 7, 23, 59, 50));
  render(<Clock />);
  expect(screen.getByText("2026-09-07 23:59")).toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(30_000); });
  expect(screen.getByText("2026-09-08 00:00")).toBeInTheDocument();
});

it("distingue une journée terminée d’un jour sans cours", () => {
  render(<MemoryRouter><NextSession day="2026-09-04" clock="18:00" hadSession session={session("A", "10:15", "12:15")} /></MemoryRouter>);
  expect(screen.getByRole("heading", { name: "Plus de cours aujourd’hui" })).toBeInTheDocument();
});

it("signale une séance reportée en tête et dans la journée", () => {
  const moved = { ...session("A", "14:00", "16:00"), moved: true };
  render(<MemoryRouter><NextSession day="2026-09-07" clock="09:00" session={moved} /><DayAgenda clock="09:00" sessions={[moved]} /></MemoryRouter>);
  expect(screen.getAllByText("Reportée")).toHaveLength(2);
});
