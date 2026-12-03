const WEEKDAYS = ["Su", "Ma", "Ti", "Ke", "To", "Pe", "La"];
const pad = (n: number) => String(n).padStart(2, "0");
const hm = (d: Date) => `${d.getHours()}:${pad(d.getMinutes())}`;

/** "To 18.5. • klo 17:30–19:00" (Finnish, 24 h, en dash). */
export function formatEventTime(startIso: string, endIso: string): string {
  const s = new Date(startIso), e = new Date(endIso);
  return `${WEEKDAYS[s.getDay()]} ${s.getDate()}.${s.getMonth() + 1}. • klo ${hm(s)}–${hm(e)}`;
}

/** "Tänään", "Huomenna" or the weekday abbreviation. */
export function relativeDay(startIso: string, now: Date): string {
  const s = new Date(startIso);
  const days = Math.round((new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86_400_000);
  if (days === 0) return "Tänään";
  if (days === 1) return "Huomenna";
  return WEEKDAYS[s.getDay()];
}

/** Date tile: weekday abbreviation and day of month, e.g. { weekday: "To", day: 12 }. */
export function dateTile(startIso: string): { weekday: string; day: number } {
  const s = new Date(startIso);
  return { weekday: WEEKDAYS[s.getDay()], day: s.getDate() };
}
