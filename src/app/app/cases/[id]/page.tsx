"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarDays,
  ChevronDown,
  Eye,
  FileText,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  CANONICAL_CASE,
  DOCUMENT_TYPE_LABELS,
  REQUIRED_DOCUMENTS,
  TIMELINE_EVENTS,
  getDocumentById,
} from "@/lib/demo-data";
import {
  DEMO_CASE_ID,
  buildDemoCaseRecord,
  useAllCases,
  useAppStore,
} from "@/lib/app-store";
import {
  CASE_TYPE_LABELS,
  PRIORITY_LABELS,
  STAGE_LABELS,
  STATUS_LABELS,
  type CaseRecord,
  type CaseStage,
} from "@/lib/seed/types";
import { Badge, RiskBadge, StatusPill } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, SectionLabel } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PreviewDocumentButton } from "@/components/caseos/PreviewDocumentButton";
import { CaseInsightRail } from "@/components/caseos/CaseInsightRail";
import { cn } from "@/lib/utils";

const tabs = [
  "Overview",
  "Case File",
  "Workflow",
  "Intelligence",
  "Documents",
  "Activity",
] as const;

const WORKFLOW_STAGES: CaseStage[] = [
  "registered",
  "initial_review",
  "assigned",
  "awaiting_information",
  "legal_review",
  "awaiting_approval",
  "court_action",
  "resolution",
  "closed",
];

const DEMO_TASKS = [
  {
    id: "t1",
    title: "Assign case owner",
    due: "Immediate",
    status: "assign",
  },
  {
    id: "t2",
    title: "Complete internal legal opinion",
    due: "8 Aug 2026",
    status: "overdue",
  },
  {
    id: "t3",
    title: "Draft written statement",
    due: "14 Aug 2026",
    status: "open",
  },
  {
    id: "t4",
    title: "Prepare court response package",
    due: "14 Aug 2026",
    status: "response",
  },
  {
    id: "t5",
    title: "Request supervisor approval",
    due: "After response",
    status: "approval",
  },
  {
    id: "t6",
    title: "Confirm hearing attendance",
    due: "18 Aug 2026",
    status: "open",
  },
  {
    id: "t7",
    title: "Resolve land measurement discrepancy",
    due: "Before hearing",
    status: "open",
  },
];

