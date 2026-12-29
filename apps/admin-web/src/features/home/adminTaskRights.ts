import type { AdminTaskRights } from "@university/mocks/portals/adminHome";
import type { useAdmin } from "../../layouts/AdminLayout";

export function adminTaskRights(admin: ReturnType<typeof useAdmin>): AdminTaskRights {
  return {
    proofs: admin.canReviewAbsenceProofs, enrollments: admin.canManageEnrollments,
    validateGrades: admin.canValidateGrades, publishGrades: admin.canPublishGrades, payments: admin.canValidatePayments,
    documents: admin.canReviewDocuments, documentAccess: { read: admin.canReadDocuments, confidential: admin.canReadConfidentialDocuments },
  };
}
