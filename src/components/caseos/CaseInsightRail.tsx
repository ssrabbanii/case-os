"use client";

import { motion } from "framer-motion";
import { useDemoStore } from "@/lib/demo-state";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function CaseInsightRail() {
  const insightVisible = useDemoStore((s) => s.insightVisible);
  const nextAction = useDemoStore((s) => s.nextAction);
  const ownerName = useDemoStore((s) => s.ownerName);
  const setAssignmentOpen = useDemoStore((s) => s.setAssignmentOpen);
  const openSourceDrawer = useDemoStore((s) => s.openSourceDrawer);
  const submitResponse = useDemoStore((s) => s.submitResponse);
  const responseSubmitted = useDemoStore((s) => s.responseSubmitted);
  const role = useDemoStore((s) => s.role);
  const approveAsSupervisor = useDemoStore((s) => s.approveAsSupervisor);
  const returnForRevision = useDemoStore((s) => s.returnForRevision);
  const supervisorApproved = useDemoStore((s) => s.supervisorApproved);

  if (!insightVisible) {
    return (
      <div className="rounded-[24px] border border-dashed border-border bg-white p-5 text-sm text-muted">
        Preparing CaseOS Insight…
      </div>
    );
  }

  let title = "Court response required before 14 August 2026.";
  let reason =
    "The deadline was identified from the court notice and is at risk because the internal legal opinion was due on 8 August 2026.";
  let stepLabel = "Suggested next step";
  let stepText = ownerName
    ? "Prepare and submit the court response package."
    : "Assign a case owner to begin the response.";

  if (nextAction === "awaiting_supervisor") {
    title = "Supervisor approval required";
    reason =
      "The court response package was submitted and is waiting for supervisory review before hearing preparation.";
    stepLabel = "Current stage";
    stepText = "Review the submitted response and approve or return.";
  }

  if (nextAction === "approved") {
    title = "Case cleared for hearing preparation";
    reason =
      "Supervisor approval is complete. The team can now prepare for the 18 August 2026 hearing.";
    stepLabel = "Current stage";
    stepText = "Continue hearing preparation and monitoring.";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-4"
    >
      <div className="overflow-hidden rounded-[24px] gradient-insight p-5 text-white shadow-[var(--shadow-soft)]">
        <Badge tone="dark" className="bg-white/15 text-white">
          CaseOS Insight
        </Badge>
        <p className="mt-4 text-lg font-bold leading-snug">{title}</p>
        <p className="mt-2 text-sm text-white/85">{reason}</p>
        <div className="mt-4 rounded-2xl bg-white/10 p-3 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
            {stepLabel}
          </p>
          <p className="mt-1 text-sm">{stepText}</p>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Button
            variant="secondary"
            className="bg-white text-foreground hover:bg-white/90"
            onClick={() => openSourceDrawer("doc-05")}
          >
            View source
          </Button>
          {nextAction === "assign_owner" && (
            <Button
              className="bg-white/15 text-white hover:bg-white/25 border-white/20"
              variant="secondary"
              onClick={() => setAssignmentOpen(true)}
            >
              Assign owner
            </Button>
          )}
          {nextAction === "prepare_court_response" && !responseSubmitted && (
            <Button
              className="bg-white/15 text-white hover:bg-white/25 border-white/20"
              variant="secondary"
              onClick={() => submitResponse()}
            >
              Mark response complete
            </Button>
          )}
          {(role === "supervisor" || role === "ministry_leadership") &&
            responseSubmitted &&
            !supervisorApproved && (
              <>
                <Button
                  className="bg-white text-foreground hover:bg-white/90"
                  onClick={() => approveAsSupervisor()}
                >
                  Approve
                </Button>
                <Button
                  className="bg-white/15 text-white hover:bg-white/25 border-white/20"
                  variant="secondary"
                  onClick={() => returnForRevision()}
                >
                  Return for revision
                </Button>
              </>
            )}
        </div>
      </div>
    </motion.div>
  );
}
