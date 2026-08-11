"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  UserRound,
  ShieldCheck,
  Landmark,
  Crown,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROLE_LABELS, type Role } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/demo-state";
import { cn } from "@/lib/utils";
import Link from "next/link";

const roles: {
  id: Role;
  icon: typeof UserRound;
  hint: string;
  recommended?: boolean;
}[] = [
  {
    id: "case_officer",
    icon: UserRound,
    hint: "Upload documents, create cases, drive next actions",
    recommended: true,
  },
  {
    id: "supervisor",
    icon: ShieldCheck,
    hint: "Review submissions and approve decisions",
  },
  {
    id: "department_head",
    icon: Landmark,
    hint: "Monitor department workload and overdue items",
  },
  {
    id: "ministry_leadership",
    icon: Crown,
    hint: "See ministry-wide bottlenecks and outcomes",
  },
];

export default function WelcomePage() {
  const router = useRouter();
  const selectRole = useDemoStore((s) => s.selectRole);
  const setWorkspaceReady = useDemoStore((s) => s.setWorkspaceReady);
  const [selected, setSelected] = useState<Role>("case_officer");
  const [phase, setPhase] = useState<"select" | "ready" | "action">("select");

  const continueFlow = () => {
    selectRole(selected);
    setPhase("ready");
    setTimeout(() => {
      setWorkspaceReady(true);
      setPhase("action");
    }, 1100);
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-20 h-64 w-64 rounded-full bg-[#e9d5ff]/50 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-[#bae6fd]/45 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-bold">CaseOS</span>
          </Link>
        </div>

        <AnimatePresence mode="wait">
          {phase === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-sm font-semibold text-accent">Welcome to CaseOS</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Let’s prepare your workspace.
              </h1>
              <p className="mt-3 text-muted">What is your role?</p>

              <div className="mt-8 grid gap-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const active = selected === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setSelected(role.id)}
                      className={cn(
                        "flex items-start gap-4 rounded-[22px] border p-4 text-left transition-all sm:p-5",
                        active
                          ? "border-accent bg-accent-soft/40 shadow-[var(--shadow-soft)]"
                          : "border-border bg-white hover:border-border-strong"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-2xl",
                          active
                            ? "bg-accent text-white"
                            : "bg-[#f3f4f6] text-muted"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{ROLE_LABELS[role.id]}</p>
                          {role.recommended && (
                            <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
                              Start here
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-muted">{role.hint}</p>
                      </div>
                      {active && <Check className="mt-1 h-4 w-4 text-accent" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8">
                <Button size="lg" onClick={continueFlow} className="min-w-[180px]">
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {(phase === "ready" || phase === "action") && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-success-soft text-success"
              >
                <Check className="h-7 w-7" />
              </motion.div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight">
                Your workspace is ready.
              </h2>
              <p className="mt-2 text-muted">
                Signed in as {ROLE_LABELS[selected]}
              </p>

              <AnimatePresence>
                {phase === "action" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mx-auto mt-10 max-w-md rounded-[28px] border border-border bg-white p-6 shadow-[var(--shadow-soft)]"
                  >
                    <p className="text-sm font-medium text-muted">
                      Primary action
                    </p>
                    <p className="mt-1 text-xl font-bold">Add your first case</p>
                    <p className="mt-2 text-sm text-muted">
                      Upload the six sample documents to create Settlement Case
                      No. 317/2026.
                    </p>
                    <Button
                      size="lg"
                      fullWidth
                      className="mt-6"
                      onClick={() => router.push("/demo/upload")}
                    >
                      Add your first case
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
