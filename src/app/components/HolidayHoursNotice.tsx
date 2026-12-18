"use client";

import { useSyncExternalStore } from "react";
import { CONTACT_INFO } from "@/data/contact";
import { isHolidayNoticeActive } from "@/lib/holidayHours";

const subscribe = () => () => {};

// Rendered on the client only, so the static export never freezes a stale
// notice into the HTML: it disappears by itself after `showUntil`.
export function HolidayHoursNotice({ tone }: { tone: "light" | "dark" }) {
  const holiday = CONTACT_INFO.holidayHours;
  const active = useSyncExternalStore(
    subscribe,
    () => isHolidayNoticeActive(holiday, new Date()),
    () => false,
  );
  if (!active || !holiday) return null;

  const dark = tone === "dark";
  return (
    <div
      className={
        dark
          ? "mb-4 border-l-2 border-white/40 pl-3 text-white/80"
          : "mb-4 border-l-2 border-[#1a1c18]/40 pl-3 text-[#1a1c18]"
      }
    >
      <p
        className={
          dark
            ? "text-[11px] uppercase tracking-[0.16em] text-white/60 mb-1"
            : "text-xs font-bold uppercase tracking-widest mb-1"
        }
      >
        {holiday.title}
      </p>
      <ul className="text-sm leading-relaxed">
        {holiday.lines.map(({ when, hours }) => (
          <li key={when}>
            {when}: {hours}
          </li>
        ))}
      </ul>
    </div>
  );
}
