"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  MapPin,
  UserRound,
  CalendarDays,
  Eye,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import {
  CANONICAL_CASE,
  CASE_ID,
  DOCUMENT_TYPE_LABELS,
  REQUIRED_DOCUMENTS,
  TIMELINE_EVENTS,
  getDocumentById,
} from "@/lib/demo-data";
import { useDemoStore } from "@/lib/demo-state";
import { StatusPill, RiskBadge, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, SectionLabel } from "@/components/ui/Card";
import { CaseInsightRail } from "@/components/caseos/CaseInsightRail";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Timeline", "Documents", "Activity"] as const;

export default function CaseWorkspacePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const hydrated = useDemoStore((s) => s.hydrated);
  const caseCreated = useDemoStore((s) => s.caseCreated);
  const caseStatus = useDemoStore((s) => s.caseStatus);
  const ownerName = useDemoStore((s) => s.ownerName);
  const activity = useDemoStore((s) => s.activity);
  const setInsightVisible = useDemoStore((s) => s.setInsightVisible);
  const setAssignmentOpen = useDemoStore((s) => s.setAssignmentOpen);
  const openSourceDrawer = useDemoStore((s) => s.openSourceDrawer);
  const submitResponse = useDemoStore((s) => s.submitResponse);
  const nextAction = useDemoStore((s) => s.nextAction);
  const responseSubmitted = useDemoStore((s) => s.responseSubmitted);
  const role = useDemoStore((s) => s.role);
  const approveAsSupervisor = useDemoStore((s) => s.approveAsSupervisor);
  const returnForRevision = useDemoStore((s) => s.returnForRevision);
  const supervisorApproved = useDemoStore((s) => s.supervisorApproved);
  const reviewEdits = useDemoStore((s) => s.reviewEdits);

  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [taskLoading, setTaskLoading] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!caseCreated) {
      router.replace("/demo/upload");
      return;
    }
    if (params.id !== CASE_ID) {
      router.replace(`/demo/cases/${CASE_ID}`);
    }
  }, [hydrated, caseCreated, params.id, router]);

  useEffect(() => {
    setInsightVisible(false);
    const t = setTimeout(() => setInsightVisible(true), 900);
    return () => clearTimeout(t);
  }, [setInsightVisible]);

  const handleCompleteTask = async () => {
    setTaskLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    submitResponse();
    setTaskLoading(false);
  };

  return (
    <div className="pb-8">
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {CANONICAL_CASE.title}
            </h1>
            <StatusPill status={caseStatus} />
            <RiskBadge level={CANONICAL_CASE.risk} />
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {CANONICAL_CASE.property}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            <span>Applicant: {CANONICAL_CASE.applicant}</span>
            <span>Owner: {ownerName ?? "Unassigned"}</span>
            <span>Next hearing: {CANONICAL_CASE.nextHearing}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {!ownerName && (
            <Button onClick={() => setAssignmentOpen(true)}>Assign owner</Button>
          )}
          {ownerName &&
            nextAction === "prepare_court_response" &&
            !responseSubmitted && (
              <Button onClick={handleCompleteTask} disabled={taskLoading}>
                {taskLoading ? "Updating…" : "Mark task complete"}
              </Button>
            )}
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap",
              tab === t
                ? "bg-primary text-white"
                : "bg-white text-muted border border-border hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            {tab === "Overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="space-y-4"
              >
                <Card delay={0.05}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <p className="font-semibold">AI case summary</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {CANONICAL_CASE.summary}
                  </p>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card delay={0.1}>
                    <SectionLabel title="Key facts" />
                    <dl className="space-y-3 text-sm">
                      {[
                        ["Case type", reviewEdits.caseCategory],
                        ["Ministry file", CANONICAL_CASE.ministryFile],
                        ["Court", CANONICAL_CASE.court],
                        ["Company reg.", CANONICAL_CASE.companyRegistration],
                        ["Department", reviewEdits.department],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3">
                          <dt className="text-muted">{k}</dt>
                          <dd className="text-right font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>

                  <Card delay={0.15}>
                    <SectionLabel title="Upcoming deadlines" />
                    <div className="space-y-3">
                      {[
                        {
                          label: "Written statement due",
                          value: CANONICAL_CASE.writtenStatementDue,
                          tone: "warning" as const,
                        },
                        {
                          label: "Next hearing",
                          value: CANONICAL_CASE.nextHearing,
                          tone: "accent" as const,
                        },
                        {
                          label: "Internal legal opinion",
                          value: `${CANONICAL_CASE.internalLegalOpinionDue} · Overdue`,
                          tone: "danger" as const,
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-border bg-[#fbfbfd] p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold">{item.label}</p>
                            <Badge tone={item.tone}>
                              {item.tone === "danger" ? "Overdue" : "Upcoming"}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                <Card delay={0.2} className="border-warning/20 bg-warning-soft/30">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-warning-soft text-warning">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold">Land discrepancy</p>
                      <p className="mt-1 text-sm text-muted">
                        Claimed area {CANONICAL_CASE.claimedArea} vs official /
                        inspection area {CANONICAL_CASE.officialArea}. Status:{" "}
                        {reviewEdits.discrepancyNote}.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card delay={0.25}>
                  <SectionLabel title="Current workflow stage" />
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Created", done: true },
                      { label: "Assigned", done: Boolean(ownerName) },
                      {
                        label: "Response submitted",
                        done: responseSubmitted,
                      },
                      {
                        label: "Supervisor approved",
                        done: supervisorApproved,
                      },
                    ].map((s) => (
                      <span
                        key={s.label}
                        className={cn(
                          "rounded-full px-3 py-1.5 text-xs font-semibold",
                          s.done
                            ? "bg-success-soft text-success"
                            : "bg-[#f3f4f6] text-muted"
                        )}
                      >
                        {s.label}
                      </span>
                    ))}
                  </div>
                </Card>

                {(role === "supervisor" || role === "ministry_leadership") &&
                  responseSubmitted &&
                  !supervisorApproved && (
                    <Card className="border-accent/20 bg-accent-soft/30">
                      <p className="font-semibold">Approval required</p>
                      <p className="mt-2 text-sm text-muted">
                        The case officer submitted a court response package.
                        AI summary: deadlines remain active, land discrepancy is
                        documented, and the response is ready for supervisory
                        clearance ahead of the 18 August hearing.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button onClick={() => approveAsSupervisor()}>
                          Approve
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => returnForRevision()}
                        >
                          Return for revision
                        </Button>
                      </div>
                    </Card>
                  )}
              </motion.div>
            )}

            {tab === "Timeline" && (
              <motion.div
                key="timeline"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="relative space-y-0 pl-2"
              >
                <div className="absolute bottom-3 left-[19px] top-3 w-px bg-border" />
                {TIMELINE_EVENTS.map((event, i) => {
                  const doc = event.sourceDocumentId
                    ? getDocumentById(event.sourceDocumentId)
                    : null;
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="relative flex gap-4 pb-6"
                    >
                      <div
                        className={cn(
                          "relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 bg-white",
                          event.overdue
                            ? "border-danger text-danger"
                            : event.kind === "hearing"
                              ? "border-accent text-accent"
                              : "border-border-strong text-muted"
                        )}
                      >
                        <CalendarDays className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1 rounded-[20px] border border-border bg-white p-4 shadow-[var(--shadow-soft)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold text-muted-soft">
                            {event.date}
                          </p>
                          {event.overdue && <Badge tone="danger">Overdue</Badge>}
                          {event.kind === "hearing" && (
                            <Badge tone="accent">Hearing</Badge>
                          )}
                        </div>
                        <p className="mt-1 font-semibold">{event.title}</p>
                        <p className="mt-1 text-sm text-muted">
                          {event.description}
                        </p>
                        {doc && (
                          <button
                            onClick={() => openSourceDrawer(doc.id)}
                            className="mt-2 text-xs font-semibold text-accent hover:underline"
                          >
                            Source: {doc.title}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {tab === "Documents" && (
              <motion.div
                key="documents"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="grid gap-3"
              >
                {REQUIRED_DOCUMENTS.map((doc, i) => (
                  <Card key={doc.id} delay={i * 0.04} className="p-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold">{doc.title}</p>
                            <Badge tone="violet">
                              {DOCUMENT_TYPE_LABELS[doc.type]}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted">
                            {doc.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <a href={doc.path} target="_blank" rel="noreferrer">
                          <Button variant="secondary" size="sm">
                            <Eye className="h-3.5 w-3.5" />
                            Preview
                          </Button>
                        </a>
                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => openSourceDrawer(doc.id)}
                        >
                          View extracted insights
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </motion.div>
            )}

            {tab === "Activity" && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="space-y-3"
              >
                {activity.length === 0 ? (
                  <Card>
                    <p className="text-sm text-muted">No activity yet.</p>
                  </Card>
                ) : (
                  activity.map((item, i) => (
                    <Card key={item.id} delay={i * 0.04} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f4f6] text-muted">
                          <UserRound className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm text-muted">
                            {item.description}
                          </p>
                          <p className="mt-2 text-xs text-muted-soft">
                            {item.actor} · {item.timestamp}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <aside className="xl:sticky xl:top-20 xl:self-start">
          <div className="hidden xl:block">
            <CaseInsightRail />
          </div>
          <div className="mt-4 xl:hidden">
            <CaseInsightRail />
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {taskLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-sm"
          >
            <div className="w-[min(360px,calc(100%-2rem))] rounded-[24px] bg-white p-6 shadow-[var(--shadow-lift)]">
              <p className="font-bold">Updating case</p>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  "Adding document",
                  "Updating case history",
                  "Checking next step",
                ].map((label, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.4,
                      delay: i * 0.2,
                    }}
                    className="rounded-xl bg-[#f3f4f6] px-3 py-2"
                  >
                    {label}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
