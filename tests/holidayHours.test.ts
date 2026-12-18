import assert from "node:assert/strict";
import test from "node:test";
import { isHolidayNoticeActive, melbourneDate } from "../src/lib/holidayHours";

const holiday = { showUntil: "2027-01-10" };

test("melbourneDate uses Melbourne time, not UTC", () => {
  // 2027-01-10 14:00 UTC is already 11 Jan 01:00 in Melbourne (AEDT, UTC+11).
  assert.equal(melbourneDate(new Date("2027-01-10T14:00:00Z")), "2027-01-11");
});

test("holiday notice is shown up to and including showUntil", () => {
  assert.equal(isHolidayNoticeActive(holiday, new Date("2026-12-18T01:00:00Z")), true);
  assert.equal(isHolidayNoticeActive(holiday, new Date("2027-01-10T12:00:00Z")), true); // 23:00 Melbourne
});

test("holiday notice hides from the day after showUntil", () => {
  assert.equal(isHolidayNoticeActive(holiday, new Date("2027-01-10T13:00:00Z")), false); // 00:00 11 Jan Melbourne
  assert.equal(isHolidayNoticeActive(null, new Date("2026-12-18T01:00:00Z")), false);
});
