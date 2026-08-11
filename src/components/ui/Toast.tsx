"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { useEffect } from "react";
import { useDemoStore } from "@/lib/demo-state";
import { cn } from "@/lib/utils";

export function Toast() {
  const toast = useDemoStore((s) => s.toast);
  const clearToast = useDemoStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => clearToast(), 3200);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  const icon =
    toast?.tone === "warning" ? (
      <AlertTriangle className="h-4 w-4 text-warning" />
    ) : toast?.tone === "info" ? (
      <Info className="h-4 w-4 text-accent" />
    ) : (
      <CheckCircle2 className="h-4 w-4 text-success" />
    );

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[80] w-[min(420px,calc(100%-2rem))] -translate-x-1/2">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28 }}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-2xl border border-border bg-white p-4 shadow-[var(--shadow-lift)]"
            )}
          >
            <div className="mt-0.5">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-sm text-muted">{toast.description}</p>
              )}
            </div>
            <button
              onClick={clearToast}
              className="rounded-full p-1 text-muted-soft hover:bg-black/[0.04] hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
