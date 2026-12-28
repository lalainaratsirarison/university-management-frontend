import { Badge } from "@university/ui";
import { proofStatuses, type ProofStatus } from "@university/mocks/attendance/attendanceModels";

const tones = { pending: "warning", approved: "success", rejected: "danger" } as const;

export function ProofBadge({ status }: { status: ProofStatus }) {
  return <Badge variant={tones[status]}>{proofStatuses[status]}</Badge>;
}
