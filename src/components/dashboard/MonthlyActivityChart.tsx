"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Point = { month: string; opened: number; resolved: number; escalated: number };

const ranges = ["30 Days", "3 Months", "6 Months", "Year"] as const;

export function MonthlyActivityChart({ data }: { data: Point[] }) {
  const [range, setRange] = useState<(typeof ranges)[number]>("Year");
  const slice = useMemo(() => {
    if (range === "30 Days") return data.slice(-1);
    if (range === "3 Months") return data.slice(-3);
    if (range === "6 Months") return data.slice(-6);
    return data;
  }, [data, range]);

  const max = Math.max(...slice.flatMap((d) => [d.opened, d.resolved, d.escalated]));
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold",
              range === r
                ? "bg-primary text-white"
                : "bg-[#f3f4f6] text-muted hover:text-foreground"
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="relative h-56">
        <div className="absolute inset-0 flex items-end gap-2 sm:gap-3">
          {slice.map((d, i) => (
            <div
              key={d.month}
              className="relative flex h-full flex-1 flex-col justify-end gap-1"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div className="flex flex-1 items-end gap-0.5">
                {[
                  { v: d.opened, c: "bg-violet" },
                  { v: d.resolved, c: "bg-cyan" },
                  { v: d.escalated, c: "bg-magenta" },
                ].map((bar) => (
                  <motion.div
                    key={bar.c}
                    initial={{ height: 0 }}
                    animate={{ height: `${(bar.v / max) * 100}%` }}
                    transition={{ duration: 0.7, delay: i * 0.03 }}
                    className={cn("w-full rounded-t-md", bar.c)}
                  />
                ))}
              </div>
              <p className="text-center text-[10px] font-medium text-muted">{d.month}</p>
              {hover === i && (
                <div className="absolute bottom-full left-1/2 z-10 mb-2 w-36 -translate-x-1/2 rounded-xl border border-border bg-white p-2 text-xs shadow-[var(--shadow-lift)]">
                  <p className="font-semibold">{d.month}</p>
                  <p className="text-muted">Opened: {d.opened}</p>
                  <p className="text-muted">Resolved: {d.resolved}</p>
                  <p className="text-muted">Escalated: {d.escalated}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-violet" /> Opened
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg.cyan bg-cyan" /> Resolved
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-magenta" /> Escalated
        </span>
      </div>
    </div>
  );
}
