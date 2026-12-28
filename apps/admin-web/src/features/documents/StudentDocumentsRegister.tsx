import { Link } from "react-router-dom";
import { Panel } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { DocumentTable } from "./DocumentTable";
import { GenerateDocumentLink } from "./GenerateDocumentLink";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";

export function StudentDocumentsRegister({ studentId, enrollmentYear }: { studentId: string; enrollmentYear?: string }) {
  const { canReadDocuments, canReadConfidentialDocuments, canDepositDocuments } = useAdmin();
  if (!canReadDocuments) return null;
  const data = mockDocuments.list({ read: true, confidential: canReadConfidentialDocuments })
    .filter((item) => item.links.some((link) => link.studentId === studentId));
  const query = "?etudiant=" + encodeURIComponent(studentId);
  return <Panel title="Pièces du registre" action={<div className="ui-inline">
    <Link to={"/documents" + query}>Ouvrir le registre</Link>
    {canDepositDocuments && <Link className="ui-button ui-button--outline" to={"/documents/depot" + query}>Déposer un document</Link>}
    {enrollmentYear && <GenerateDocumentLink kind="enrollment" sourceId={studentId + "|" + enrollmentYear} />}
  </div>}>
    <DocumentTable rows={data} caption="Documents liés à l’étudiant" />
  </Panel>;
}
