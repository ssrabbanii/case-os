"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Inbox } from "lucide-react";
import { GradientBanner } from "@/components/ui/GradientBanner";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { StatusPill, Badge } from "@/components/ui/Badge";
import { CANONICAL_CASE, ROLE_LABELS } from "@/lib/demo-data";
import { useDemoStore, getCaseHref } from "@/lib/demo-state";

export default function HomePage() {
  const router = useRouter();
  const role = useDemoStore((s) => s.role);
  const caseCreated = useDemoStore((s) => s.caseCreated);
  const ownerName = useDemoStore((s) => s.ownerName);
  const caseStatus = useDemoStore((s) => s.caseStatus);
  const nextAction = useDemoStore((s) => s.nextAction);
  const activity = useDemoStore((s) => s.activity);
  const responseSubmitted = useDemoStore((s) => s.responseSubmitted);
  const supervisorApproved = useDemoStore((s) => s.supervisorApproved);

  const isSupervisor =
    role === "supervisor" || role === "department_head";
  const isLeadership = role === "ministry_leadership";
  const hasActiveCase = caseCreated && Boolean(ownerName);

  useEffect(() => {
    if (isLeadership) {
      router.replace("/demo/intelligence");
    }
  }, [isLeadership, router]);

  if (isLeadership) {
    return null;
  }

  const greetingHour = new Date().getHours();
  const greeting =
    greetingHour < 12
      ? "Good morning"
      : greetingHour < 18
        ? "Good afternoon"
        : "Good evening";

  if (isSupervisor && hasActiveCase) {
    const awaiting = responseSubmitted && !supervisorApproved;
    return (
      <div className="space-y-6">
        <GradientBanner
          variant="insight"
          title={
            awaiting
              ? "You have 1 case awaiting review"
              : "Department supervision workspace"
          }
          description={
            awaiting
              ? "Settlement Case No. 317/2026 is waiting for supervisor approval."
              : "Monitor approvals, overdue actions and upcoming hearings."
          }
          actions={
            awaiting ? (
              <Link href={getCaseHref()}>
                <Button className="bg-white text-foreground hover:bg-white/90">
                  Review case
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : undefined
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Active department cases" value={1} accent="violet" />
          <StatCard
            label="Pending approvals"
            value={awaiting ? 1 : 0}
            accent="amber"
          />
          <StatCard label="Overdue actions" value={1} accent="rose" />
          <StatCard label="Upcoming hearings" value={1} accent="cyan" />
        </div>

        <Card>
          <SectionLabel title="Cases requiring attention" />
          <Link
            href={getCaseHref()}
            className="flex flex-col gap-3 rounded-[18px] border border-border p-4 transition hover:border-accent/30 hover:bg-accent-soft/20 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{CANONICAL_CASE.title}</p>
                <StatusPill status={caseStatus} />
              </div>
              <p className="mt-1 text-sm text-muted">
                {awaiting
                  ? "Awaiting supervisor approval"
                  : "Assigned · monitoring active deadlines"}
              </p>
            </div>
            <Button variant="secondary" size="sm">
              Open
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <GradientBanner
        variant="soft"
        title={greeting}
        description={
          hasActiveCase
            ? "Your case workspace is live and one case requires attention."
            : caseCreated
              ? "A case record exists. Assign an owner to activate your dashboard."
              : "Your workspace is ready. Add your first case to begin."
        }
        actions={
          !caseCreated ? (
            <Link href="/demo/upload">
              <Button>
                Add your first case
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : !ownerName ? (
            <Link href={getCaseHref()}>
              <Button>
                Open case and assign owner
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link href={getCaseHref()}>
              <Button>
                Continue case work
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )
        }
      >
        <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-sm backdrop-blur">
          <p className="font-semibold">
            {role ? ROLE_LABELS[role] : "Case Officer"}
          </p>
          <p className="text-muted">Ministry of Housing and Public Works</p>
        </div>
      </GradientBanner>

      {!hasActiveCase ? (
        <EmptyState
          icon={<Inbox className="h-5 w-5" />}
          title={
            caseCreated
              ? "Case created — assignment needed"
              : "No active cases yet"
          }
          description={
            caseCreated
              ? "Assign Md. Arif Rahman as case owner to populate Home with deadlines and next actions."
              : "Upload the six sample documents to create Settlement Case No. 317/2026."
          }
          action={
            <Link href={caseCreated ? getCaseHref() : "/demo/upload"}>
              <Button>{caseCreated ? "Go to case" : "Upload documents"}</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Active cases" value={1} accent="violet" delay={0.05} />
            <StatCard
              label="Needs action"
              value={
                nextAction === "approved" || nextAction === "awaiting_supervisor"
                  ? 0
                  : 1
              }
              accent="amber"
              delay={0.1}
            />
            <StatCard
              label="Upcoming hearings"
              value={1}
              accent="cyan"
              delay={0.15}
            />
            <StatCard label="Overdue items" value={1} accent="rose" delay={0.2} />
          </div>

          <Card>
            <SectionLabel
              title="1 case needs your attention"
              action={
                <Link
                  href={getCaseHref()}
                  className="text-sm font-semibold text-accent"
                >
                  View all
                </Link>
              }
            />
            <Link
              href={getCaseHref()}
              className="block rounded-[18px] border border-border p-4 transition hover:border-accent/30 hover:bg-accent-soft/20"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{CANONICAL_CASE.title}</p>
                <StatusPill status={caseStatus} />
              </div>
              <div className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-3">
                <p>
                  Next action:{" "}
                  <span className="font-medium text-foreground">
                    {nextAction === "awaiting_supervisor"
                      ? "Awaiting supervisor"
                      : nextAction === "approved"
                        ? "Hearing preparation"
                        : "Prepare court response"}
                  </span>
                </p>
                <p>
                  Due:{" "}
                  <span className="font-medium text-foreground">
                    {CANONICAL_CASE.writtenStatementDue}
                  </span>
                </p>
                <p>
                  Owner:{" "}
                  <span className="font-medium text-foreground">
                    {ownerName}
                  </span>
                </p>
              </div>
            </Link>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <SectionLabel title="Upcoming deadlines" />
              <div className="space-y-3">
                {[
                  {
                    title: "Court written statement due",
                    date: CANONICAL_CASE.writtenStatementDue,
                    tone: "warning" as const,
                  },
                  {
                    title: "Hearing on 18 August 2026",
                    date: CANONICAL_CASE.nextHearing,
                    tone: "accent" as const,
                  },
                  {
                    title: "Internal legal opinion overdue",
                    date: CANONICAL_CASE.internalLegalOpinionDue,
                    tone: "danger" as const,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-3 rounded-2xl bg-[#fbfbfd] p-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-muted">{item.date}</p>
                    </div>
                    <Badge tone={item.tone}>
                      {item.tone === "danger" ? "Overdue" : "Due"}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionLabel title="Suggested next actions" />
              <div className="rounded-[18px] border border-accent/20 bg-accent-soft/40 p-4">
                <p className="font-semibold">
                  {nextAction === "awaiting_supervisor"
                    ? "Wait for supervisor approval"
                    : nextAction === "approved"
                      ? "Prepare for hearing"
                      : "Upload legal note or mark legal response complete"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {nextAction === "awaiting_supervisor"
                    ? "Your submission is with the supervisor."
                    : nextAction === "approved"
                      ? "Approval is complete. Focus on the 18 August hearing."
                      : "Complete the court response before 14 August 2026."}
                </p>
                {nextAction === "prepare_court_response" && (
                  <Link href={getCaseHref()} className="mt-4 inline-block">
                    <Button size="sm">Open case action</Button>
                  </Link>
                )}
              </div>

              <div className="mt-5">
                <p className="mb-3 text-sm font-semibold">Recent activity</p>
                <div className="space-y-2">
                  {activity.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-border px-3 py-2.5"
                    >
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-soft">{item.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
