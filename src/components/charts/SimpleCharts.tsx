"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BarChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="space-y-3">
      {data.map((item, i) => (
        <div key={item.label} className="grid grid-cols-[120px_1fr_48px] items-center gap-3">
          <p className="truncate text-xs font-medium text-muted">{item.label}</p>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#f3f4f6]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / max) * 100}%` }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
            />
          </div>
          <p className="text-right text-xs font-semibold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100;
      const y = 100 - ((v - min) / (max - min || 1)) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 100" className="h-16 w-full">
      <motion.polyline
        fill="none"
        stroke="url(#spark)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1 }}
      />
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c5cff" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function StatusStack({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const colors = [
    "bg-violet",
    "bg-indigo",
    "bg-cyan",
    "bg-magenta",
    "bg-[#cbd5e1]",
  ];

  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full">
        {data.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ width: 0 }}
            animate={{ width: `${(item.value / total) * 100}%` }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className={cn(colors[i % colors.length])}
          />
        ))}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {data.map((item, i) => (
          <div key={item.label} className="flex items-center gap-2 text-sm">
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                colors[i % colors.length]
              )}
            />
            <span className="text-muted">{item.label}</span>
            <span className="ml-auto font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
