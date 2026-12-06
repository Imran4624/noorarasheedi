import { useEffect, useState } from "react";
import { site } from "../config/site";

function riyadhParts(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "Sat";
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
  const dayIndex: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    day: dayIndex[weekday] ?? 0,
    minutes: (hour === 24 ? 0 : hour) * 60 + minute,
  };
}

export function isOpenAt(date = new Date()): boolean {
  const { day, minutes } = riyadhParts(date);
  const period = site.hours.periods.find((item) => item.days.some((value) => value === day));
  if (!period) return false;
  return minutes >= period.open && minutes < period.close;
}

export function useOpenStatus(): boolean {
  const [open, setOpen] = useState(() => isOpenAt());

  useEffect(() => {
    const timer = window.setInterval(() => setOpen(isOpenAt()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return open;
}