export default function CaseDetailPage() {
  const params = useParams<{ id: string }>();
  const caseId = decodeURIComponent(params.id || "");
  const allCases = useAllCases();
  const ownerId = useAppStore((s) => s.ownerId);
  const ownerName = useAppStore((s) => s.ownerName);
  const demoCaseStatus = useAppStore((s) => s.demoCaseStatus);
  const activity = useAppStore((s) => s.activity);
  const nextAction = useAppStore((s) => s.nextAction);
  const responseSubmitted = useAppStore((s) => s.responseSubmitted);
  const supervisorApproved = useAppStore((s) => s.supervisorApproved);
  const reviewEdits = useAppStore((s) => s.reviewEdits);
  const currentRole = useAppStore((s) => s.currentRole);
  const setInsightVisible = useAppStore((s) => s.setInsightVisible);
  const setAssignmentOpen = useAppStore((s) => s.setAssignmentOpen);
  const openSourceDrawer = useAppStore((s) => s.openSourceDrawer);
  const submitResponse = useAppStore((s) => s.submitResponse);
  const requestApproval = useAppStore((s) => s.requestApproval);
  const approveAsSupervisor = useAppStore((s) => s.approveAsSupervisor);
  const returnForRevision = useAppStore((s) => s.returnForRevision);

  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [taskLoading, setTaskLoading] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    identity: true,
    parties: true,
    property: false,
    court: false,
    references: false,
  });
  const [reportBusy, setReportBusy] = useState<string | null>(null);

  const isDemoId =
    caseId === DEMO_CASE_ID ||
    caseId === "317-2026" ||
    caseId.toLowerCase() === "demo";

  const record: CaseRecord | null = useMemo(() => {
    const found = allCases.find(
      (c) => c.caseId === caseId || c.internalId === caseId
    );
    if (found) return found;
    if (isDemoId) {
      return buildDemoCaseRecord({ ownerId, ownerName, demoCaseStatus });
    }
    return null;
  }, [allCases, caseId, isDemoId, ownerId, ownerName, demoCaseStatus]);

  const isDemo = Boolean(record?.isDemoCase || isDemoId);

  useEffect(() => {
    if (!isDemo) return;
    setInsightVisible(false);
    const t = setTimeout(() => setInsightVisible(true), 900);
    return () => clearTimeout(t);
  }, [isDemo, setInsightVisible]);

  const handleCompleteTask = async () => {
    setTaskLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    submitResponse();
    setTaskLoading(false);
  };

  if (!record) {
    return (
      <EmptyState
        title="Case not found"
        description="This case is not in the current portfolio. Open CaseQ to browse active matters."
        action={
          <Link href="/app/caseq">
            <Button>Open CaseQ</Button>
          </Link>
        }
      />
    );
  }

  const riskLevel = record.risk === "moderate" ? "medium" : record.risk;
  const stageIndex = WORKFLOW_STAGES.indexOf(record.stage);

  const syntheticActivity = [
    {
      id: "sa1",
      timestamp: record.lastActivityDate,
      title: "Case updated",
      description: `${record.nextAction} recorded for ${record.caseId}.`,
      actor: record.ownerName,
    },
    {
      id: "sa2",
      timestamp: record.openedDate,
      title: "Case opened",
      description: `${record.title} entered ${record.organisationName}.`,
      actor: "CaseOS",
    },
  ];

  const relatedCases = allCases
    .filter(
      (c) =>
        c.caseId !== record.caseId &&
        (c.caseType === record.caseType || c.district === record.district)
    )
    .slice(0, 4);

  return (
    <div className="pb-8">
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-accent">{record.caseId}</p>
            {isDemo && <Badge tone="accent">Demo</Badge>}
            {isDemo ? (
              <StatusPill status={demoCaseStatus} />
            ) : (
              <Badge tone="neutral">{STATUS_LABELS[record.status]}</Badge>
            )}
            <RiskBadge level={riskLevel} />
            <Badge
              tone={
                record.priority === "critical" || record.priority === "high"
                  ? "warning"
                  : "neutral"
              }
            >
              {PRIORITY_LABELS[record.priority]}
            </Badge>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {record.title}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            <span>{CASE_TYPE_LABELS[record.caseType]}</span>
            <span>Party: {record.primaryParty}</span>
            <span>Stage: {STAGE_LABELS[record.stage]}</span>
            <span>Owner: {isDemo ? ownerName ?? "Unassigned" : record.ownerName}</span>
            <span>
              Next hearing:{" "}
              {isDemo
                ? CANONICAL_CASE.nextHearingShort
                : record.hearingDate || "Not scheduled"}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {isDemo && !ownerName && (
            <Button onClick={() => setAssignmentOpen(true)}>Assign owner</Button>
          )}
          {isDemo &&
            ownerName &&
            nextAction === "prepare_court_response" &&
            !responseSubmitted && (
              <Button onClick={handleCompleteTask} disabled={taskLoading}>
                {taskLoading ? "Updating…" : "Mark task complete"}
              </Button>
            )}
          {isDemo &&
            responseSubmitted &&
            !supervisorApproved &&
            nextAction === "awaiting_supervisor" && (
              <>
                {(currentRole === "supervisor" ||
                  currentRole === "ministry_leadership" ||
                  currentRole === "department_head") && (
                  <Button onClick={() => approveAsSupervisor()}>
                    Supervisor approve
                  </Button>
                )}
                {(currentRole === "senior_case_officer" ||
                  currentRole === "case_officer") && (
                  <Button variant="secondary" onClick={() => requestApproval()}>
                    Request approval
                  </Button>
                )}
              </>
            )}
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              tab === t
                ? "bg-primary text-white"
                : "border border-border bg-white text-muted hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div
        className={cn(
          "mt-6 grid gap-6",
          isDemo && "xl:grid-cols-[1fr_340px]"
        )}
      >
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
                    {isDemo
                      ? CANONICAL_CASE.summary
                      : `${record.title} concerns ${record.primaryParty} under ${CASE_TYPE_LABELS[record.caseType]}. The matter is in ${STAGE_LABELS[record.stage]} with next action: ${record.nextAction}.`}
                  </p>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card delay={0.08}>
                    <SectionLabel title="Status & next action" />
                    <dl className="space-y-3 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Status</dt>
                        <dd className="font-medium">
                          {isDemo
                            ? demoCaseStatus.replace(/_/g, " ")
                            : STATUS_LABELS[record.status]}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Next action</dt>
                        <dd className="text-right font-medium">
                          {isDemo ? record.nextAction : record.nextAction}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Due</dt>
                        <dd className="font-medium">{record.nextActionDueDate}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted">Progress</dt>
                        <dd className="font-medium">{record.workflowProgress}%</dd>
                      </div>
                    </dl>
                  </Card>

                  <Card delay={0.1}>
                    <SectionLabel title="Deadlines" />
                    <div className="space-y-3">
                      {(isDemo
                        ? [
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
                          ]
                        : [
                            {
                              label: "Next action due",
                              value: record.nextActionDueDate,
                              tone: "warning" as const,
                            },
                            {
                              label: "Hearing",
                              value: record.hearingDate || "Not scheduled",
                              tone: "accent" as const,
                            },
                          ]
                      ).map((item) => (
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

                {isDemo && (
                  <Card delay={0.12} className="border-warning/20 bg-warning-soft/30">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-warning-soft text-warning">
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold">Land discrepancy</p>
                        <p className="mt-1 text-sm text-muted">
                          Claimed area {CANONICAL_CASE.claimedArea} vs official /
                          inspection area {CANONICAL_CASE.officialArea} (
                          {CANONICAL_CASE.areaDifference}). Status:{" "}
                          {reviewEdits.discrepancyNote}.
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <Card delay={0.14}>
                    <SectionLabel title="Parties & key facts" />
                    <dl className="space-y-3 text-sm">
                      {(isDemo
                        ? [
                            ["Applicant", CANONICAL_CASE.applicant],
                            ["Case type", reviewEdits.caseCategory],
                            ["Ministry file", CANONICAL_CASE.ministryFile],
                            ["Court", CANONICAL_CASE.court],
                            ["Company reg.", CANONICAL_CASE.companyRegistration],
                            ["Department", reviewEdits.department],
                          ]
                        : [
                            ["Primary party", record.primaryParty],
                            ["Organisation", record.organisationName],
                            ["Department", record.departmentName],
                            ["Location", record.location],
                            ["Court ref.", record.courtReference || "—"],
                            ["Ministry file", record.ministryFileReference || "—"],
                          ]
                      ).map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3">
                          <dt className="text-muted">{k}</dt>
                          <dd className="text-right font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>

                  <Card delay={0.16}>
                    <SectionLabel title="Flags" />
                    <div className="space-y-2">
                      {record.flags.length === 0 ? (
                        <p className="text-sm text-muted">No active flags.</p>
                      ) : (
                        record.flags.map((f) => (
                          <div
                            key={f.type}
                            className="rounded-2xl border border-border px-3 py-2.5"
                          >
                            <div className="flex items-center gap-2">
                              <Badge
                                tone={
                                  f.severity === "critical" || f.severity === "high"
                                    ? "danger"
                                    : "warning"
                                }
                              >
                                {f.label}
                              </Badge>
                            </div>
                            <p className="mt-1 text-xs text-muted">{f.explanation}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </Card>
                </div>

                <Card delay={0.18}>
                  <SectionLabel title="Workflow progress" />
                  <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#f3f4f6]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
                      style={{ width: `${record.workflowProgress}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(isDemo
                      ? [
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
                        ]
                      : WORKFLOW_STAGES.slice(0, 6).map((s, i) => ({
                          label: STAGE_LABELS[s],
                          done: i <= stageIndex,
                        }))
                    ).map((s) => (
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

                {isDemo &&
                  (currentRole === "supervisor" ||
                    currentRole === "ministry_leadership" ||
                    currentRole === "department_head") &&
                  responseSubmitted &&
                  !supervisorApproved && (
                    <Card className="border-accent/20 bg-accent-soft/30">
                      <p className="font-semibold">Approval required</p>
                      <p className="mt-2 text-sm text-muted">
                        The case officer submitted a court response package. AI
                        summary: deadlines remain active, land discrepancy is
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

                <Card delay={0.2}>
                  <SectionLabel title="Recent activity" />
                  <div className="space-y-3">
                    {(isDemo && activity.length > 0
                      ? activity
                      : syntheticActivity
                    )
                      .slice(0, 4)
                      .map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl bg-[#fbfbfd] px-3 py-3"
                        >
                          <p className="text-sm font-semibold">{item.title}</p>
                          <p className="mt-0.5 text-xs text-muted">
                            {item.description}
                          </p>
                          <p className="mt-1 text-[11px] text-muted-soft">
                            {item.actor} · {item.timestamp}
                          </p>
                        </div>
                      ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {tab === "Case File" && (
              <motion.div
                key="file"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="space-y-3"
              >
                {(
                  [
                    [
                      "identity",
                      "Identity",
                      [
                        ["Case ID", record.caseId],
                        ["Title", record.title],
                        ["Type", CASE_TYPE_LABELS[record.caseType]],
                        ["Subtype", record.caseSubtype],
                        ["Opened", record.openedDate],
                      ],
                    ],
                    [
                      "parties",
                      "Parties",
                      [
                        ["Primary party", record.primaryParty],
                        ["Owner", isDemo ? ownerName ?? "Unassigned" : record.ownerName],
                        ["Supervisor", record.supervisorName],
                        ["Organisation", record.organisationName],
                        ["Department", record.departmentName],
                      ],
                    ],
                    [
                      "property",
                      "Property / location",
                      [
                        [
                          "Location",
                          isDemo ? CANONICAL_CASE.property : record.location,
                        ],
                        ["District", record.district],
                        ...(isDemo
                          ? [
                              ["Claimed area", CANONICAL_CASE.claimedArea],
                              ["Official area", CANONICAL_CASE.officialArea],
                              ["Gazette", CANONICAL_CASE.gazetteReference],
                            ]
                          : []),
                      ],
                    ],
                    [
                      "court",
                      "Court",
                      [
                        [
                          "Court",
                          isDemo
                            ? CANONICAL_CASE.court
                            : record.courtReference || "—",
                        ],
                        [
                          "Hearing",
                          isDemo
                            ? CANONICAL_CASE.nextHearing
                            : record.hearingDate || "—",
                        ],
                        [
                          "Written statement",
                          isDemo ? CANONICAL_CASE.writtenStatementDue : "—",
                        ],
                      ],
                    ],
                    [
                      "references",
                      "References",
                      [
                        [
                          "Ministry file",
                          isDemo
                            ? CANONICAL_CASE.ministryFile
                            : record.ministryFileReference || "—",
                        ],
                        [
                          "Court reference",
                          record.courtReference || CANONICAL_CASE.caseNumber,
                        ],
                        ["Source", record.sourceType],
                      ],
                    ],
                  ] as [string, string, string[][]][]
                ).map(([key, title, rows]) => (
                  <Card key={key} className="overflow-hidden p-0">
                    <button
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                      onClick={() =>
                        setOpenSections((s) => ({ ...s, [key]: !s[key] }))
                      }
                    >
                      <p className="font-semibold">{title}</p>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted transition",
                          openSections[key] && "rotate-180"
                        )}
                      />
                    </button>
                    {openSections[key] && (
                      <dl className="space-y-3 border-t border-border px-5 py-4 text-sm">
                        {rows.map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-3">
                            <dt className="text-muted">{k}</dt>
                            <dd className="text-right font-medium">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Card>
                ))}
              </motion.div>
            )}

            {tab === "Workflow" && (
              <motion.div
                key="workflow"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="space-y-4"
              >
                <Card>
                  <SectionLabel
                    title="Stage timeline"
                    description={
                      isDemo
                        ? "Legal Review is the current operational stage"
                        : `Current stage: ${STAGE_LABELS[record.stage]}`
                    }
                  />
                  <div className="relative space-y-0 pl-2">
                    <div className="absolute bottom-3 left-[19px] top-3 w-px bg-border" />
                    {WORKFLOW_STAGES.map((stage, i) => {
                      const current = stage === record.stage;
                      const done = i < stageIndex;
                      return (
                        <div key={stage} className="relative flex gap-4 pb-5">
                          <div
                            className={cn(
                              "relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 bg-white text-xs font-bold",
                              current
                                ? "border-accent text-accent"
                                : done
                                  ? "border-success text-success"
                                  : "border-border text-muted"
                            )}
                          >
                            {i + 1}
                          </div>
                          <div
                            className={cn(
                              "min-w-0 flex-1 rounded-[18px] border px-4 py-3",
                              current
                                ? "border-accent/40 bg-accent-soft/30"
                                : "border-border bg-white"
                            )}
                          >
                            <p className="font-semibold">{STAGE_LABELS[stage]}</p>
                            {current && (
                              <p className="mt-1 text-xs text-muted">
                                Current stage · {record.workflowProgress}% complete
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {isDemo && (
                  <Card>
                    <SectionLabel title="Tasks" description="Operational checklist" />
                    <div className="space-y-2">
                      {DEMO_TASKS.map((task) => {
                        const done =
                          (task.status === "assign" && Boolean(ownerName)) ||
                          (task.status === "response" && responseSubmitted) ||
                          (task.status === "approval" && supervisorApproved);
                        return (
                          <div
                            key={task.id}
                            className="flex flex-col gap-2 rounded-2xl border border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div>
                              <p className="text-sm font-semibold">{task.title}</p>
                              <p className="text-xs text-muted">Due {task.due}</p>
                            </div>
                            <Badge
                              tone={
                                done
                                  ? "success"
                                  : task.status === "overdue"
                                    ? "danger"
                                    : "neutral"
                              }
                            >
                              {done
                                ? "Complete"
                                : task.status === "overdue"
                                  ? "Overdue"
                                  : "Open"}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                )}

                {isDemo && (
                  <Card>
                    <SectionLabel title="Historical timeline" />
                    <div className="space-y-3">
                      {TIMELINE_EVENTS.map((event) => {
                        const doc = event.sourceDocumentId
                          ? getDocumentById(event.sourceDocumentId)
                          : null;
                        return (
                          <div
                            key={event.id}
                            className="rounded-2xl border border-border px-3 py-3"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-xs font-semibold text-muted-soft">
                                {event.date}
                              </p>
                              {event.overdue && (
                                <Badge tone="danger">Overdue</Badge>
                              )}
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
                        );
                      })}
                    </div>
                  </Card>
                )}
              </motion.div>
            )}

            {tab === "Intelligence" && (
              <motion.div
                key="intel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="space-y-4"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-danger/15 bg-gradient-to-br from-[#fff1f2] to-white">
                    <SectionLabel title="Risk assessment" />
                    <RiskBadge level={riskLevel} />
                    <p className="mt-3 text-sm text-muted">
                      {isDemo
                        ? "High risk driven by overdue legal opinion, imminent written statement deadline, and land measurement conflict."
                        : `${record.flags.length} active flags influencing operational risk for this matter.`}
                    </p>
                  </Card>
                  <Card>
                    <SectionLabel title="Discrepancy / conflicts" />
                    {isDemo ? (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-2xl bg-[#fbfbfd] p-3">
                          <p className="text-[11px] text-muted">Claimed</p>
                          <p className="font-semibold">
                            {CANONICAL_CASE.claimedArea}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-[#fbfbfd] p-3">
                          <p className="text-[11px] text-muted">Official</p>
                          <p className="font-semibold">
                            {CANONICAL_CASE.officialArea}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted">
                        {record.flags.find(
                          (f) => f.type === "conflicting_information"
                        )?.explanation ||
                          "No material conflicts detected in structured fields."}
                      </p>
                    )}
                  </Card>
                </div>

                <Card>
                  <SectionLabel title="Recommended actions" />
                  <ul className="space-y-2">
                    {(isDemo
                      ? [
                          "Assign or confirm case owner before written statement deadline",
                          "Close internal legal opinion gap (overdue since 8 August)",
                          "Document land area discrepancy in the court response",
                          "Prepare hearing brief for 18 August 2026",
                        ]
                      : [
                          record.nextAction,
                          "Review flagged items with supervisor",
                          "Confirm document completeness",
                          "Update next action due date if needed",
                        ]
                    ).map((a) => (
                      <li
                        key={a}
                        className="rounded-2xl border border-border px-3 py-2.5 text-sm text-muted"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card>
                  <SectionLabel title="Related cases" />
                  <div className="space-y-2">
                    {relatedCases.map((c) => (
                      <Link
                        key={c.internalId}
                        href={`/app/cases/${c.caseId}`}
                        className="block rounded-2xl border border-border px-3 py-3 hover:bg-[#fafafa]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold">{c.caseId}</p>
                          <RiskBadge
                            level={c.risk === "moderate" ? "medium" : c.risk}
                          />
                        </div>
                        <p className="mt-0.5 truncate text-sm text-muted">
                          {c.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </Card>

                <Card>
                  <SectionLabel title="AI reports" />
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Risk brief",
                      "Hearing preparation note",
                      "Leadership summary",
                    ].map((label) => (
                      <Button
                        key={label}
                        variant="secondary"
                        size="sm"
                        disabled={reportBusy === label}
                        onClick={async () => {
                          setReportBusy(label);
                          await new Promise((r) => setTimeout(r, 1200));
                          setReportBusy(null);
                        }}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {reportBusy === label ? "Generating…" : `Generate ${label}`}
                      </Button>
                    ))}
                  </div>
                </Card>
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
                {isDemo ? (
                  REQUIRED_DOCUMENTS.map((doc, i) => (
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
                          <PreviewDocumentButton
                            path={doc.path}
                            title={doc.title}
                            filename={doc.filename}
                          />
                          <Button
                            variant="soft"
                            size="sm"
                            onClick={() => openSourceDrawer(doc.id)}
                          >
                            View extraction
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <SectionLabel title="Documents" />
                    <p className="text-sm text-muted">
                      {record.documentCount} documents linked to this case.
                      Structured extraction previews are available for the demo
                      settlement case.
                    </p>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {Array.from({
                        length: Math.min(6, record.documentCount || 3),
                      }).map((_, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-border px-3 py-3"
                        >
                          <p className="text-sm font-semibold">
                            Case document {i + 1}
                          </p>
                          <p className="text-xs text-muted">
                            Placeholder file · Linked to {record.caseId}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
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
                {(isDemo && activity.length > 0
                  ? activity
                  : [
                      ...syntheticActivity,
                      {
                        id: "sa3",
                        timestamp: record.openedDate,
                        title: "Stage set",
                        description: `Workflow stage set to ${STAGE_LABELS[record.stage]}.`,
                        actor: "CaseOS",
                      },
                    ]
                ).map((item, i) => (
                  <Card key={item.id} delay={i * 0.04} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f4f6] text-muted">
                        {item.title.toLowerCase().includes("hearing") ? (
                          <CalendarDays className="h-4 w-4" />
                        ) : (
                          <UserRound className="h-4 w-4" />
                        )}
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
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {isDemo && (
          <aside className="xl:sticky xl:top-20 xl:self-start">
            <div className="hidden xl:block">
              <CaseInsightRail />
            </div>
            <div className="mt-4 xl:hidden">
              <CaseInsightRail />
            </div>
          </aside>
        )}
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
