"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, FileText, AlertTriangle, Scale } from "lucide-react";
import { PROCESSING_STAGES, REQUIRED_DOCUMENTS } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const findings = [
  { at: 1, label: "6 documents found" },
  { at: 2, label: "Case references detected" },
  { at: 3, label: "Property details matched" },
  { at: 4, label: "Court dates identified" },
  { at: 5, label: "10.00 katha claimed · 9.85 katha on record" },
  { at: 5, label: "Written statement deadline found" },
  { at: 5, label: "Internal legal opinion overdue", risk: true },
  { at: 6, label: "Possible case owner identified" },
];

export function ProcessingTimeline({ onComplete }: { onComplete: () => void }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (stageIndex >= PROCESSING_STAGES.length) {
      setDone(true);
      const t = setTimeout(onComplete, 1200);
      return () => clearTimeout(t);
    }

    const duration = PROCESSING_STAGES[stageIndex].duration;
    const t = setTimeout(() => setStageIndex((s) => s + 1), duration);
    return () => clearTimeout(t);
  }, [stageIndex, onComplete]);

  const completedCount = Math.min(stageIndex, PROCESSING_STAGES.length);
  const visibleFindings = findings.filter((f) => f.at <= completedCount);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative mb-10 flex justify-center">
        <div className="relative h-40 w-full max-w-md">
          {REQUIRED_DOCUMENTS.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 30, rotate: -6 + i * 2 }}
              animate={{
                opacity: 1,
                y: Math.sin((i + stageIndex) * 0.8) * 6,
                rotate: -8 + i * 3,
              }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="absolute left-1/2 top-6 w-40 -translate-x-1/2 rounded-2xl border border-white/40 bg-white/90 p-3 shadow-[var(--shadow-lift)] backdrop-blur"
              style={{
                marginLeft: `${(i - 2.5) * 18}px`,
                zIndex: i,
              }}
            >
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" />
                <p className="truncate text-[11px] font-semibold text-foreground">
                  {doc.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {PROCESSING_STAGES.map((stage, i) => {
          const complete = i < stageIndex;
          const active = i === stageIndex && !done;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors",
                complete
                  ? "border-success/20 bg-success-soft/50"
                  : active
                    ? "border-accent/30 bg-accent-soft/40"
                    : "border-border bg-white"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                  complete
                    ? "bg-success text-white"
                    : active
                      ? "bg-accent text-white"
                      : "bg-[#f3f4f6] text-muted"
                )}
              >
                {complete ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{stage.title}</p>
                {(complete || active) && (
                  <p className="text-xs text-muted">{stage.detail}</p>
                )}
              </div>
              {active && (
                <motion.div
                  className="h-2 w-2 rounded-full bg-accent"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <AnimatePresence>
          {visibleFindings.map((f) => (
            <motion.span
              key={f.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold",
                f.risk
                  ? "border-danger/20 bg-danger-soft text-danger"
                  : "border-border bg-white text-muted"
              )}
            >
              {f.risk ? (
                <AlertTriangle className="h-3 w-3" />
              ) : (
                <Scale className="h-3 w-3" />
              )}
              {f.label}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-[24px] border border-success/20 bg-success-soft px-5 py-4 text-center"
          >
            <p className="text-lg font-bold text-success">Case prepared</p>
            <p className="mt-1 text-sm text-muted">
              Opening review package…
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
