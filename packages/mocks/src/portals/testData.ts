import { beforeEach, vi } from "vitest";
import type { Evaluation } from "../evaluations/evaluationModels";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { mockSchedule } from "../scheduling/mockSchedule";
import type { Occurrence } from "../scheduling/scheduleModels";
import { mockOffers } from "../teaching/mockOffers";

/** Réservé aux tests : stockage en mémoire, remis à zéro avant chaque test. */
export function useMemoryStorage() {
  const saved = new Map<string, string>();
  beforeEach(() => {
    saved.clear();
    sessionStorage.clear();
    vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
    vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
    vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
  });
  return saved;
}

/** Remplace les séances publiées. */
export function publish(change: (occurrences: Occurrence[]) => Occurrence[]) {
  const data = mockSchedule.list();
  data.plans[0].versions[0].occurrences = change(data.plans[0].versions[0].occurrences);
  localStorage.setItem("inedit.admin.demo.schedule.v1", JSON.stringify(data));
}

/** Ajoute SEA-0002 et EVAL-0002, confiées à Sophie Bernard (ENS-0002). */
export function addOtherTeacher() {
  publish((entries) => [...entries, { ...entries[0], id: "SEA-0002", teacherId: "ENS-0002", teacherName: "Sophie Bernard",
    subject: "Droit du numérique", start: "14:00", end: "16:00" }]);
  const offers = mockOffers.list();
  localStorage.setItem("inedit.admin.demo.teaching-offers.v1", JSON.stringify([...offers, { ...offers[0], id: "COURS-0002",
    subjectLabel: "Droit du numérique", team: [{ teacherId: "ENS-0002", name: "Sophie Bernard", role: "lead", hours: 36 }] }]));
  const evaluations: Evaluation[] = mockEvaluations.list();
  localStorage.setItem("inedit.admin.demo.evaluations.v1", JSON.stringify([...evaluations, { ...evaluations[0], id: "EVAL-0002",
    offerId: "COURS-0002", title: "Droit · Contrôle continu", subject: "Droit du numérique" }]));
}
