"use client";

import { Menu, ChevronDown, RotateCcw } from "lucide-react";
import { useDemoStore } from "@/lib/demo-state";
import { ROLE_LABELS, type Role } from "@/lib/demo-data";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const roles: Role[] = [
  "case_officer",
  "supervisor",
  "department_head",
  "ministry_leadership",
];

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const role = useDemoStore((s) => s.role);
  const selectRole = useDemoStore((s) => s.selectRole);
  const setDemoMenuOpen = useDemoStore((s) => s.setDemoMenuOpen);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-foreground lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-foreground">
            Ministry of Housing and Public Works
          </p>
          <p className="text-xs text-muted">Intelligent case operations</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setDemoMenuOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white px-3 text-xs font-semibold text-muted hover:text-foreground"
          title="Demo controls"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Demo</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white pl-1.5 pr-3"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet via-indigo to-cyan text-[11px] font-bold text-white">
              {role ? ROLE_LABELS[role].slice(0, 1) : "G"}
            </span>
            <span className="text-sm font-semibold">
              {role ? ROLE_LABELS[role] : "Select role"}
            </span>
            <ChevronDown className="h-4 w-4 text-muted" />
          </button>

          <AnimatePresence>
            {open && (
              <>
                <button
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                />
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-[var(--shadow-lift)]"
                >
                  <p className="px-3 py-2 text-xs font-medium text-muted-soft">
                    Switch role
                  </p>
                  {roles.map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        selectRole(r);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                        role === r
                          ? "bg-accent-soft text-accent"
                          : "text-foreground hover:bg-[#f7f7f9]"
                      )}
                    >
                      {ROLE_LABELS[r]}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
