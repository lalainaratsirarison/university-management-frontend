import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import { canConfigureCohort, cohortId, type AcademicStructure } from "../academic-structure/structureModels";
import { initialAcademicYear, enrollmentYears } from "../academic-years/mockAcademicYears";
import { mockAudit } from "../audit/mockAudit";
import { mockTeachers } from "../teachers/mockTeachers";
import { teacherName } from "../teachers/teacherModels";
import { mockCurricula, semesters } from "./mockCurricula";
import { mockSubjects } from "./subjectCatalog";
import { activityTypes, offerStatuses, offerTeacherRoles, offerTransitions, totalHours, type OfferActivity,
  type OfferInput, type OfferScope, type OfferStatus, type OfferTeacher, type TeachingOffer } from "./offerModels";

const storageKey = "inedit.admin.demo.teaching-offers.v1";
const seed: TeachingOffer = {
  id: "COURS-0001", programId: "sciences", programLabel: "Licence informatique", level: 1, levelLabel: "Licence 1",
  yearId: initialAcademicYear, curriculum: { id: "sciences-v1", version: 1 }, rowId: "info-v1-inf101",
  periodId: "S1", periodLabel: "Semestre 1", start: "2026-09-07", end: "2027-01-29",
  subjectId: "INF101", subjectLabel: "Algorithmique et programmation", unitId: "UE-INF-01", unitLabel: "Fondamentaux algorithmiques",
  status: "open", description: "", hours: 36,
  targets: [{ cohortId: cohortId(initialAcademicYear, "sciences", 1, "A"), waveId: "main", groupId: "", label: "Classe A · Vague 1 – Septembre" }],
  activities: [{ id: "ACT-1", type: "lecture", label: "Algorithmique", hours: 24 }, { id: "ACT-2", type: "tutorial", label: "Exercices dirigés", hours: 12 }],
  team: [{ teacherId: "ENS-0001", name: "Marc Laurent", role: "lead", hours: 36 }],
  history: [{ status: "open", at: "2026-09-07T08:00:00Z" }],
};

function list(): TeachingOffer[] {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as TeachingOffer[] : [structuredClone(seed)];
}

export function offerCurricula() {
  const years = enrollmentYears();
  const programs = programsForEnrollment(mockAcademicStructure.list());
  return mockCurricula.list().curricula.filter((entry) => entry.status === "published" && years.includes(entry.yearId)
    && programs.some(({ id }) => id === entry.programId));
}

export function offerTargets(structure: AcademicStructure, programId: string, yearId: string, level: number) {
  return structure.cohorts.filter((entry) => entry.programId === programId && entry.year === yearId && entry.level === level && canConfigureCohort(entry))
    .flatMap((cohort) => {
      const scope = { cohortId: cohort.id, waveId: "", groupId: "", label: cohort.label };
      return [scope, ...cohort.waves.filter(({ archived }) => !archived).flatMap((wave) => {
        const target = { ...scope, waveId: wave.id, label: cohort.label + " · " + wave.label };
        return [target, ...wave.groups.filter(({ archived }) => !archived).map((group) =>
          ({ ...target, groupId: group.id, label: target.label + " · " + group.label }))];
      })];
    });
}

export function scopesOverlap(a: OfferScope, b: OfferScope) {
  return a.cohortId === b.cohortId && (!a.waveId || !b.waveId ||
    (a.waveId === b.waveId && (!a.groupId || !b.groupId || a.groupId === b.groupId)));
}

function requireOffer(offers: TeachingOffer[], id: string) {
  const item = offers.find((entry) => entry.id === id);
  if (!item) throw new Error("Cet enseignement est introuvable.");
  return item;
}

function requirePlanned(offers: TeachingOffer[], id: string) {
  const item = requireOffer(offers, id);
  if (item.status !== "planned") throw new Error("Seul un enseignement planifié peut être modifié.");
  return item;
}

function save(offers: TeachingOffer[], item: TeachingOffer, actorId: string, detail: string) {
  localStorage.setItem(storageKey, JSON.stringify(offers));
  mockAudit.record({ action: "TEACHING_OFFER_UPDATED", actorId, outcome: "recorded",
    target: item.subjectLabel, detail: item.id + " · " + detail });
  return item;
}

