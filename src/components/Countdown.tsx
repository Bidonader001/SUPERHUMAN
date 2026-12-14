"use client";

import { useEffect, useState } from "react";
import { camp } from "@/lib/site";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number): Parts | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** Live countdown to Day 1 of the camp. Renders nothing until mounted to avoid a hydration mismatch. */
export function CampCountdown({ compact }: { compact?: boolean }) {
  const target = new Date(camp.startDate).getTime();
  const [parts, setParts] = useState<Parts | null | undefined>(undefined);

  useEffect(() => {
    setParts(partsUntil(target));
    const t = window.setInterval(() => setParts(partsUntil(target)), 1000);
    return () => window.clearInterval(t);
  }, [target]);

  if (parts === undefined) return <div className={compact ? "countdown compact" : "countdown"} aria-hidden="true" />;

  if (parts === null) {
    return (
      <div className={compact ? "countdown compact" : "countdown"}>
        <span className="countdown-live">Camp is live · {camp.datesShort}</span>
      </div>
    );
  }

  if (compact) {
    return (
      <span className="countdown-inline">
        {parts.days} days to Day 1
      </span>
    );
  }

  const units: [number, string][] = [
    [parts.days, "Days"],
    [parts.hours, "Hours"],
    [parts.minutes, "Min"],
    [parts.seconds, "Sec"],
  ];

  return (
    <div className="countdown" role="timer" aria-label={`${parts.days} days until the camp starts`}>
      {units.map(([n, label]) => (
        <div className="countdown-unit" key={label}>
          <b>{String(n).padStart(2, "0")}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
