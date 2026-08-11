"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/app-store";
import { ORGANISATION_DEFS, ROLE_LABELS, type AppRole } from "@/lib/seed/types";
import { sleep } from "@/lib/utils";
import { cn } from "@/lib/utils";

const prepStages = [
  "Preparing your workspace",
  "Connecting your organisation",
  "Loading assigned cases",
  "Applying access permissions",
  "Preparing reporting scope",
  "Loading active workflows",
  "Building dashboard",
];

const roleOptions: { id: AppRole; label: string }[] = [
  { id: "case_officer", label: "Case Officer" },
  { id: "senior_case_officer", label: "Senior Case Officer" },
  { id: "supervisor", label: "Supervisor" },
  { id: "legal_officer", label: "Legal Officer" },
  { id: "department_head", label: "Department Head" },
  { id: "ministry_leadership", label: "Ministry Leadership" },
  { id: "digitisation_officer", label: "Data / Digitisation" },
  { id: "auditor", label: "Audit / Compliance" },
  { id: "system_admin", label: "System Administrator" },
];

const departments = [
  "Land Administration", "Legal Affairs", "Procurement", "Estate Management",
  "Projects", "Audit", "Administration", "Settlement Matters", "Contracts",
  "Planning", "Housing", "Field Operations",
];

const caseAreas = [
  "Land disputes", "Abandoned property", "Court cases", "Procurement disputes",
  "Contractor claims", "Administrative matters", "Audit matters", "Project disputes",
  "Inter-agency matters", "Disciplinary matters",
];

const responsibilities = [
  "Manage cases", "Review cases", "Approve actions", "Monitor team",
  "Prepare reports", "Manage hearings", "Review legal matters",
  "Digitise historical files", "Monitor department performance",
  "Monitor organisation performance",
];

const visibilityByRole: Record<string, string[]> = {
  case_officer: ["My cases"],
  senior_case_officer: ["My cases", "My team"],
  supervisor: ["My cases", "My team", "My department"],
  legal_officer: ["My cases", "My department"],
  department_head: ["My department", "My organisation"],
  ministry_leadership: ["My organisation", "Ministry-wide"],
  digitisation_officer: ["My department", "My organisation"],
  auditor: ["My organisation", "Ministry-wide"],
  system_admin: ["Ministry-wide"],
};

const notifOptions = [
  "Hearings", "Deadlines", "Overdue actions", "Assignments", "Approvals",
  "Escalations", "New documents", "Case inactivity", "AI risk alerts",
];

const dashPriorities = [
  "Upcoming deadlines", "Cases requiring action", "Court matters",
  "High-risk cases", "Approvals", "Team workload", "Performance",
  "Escalations", "Recent activity",
];

function toggle(list: string[], item: string, max?: number) {
  if (list.includes(item)) return list.filter((x) => x !== item);
  if (max && list.length >= max) return list;
  return [...list, item];
}