function hoursValid(hours: number) {
  return Number.isFinite(hours) && hours > 0 && hours <= 999 && Math.abs(hours * 100 - Math.round(hours * 100)) < 1e-8;
}

function checkTargets(offers: TeachingOffer[], scope: Pick<TeachingOffer, "programId" | "yearId" | "periodId" | "subjectId" | "level">,
  targets: OfferScope[], excludedId?: string) {
  if (!enrollmentYears().includes(scope.yearId)) throw new Error("Cette année universitaire est en consultation.");
  const available = offerTargets(mockAcademicStructure.list(), scope.programId, scope.yearId, scope.level);
  const matched = targets.map((item) => available.find((entry) => entry.cohortId === item.cohortId
    && entry.waveId === item.waveId && entry.groupId === item.groupId));
  if (!matched.length || matched.some((entry) => !entry)) throw new Error("Choisissez au moins une cible active du niveau de l’EC.");
  const selected = matched.filter((entry) => entry !== undefined);
  if (selected.some((target, index) => selected.slice(0, index).some((other) => scopesOverlap(target, other)))) {
    throw new Error("Deux cibles se recouvrent. Choisissez la classe entière ou des sous-groupes distincts.");
  }
  if (offers.some((entry) => entry.id !== excludedId && entry.yearId === scope.yearId && entry.subjectId === scope.subjectId
    && entry.periodId === scope.periodId && entry.status !== "cancelled" && !entry.history.some(({ status }) => status === "cancelled")
    && entry.targets.some((target) => selected.some((item) => scopesOverlap(target, item))))) {
    throw new Error("Un enseignement couvre déjà cette matière, ce semestre et ce public.");
  }
  return selected;
}

function cleanDescription(value: string) {
  const description = value.trim();
  if (description.length > 500) throw new Error("Limitez la description à 500 caractères.");
  return description;
}

