// Family Squares: the free family support meeting on Zoom, every Monday at 7:00 PM Pacific,
// hosted by Sober Helpline. Registration lives at soberhelpline.com/family-squares.

export const MONDAY_MEETING_TIME = "7:00 PM Pacific";

/**
 * The next meeting as words: "Tonight" on a Monday before 8 PM Pacific, else
 * "Monday, December 21". Only the calendar date is worked out (in Pacific time), so
 * daylight saving never matters.
 */
export function nextMondayMeetingLabel(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const v = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const date = new Date(Date.UTC(Number(v.year), Number(v.month) - 1, Number(v.day), 12));
  const day = date.getUTCDay();
  const hour = Number(v.hour) % 24;
  if (day === 1 && hour < 20) return "Tonight";
  date.setUTCDate(date.getUTCDate() + ((8 - day) % 7 || 7));
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(date);
}
