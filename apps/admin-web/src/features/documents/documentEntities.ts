import { mockExams } from "../exams/mockExams";
import { mockFinance } from "../finance/mockFinance";
import { mockStudents } from "../students/mockStudents";
import { mockTeachers } from "../teachers/mockTeachers";
import { teacherName } from "../teachers/teacherModels";
import type { EntityType, RelatedEntity } from "./documentModels";

export function relatedEntities(type: EntityType): RelatedEntity[] {
  switch (type) {
    case "student": return mockStudents.list().map(({ id, name }) => ({ type, id, label: name + " · " + id, to: "/etudiants/" + id, studentId: id }));
    case "enrollment": return mockStudents.list().flatMap(({ id, name, enrollments }) => enrollments.map(({ year, program }) => ({
      type, id: id + "|" + year, label: name + " · " + year + " · " + program, studentId: id, to: "/etudiants/" + id,
    })));
    case "teacher": return mockTeachers.list().teachers.map((teacher) => ({ type, id: teacher.id, label: teacherName(teacher), to: "/enseignants/" + teacher.id }));
    case "invoice": return mockFinance.list().invoices.filter(({ number }) => number).map(({ id, number, studentId, studentName }) => ({
      type, id, label: number + " · " + studentName, studentId, to: "/finance/factures/" + id,
    }));
    case "payment": return mockFinance.list().payments.map(({ id, number, studentId, studentName }) => ({
      type, id, label: number + " · " + studentName, studentId, to: "/finance/paiements/" + id,
    }));
    case "exam": return mockExams.list().papers.map(({ id, label }) => ({ type, id, label, to: "/examens/epreuves/" + id }));
    case "institution": return [{ type, id: "inedit", label: "INEDIT Université" }];
  }
}
