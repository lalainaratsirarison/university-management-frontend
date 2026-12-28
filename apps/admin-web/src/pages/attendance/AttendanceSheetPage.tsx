import { useParams } from "react-router-dom";
import { AttendanceLinks } from "../../features/attendance/AttendanceNavigation";
import { useAttendanceView } from "../../features/attendance/useAttendanceView";
import { AttendanceSheetView } from "../../../../shared/attendance/AttendanceSheetView";

export function AttendanceSheetPage() {
  const { id } = useParams();
  return <AttendanceSheetView key={id} id={id ?? ""} {...useAttendanceView()} navigation={<AttendanceLinks />} />;
}