export default function OnboardingPage() {
  const router = useRouter();
  const onboarding = useAppStore((s) => s.onboarding);
  const setOnboarding = useAppStore((s) => s.setOnboarding);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const [orgQuery, setOrgQuery] = useState("");
  const [phase, setPhase] = useState<"steps" | "prep" | "welcome">("steps");
  const [prepIdx, setPrepIdx] = useState(0);

  const step = onboarding.step;
  const orgs = useMemo(
    () =>
      ORGANISATION_DEFS.filter((o) =>
        o.name.toLowerCase().includes(orgQuery.toLowerCase())
      ),
    [orgQuery]
  );

  const visibilityOptions =
    visibilityByRole[onboarding.role || "senior_case_officer"] ||
    ["My cases", "My team"];

  const continueStep = () => {
    if (step < 9) setOnboarding({ step: step + 1 });
    else void finish();
  };

  const finish = async () => {
    setPhase("prep");
    for (let i = 0; i < prepStages.length; i++) {
      setPrepIdx(i);
      await sleep(850);
    }
    completeOnboarding();
    setPhase("welcome");
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <Building2 className="h-4 w-4" />
          </div>
          <span className="font-bold">CaseOS</span>
        </div>

        {phase === "steps" && (
          <>
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-muted">Step {step} of 9</span>
                <span className="text-muted-soft">{Math.round((step / 9) * 100)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white">
                <motion.div
                  className="h-full rounded-full bg-accent"
                  animate={{ width: `${(step / 9) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {step === 1 && (
                  <StepFrame title="What best describes your responsibility?">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {roleOptions.map((r) => (
                        <SelectCard
                          key={r.id}
                          active={onboarding.role === r.id}
                          label={r.label}
                          onClick={() => setOnboarding({ role: r.id })}
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 2 && (
                  <StepFrame title="Which organisation do you work with?">
                    <input
                      value={orgQuery}
                      onChange={(e) => setOrgQuery(e.target.value)}
                      placeholder="Search organisations…"
                      className="mb-3 h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-accent"
                    />
                    <div className="grid max-h-[360px] gap-2 overflow-y-auto sm:grid-cols-2">
                      {orgs.map((o) => (
                        <SelectCard
                          key={o.id}
                          active={onboarding.organisationId === o.id}
                          label={o.name}
                          onClick={() => setOnboarding({ organisationId: o.id })}
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 3 && (
                  <StepFrame title="Which department or unit?">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {departments.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.department === d}
                          label={d}
                          onClick={() => setOnboarding({ department: d })}
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 4 && (
                  <StepFrame title="Which case areas do you work with?" hint="Select all that apply">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {caseAreas.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.caseAreas.includes(d)}
                          label={d}
                          onClick={() =>
                            setOnboarding({
                              caseAreas: toggle(onboarding.caseAreas, d),
                            })
                          }
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 5 && (
                  <StepFrame title="What are your main responsibilities?" hint="Select all that apply">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {responsibilities.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.responsibilities.includes(d)}
                          label={d}
                          onClick={() =>
                            setOnboarding({
                              responsibilities: toggle(onboarding.responsibilities, d),
                            })
                          }
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 6 && (
                  <StepFrame title="What visibility scope do you need?">
                    <div className="grid gap-2">
                      {visibilityOptions.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.visibility === d}
                          label={d}
                          onClick={() => setOnboarding({ visibility: d })}
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 7 && (
                  <StepFrame title="Which notifications should reach you?">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {notifOptions.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.notifications.includes(d)}
                          label={d}
                          onClick={() =>
                            setOnboarding({
                              notifications: toggle(onboarding.notifications, d),
                            })
                          }
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 8 && (
                  <StepFrame title="What should your dashboard prioritise?" hint="Choose up to 4">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {dashPriorities.map((d) => (
                        <SelectCard
                          key={d}
                          active={onboarding.dashboardPriorities.includes(d)}
                          label={d}
                          onClick={() =>
                            setOnboarding({
                              dashboardPriorities: toggle(
                                onboarding.dashboardPriorities,
                                d,
                                4
                              ),
                            })
                          }
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 9 && (
                  <StepFrame title="Preferred language">
                    <div className="grid gap-2">
                      {[
                        { id: "bn" as const, label: "বাংলা" },
                        { id: "en" as const, label: "English" },
                        { id: "both" as const, label: "Both" },
                      ].map((d) => (
                        <SelectCard
                          key={d.id}
                          active={onboarding.language === d.id}
                          label={d.label}
                          onClick={() => setOnboarding({ language: d.id })}
                        />
                      ))}
                    </div>
                  </StepFrame>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="secondary"
                disabled={step === 1}
                onClick={() => setOnboarding({ step: Math.max(1, step - 1) })}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button onClick={continueStep}>
                {step === 9 ? "Finish setup" : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}

        {phase === "prep" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto max-w-lg rounded-[28px] border border-border bg-white p-8 shadow-[var(--shadow-soft)]"
          >
            <p className="text-sm font-semibold text-accent">Almost ready</p>
            <h2 className="mt-2 text-2xl font-bold">Preparing CaseOS</h2>
            <div className="mt-6 space-y-2">
              {prepStages.map((label, i) => (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium",
                    i <= prepIdx
                      ? "bg-success-soft text-success"
                      : "bg-[#f3f4f6] text-muted"
                  )}
                >
                  {i <= prepIdx && <Check className="h-4 w-4" />}
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {phase === "welcome" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg text-center"
          >
            <div className="overflow-hidden rounded-[28px] gradient-welcome p-8 text-white shadow-[var(--shadow-lift)]">
              <p className="text-sm font-semibold text-white/80">Workspace ready</p>
              <h2 className="mt-2 text-3xl font-bold">Welcome to CaseOS, Arif.</h2>
              <p className="mt-3 text-white/85">
                Your Ministry workspace is ready.
              </p>
              <p className="mt-2 text-sm text-white/70">
                {ROLE_LABELS[onboarding.role || "senior_case_officer"]} ·{" "}
                {ORGANISATION_DEFS.find((o) => o.id === onboarding.organisationId)?.name}
              </p>
              <Button
                size="lg"
                className="mt-8 bg-white text-foreground hover:bg-white/90"
                onClick={() => router.push("/app/home")}
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StepFrame({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {hint && <p className="mt-2 text-sm text-muted">{hint}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function SelectCard({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-[16px] border px-4 py-3.5 text-left text-sm font-semibold transition-all",
        active
          ? "border-accent bg-accent-soft/50 text-foreground shadow-[var(--shadow-soft)]"
          : "border-border bg-white text-foreground hover:border-border-strong"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span>{label}</span>
        {active && <Check className="h-4 w-4 text-accent" />}
      </div>
    </button>
  );
}
