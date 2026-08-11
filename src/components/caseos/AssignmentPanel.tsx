"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, UserRound, X } from "lucide-react";
import { OFFICERS } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/demo-state";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function AssignmentPanel() {
  const open = useDemoStore((s) => s.assignmentOpen);
  const setAssignmentOpen = useDemoStore((s) => s.setAssignmentOpen);
  const assignOwner = useDemoStore((s) => s.assignOwner);
  const ownerId = useDemoStore((s) => s.ownerId);
  const [selected, setSelected] = useState("officer-arif");

  const recommended = OFFICERS.find((o) => o.recommended)!;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Close assignment panel"
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAssignmentOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col bg-white shadow-[var(--shadow-lift)] sm:rounded-l-[28px]"
          >
            <div className="flex items-start justify-between border-b border-border p-5 sm:p-6">
              <div>
                <h2 className="text-xl font-bold">Assign case owner</h2>
                <p className="mt-1 text-sm text-muted">
                  Choose who will drive the next action for this case.
                </p>
              </div>
              <button
                onClick={() => setAssignmentOpen(false)}
                className="rounded-full p-2 text-muted hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <div className="mb-5 rounded-[20px] border border-accent/20 bg-accent-soft/50 p-4">
                <div className="flex items-center gap-2">
                  <Badge tone="accent">Recommended</Badge>
                </div>
                <p className="mt-3 text-base font-semibold">
                  {recommended.name}
                </p>
                <p className="text-sm text-muted">
                  {recommended.designation} · {recommended.specialty}
                </p>
                <p className="mt-3 text-sm text-muted">
                  Recommended because this case involves abandoned property
                  review and land dispute handling, and the officer currently
                  has suitable workload.
                </p>
                <p className="mt-2 text-xs font-medium text-muted-soft">
                  Current active cases: {recommended.activeCases}
                </p>
              </div>

              <p className="mb-3 text-sm font-semibold text-foreground">
                Officers
              </p>
              <div className="space-y-2">
                {OFFICERS.map((officer) => (
                  <button
                    key={officer.id}
                    onClick={() => setSelected(officer.id)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-[18px] border p-4 text-left transition-colors",
                      selected === officer.id
                        ? "border-accent bg-accent-soft/40"
                        : "border-border bg-white hover:bg-[#fafafa]"
                    )}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f4f6] text-muted">
                      <UserRound className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{officer.name}</p>
                        {officer.recommended && (
                          <Badge tone="violet">Best match</Badge>
                        )}
                        {ownerId === officer.id && (
                          <Badge tone="success">Current</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted">
                        {officer.designation}
                      </p>
                      <p className="mt-1 text-xs text-muted-soft">
                        {officer.specialty} · {officer.activeCases} active cases
                      </p>
                    </div>
                    {selected === officer.id && (
                      <Check className="mt-1 h-4 w-4 text-accent" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border p-5 sm:p-6">
              <Button
                fullWidth
                onClick={() => assignOwner(selected)}
              >
                Assign to{" "}
                {OFFICERS.find((o) => o.id === selected)?.name ?? "officer"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
