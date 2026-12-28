import type { EntityType } from "./documentModels";

export function documentEntityAccess(rights: {
  canReadStudents: boolean; canReadTeachers: boolean; canReadFinance: boolean; canReadExams: boolean;
}): EntityType[] {
  const allowed: EntityType[] = ["institution"];
  if (rights.canReadStudents) allowed.push("student", "enrollment");
  if (rights.canReadTeachers) allowed.push("teacher");
  if (rights.canReadFinance) allowed.push("invoice", "payment");
  if (rights.canReadExams) allowed.push("exam");
  return allowed;
}
