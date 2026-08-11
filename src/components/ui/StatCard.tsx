"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function StatCard({
  label,
  value,
  hint,
  accent,
  delay = 0,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  accent?: "violet" | "indigo" | "cyan" | "amber" | "rose" | "green";
  delay?: number;
  className?: string;
}) {
  const accents = {
    violet: "from-[#f5f3ff] to-white",
    indigo: "from-[#eef2ff] to-white",
    cyan: "from-[#ecfeff] to-white",
    amber: "from-[#fffbeb] to-white",
    rose: "from-[#fff1f2] to-white",
    green: "from-[#ecfdf5] to-white",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "rounded-[20px] border border-border bg-gradient-to-br p-5 shadow-[var(--shadow-soft)]",
        accent ? accents[accent] : "from-white to-white",
        className
      )}
    >
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted-soft">{hint}</p>}
    </motion.div>
  );
}
