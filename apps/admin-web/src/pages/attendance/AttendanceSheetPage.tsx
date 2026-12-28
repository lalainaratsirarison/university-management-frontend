import { useParams } from "react-router-dom";
import { AttendanceSheetView } from "../../features/attendance/AttendanceSheetView";

export function AttendanceSheetPage() {
  const { id } = useParams();
  return <AttendanceSheetView key={id} id={id ?? ""} />;
}
