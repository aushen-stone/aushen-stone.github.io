export type HolidayHours = {
  title: string;
  /** Last day (YYYY-MM-DD, Melbourne time) the notice is shown. */
  showUntil: string;
  lines: ReadonlyArray<{ when: string; hours: string }>;
};

/** Today's date in Melbourne as YYYY-MM-DD. */
export function melbourneDate(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Australia/Melbourne",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isHolidayNoticeActive(
  holiday: Pick<HolidayHours, "showUntil"> | null | undefined,
  now: Date,
): boolean {
  if (!holiday) return false;
  return melbourneDate(now) <= holiday.showUntil;
}
