import { Input, Select } from "@university/ui";
import { attendanceStatuses, type AttendanceMark, type AttendanceStatus } from "@university/mocks/attendance/attendanceModels";

export function AttendanceMarkFields({ mark, name, duration, allowPending, onChange }: {
  mark: AttendanceMark; name: string; duration: number; allowPending?: boolean;
  onChange: (mark: AttendanceMark) => void;
}) {
  const timed = mark.status === "late" || mark.status === "partial" || mark.status === "early";
  return <div className="admin-settings-fields">
    <Select label={"Présence de " + name} value={mark.status} onChange={(event) =>
      onChange({ ...mark, status: event.target.value as AttendanceStatus, minutes: 0 })}>
      {Object.entries(attendanceStatuses).filter(([id]) => allowPending || id !== "pending")
        .map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </Select>
    {timed && <Input label={"Minutes pour " + name} type="number" min={1} max={duration - 1}
      value={mark.minutes || ""} onChange={(event) => onChange({ ...mark, minutes: Number(event.target.value) })} />}
  </div>;
}