export const mockOffers = {
  list,
  reset() { localStorage.removeItem(storageKey); },

  create(input: OfferInput, actorId: string) {
    const offers = list();
    const curriculum = offerCurricula().find(({ programId, yearId }) => programId === input.programId && yearId === input.yearId);
    const row = curriculum?.rows.find(({ id }) => id === input.rowId);
    const period = semesters(input.yearId).find(({ id }) => id === row?.periodId);
    if (!curriculum || !row || !period || !mockSubjects.list().some(({ id, archived, programId }) => id === row.subjectId
      && !archived && (!programId || programId === input.programId))) {
      throw new Error("Choisissez un EC actif appartenant à un semestre du programme publié.");
    }
    const structure = mockAcademicStructure.list();
    const level = structure.programs.find(({ id }) => id === input.programId)?.levels.find(({ number }) => number === row.level);
    if (!level || level.archived) throw new Error("Ce niveau est en consultation.");
    const targets = checkTargets(offers, { ...input, level: row.level, subjectId: row.subjectId, periodId: period.id }, input.targets);
    const counter = Math.max(0, ...offers.map(({ id }) => Number(id.split("-")[1]))) + 1;
    const item: TeachingOffer = {
      ...input, targets, description: cleanDescription(input.description), id: "COURS-" + String(counter).padStart(4, "0"),
      curriculum: { id: curriculum.id, version: curriculum.version }, status: "planned", programLabel: curriculum.programLabel,
      periodId: period.id, periodLabel: period.label, start: period.start, end: period.end, subjectId: row.subjectId,
      subjectLabel: row.subjectLabel, unitId: row.unitId, unitLabel: row.unitLabel, level: row.level, levelLabel: row.levelLabel, hours: row.hours,
      activities: [], team: [], history: [{ status: "planned", at: new Date().toISOString() }],
    };
    return save([item, ...offers], item, actorId, "Enseignement planifié");
  },

  updateDetails(id: string, input: Pick<OfferInput, "description" | "targets">, actorId: string) {
    const offers = list();
    const item = requirePlanned(offers, id);
    item.description = cleanDescription(input.description);
    item.targets = checkTargets(offers, item, input.targets, item.id);
    return save(offers, item, actorId, "Description et cibles mises à jour");
  },

  saveActivity(id: string, input: Omit<OfferActivity, "id">, actorId: string, activityId?: string) {
    const offers = list();
    const item = requirePlanned(offers, id);
    if (activityId && !item.activities.some((entry) => entry.id === activityId)) throw new Error("L’activité est introuvable.");
    const label = input.label.trim();
    if (!label || label.length > 120 || !Object.hasOwn(activityTypes, input.type) || !hoursValid(input.hours)) {
      throw new Error("Vérifiez l’intitulé, le type et le volume horaire de l’activité.");
    }
    const next = [...item.activities.filter((entry) => entry.id !== activityId), { ...input, label, id: activityId ?? crypto.randomUUID() }];
    if (totalHours(next) > item.hours) throw new Error("Le total des activités dépasse le volume prévu au programme.");
    item.activities = next;
    return save(offers, item, actorId, "Activité · " + label);
  },

  removeActivity(id: string, activityId: string, actorId: string) {
    const offers = list();
    const item = requirePlanned(offers, id);
    const activity = item.activities.find((entry) => entry.id === activityId);
    if (!activity) throw new Error("L’activité est introuvable.");
    item.activities = item.activities.filter((entry) => entry.id !== activityId);
    return save(offers, item, actorId, "Activité retirée · " + activity.label);
  },

  saveTeacher(id: string, input: Omit<OfferTeacher, "name">, actorId: string) {
    const offers = list();
    const item = requirePlanned(offers, id);
    const teacher = mockTeachers.list().teachers.find((entry) => entry.id === input.teacherId && entry.status === "active");
    if (!teacher || !Object.hasOwn(offerTeacherRoles, input.role) || !hoursValid(input.hours)) {
      throw new Error("Choisissez un enseignant actif et renseignez son rôle et son volume.");
    }
    const next = [...item.team.filter((entry) => entry.teacherId !== input.teacherId), { ...input, name: teacherName(teacher) }];
    if (next.filter(({ role }) => role === "lead").length > 1) throw new Error("L’enseignement ne peut avoir qu’un responsable.");
    if (totalHours(next) > item.hours) throw new Error("Le total des heures attribuées dépasse le volume prévu.");
    item.team = next;
    return save(offers, item, actorId, "Équipe · " + teacherName(teacher));
  },

  removeTeacher(id: string, teacherId: string, actorId: string) {
    const offers = list();
    const item = requirePlanned(offers, id);
    const teacher = item.team.find((entry) => entry.teacherId === teacherId);
    if (!teacher) throw new Error("Cet enseignant ne figure plus dans l’équipe.");
    item.team = item.team.filter((entry) => entry.teacherId !== teacherId);
    return save(offers, item, actorId, "Enseignant retiré · " + teacher.name);
  },

  transition(id: string, expected: OfferStatus, next: OfferStatus, actorId: string) {
    const offers = list();
    const item = requireOffer(offers, id);
    const allowed: readonly OfferStatus[] = offerTransitions[item.status];
    if (expected !== item.status || !allowed.includes(next)) throw new Error("Cette transition est indisponible.");
    if (next === "open") {
      checkTargets(offers, item, item.targets, item.id);
      if (totalHours(item.activities) !== item.hours || totalHours(item.team) !== item.hours) {
        throw new Error("Répartissez la totalité du volume prévu entre les activités et les enseignants.");
      }
      const active = new Set(mockTeachers.list().teachers.filter(({ status }) => status === "active").map(({ id }) => id));
      if (!item.team.some(({ role }) => role === "lead") || item.team.some(({ teacherId }) => !active.has(teacherId))) {
        throw new Error("Désignez un responsable et vérifiez que toute l’équipe est active.");
      }
    }
    item.status = next;
    item.history.unshift({ status: next, at: new Date().toISOString() });
    return save(offers, item, actorId, offerStatuses[next]);
  },
};
