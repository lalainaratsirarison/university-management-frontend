import { studentAccountId, teacherAccountId } from "../accounts/fixtures";
import { mockStudents } from "../students/mockStudents";
import type { Student } from "../students/models";
import { mockTeachers } from "../teachers/mockTeachers";
import type { Teacher } from "../teachers/teacherModels";
import { createDemoSession } from "./demoSession";

export const studentSession = createDemoSession({
  storageKey: "inedit.demo.student-session.v1", accountIds: [studentAccountId], target: "Portail étudiant",
});
export const teacherSession = createDemoSession({
  storageKey: "inedit.demo.teacher-session.v1", accountIds: [teacherAccountId], target: "Portail enseignant",
});

export function studentForAccount(accountId: string): Student | undefined {
  return mockStudents.list().find((student) => student.accountId === accountId);
}

export function teacherForAccount(accountId: string): Teacher | undefined {
  return mockTeachers.list().teachers.find((teacher) => teacher.accountId === accountId);
}
