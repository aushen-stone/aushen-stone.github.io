import type { HolidayHours } from "@/lib/holidayHours";

// Temporary holiday hours, shown above the regular hours (Contact page and
// footer) until `showUntil`. Set to null when there is no holiday notice.
const HOLIDAY_HOURS: HolidayHours | null = {
  title: "Christmas Holiday Hours",
  showUntil: "2027-01-10",
  lines: [
    { when: "23 Dec 2026", hours: "8:30am - 11:00am" },
    { when: "24 Dec 2026 - 10 Jan 2027", hours: "Closed" },
    { when: "From 11 Jan 2027", hours: "Normal hours resume" },
  ],
};

export const CONTACT_INFO = {
  addressLine1: "16a/347 Bay Rd,",
  addressLine2: "Cheltenham VIC 3192",
  addressLabel: "16a/347 Bay Rd, Cheltenham VIC 3192",
  phoneDisplay: "0430 799 906",
  phoneLink: "tel:+61430799906",
  landlineDisplay: "03-9585 7005",
  landlineLink: "tel:+61395857005",
  email: "info@aushenstone.com.au",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=16a%2F347+Bay+Rd%2C+Cheltenham+VIC+3192",
  careersMailto:
    "mailto:info@aushenstone.com.au?subject=Careers%20at%20Aushen",
  openingHours: [
    { days: "Mon - Fri", hours: "8:30am - 4:30pm" },
    { days: "Sat", hours: "10:00am - 3:00pm" },
    { days: "Sun", hours: "Closed" },
  ],
  holidayHours: HOLIDAY_HOURS,
} as const;
