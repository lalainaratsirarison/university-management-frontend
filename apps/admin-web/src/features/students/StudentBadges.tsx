import { Badge } from "@university/ui";
import { enrollmentStatuses, studentStatuses, type EnrollmentStatus, type StudentStatus } from "@university/mocks/students/models";

export function StudentStatusBadge({ status }: { status: StudentStatus }) {
  const { label, tone } = studentStatuses[status];
  return <Badge variant={tone}>{label}</Badge>;
}

export function EnrollmentStatusBadge({ status }: { status: EnrollmentStatus }) {
  const { label, tone } = enrollmentStatuses[status];
  return <Badge variant={tone}>{label}</Badge>;
}
