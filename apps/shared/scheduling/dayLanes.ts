import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";

export interface LaneEntry { entry: Occurrence; lane: number; lanes: number }

/** Répartit en colonnes les séances d’une journée, déjà triées par heure, qui se chevauchent. */
export function dayLanes(entries: readonly Occurrence[]): LaneEntry[] {
  const result: LaneEntry[] = [];
  let group: LaneEntry[] = [];
  let ends: string[] = [];
  const close = () => { for (const item of group) item.lanes = ends.length; result.push(...group); group = []; ends = []; };
  for (const entry of entries) {
    if (ends.every((end) => end <= entry.start)) close();
    const free = ends.findIndex((end) => end <= entry.start);
    const lane = free < 0 ? ends.length : free;
    ends[lane] = entry.end;
    group.push({ entry, lane, lanes: 1 });
  }
  close();
  return result;
}
