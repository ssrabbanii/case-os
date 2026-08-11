"use client";

import { GradientBanner } from "@/components/ui/GradientBanner";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  BarChart,
  Sparkline,
  StatusStack,
} from "@/components/charts/SimpleCharts";
import { CANONICAL_CASE, LEADERSHIP_METRICS } from "@/lib/demo-data";
import { useDemoStore, getCaseHref } from "@/lib/demo-state";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function IntelligencePage() {
  const caseCreated = useDemoStore((s) => s.caseCreated);
  const ownerName = useDemoStore((s) => s.ownerName);
  const m = LEADERSHIP_METRICS;

  return (
    <div className="space-y-6">
      <GradientBanner
        variant="warm"
        title="Ministry oversight"
        description="A calm view of case volume, overdue work and emerging bottlenecks across Housing and Public Works."
      >
        <div className="rounded-2xl glass-card px-4 py-3 text-sm text-white">
          <p className="font-semibold">Live operational pulse</p>
          <p className="text-white/80">Updated for leadership review</p>
        </div>
      </GradientBanner>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active cases"
          value={m.activeCases.toLocaleString()}
          accent="violet"
        />
        <StatCard
          label="Awaiting action"
          value={m.awaitingAction}
          accent="amber"
          delay={0.05}
        />
        <StatCard
          label="Overdue actions"
          value={m.overdueActions}
          accent="rose"
          delay={0.1}
        />
        <StatCard
          label="Hearings this week"
          value={m.hearingsThisWeek}
          accent="cyan"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionLabel
            title="Cases by status"
            description="Distribution across the ministry caseload"
          />
          <StatusStack data={m.statusBreakdown} />
        </Card>

        <Card>
          <SectionLabel
            title="Workload trend"
            description="Cases awaiting action over recent periods"
          />
          <Sparkline values={m.trend} />
          <p className="mt-2 text-sm text-muted">
            Awaiting action has risen steadily, with legal review as the primary
            contributor.
          </p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <Card>
          <SectionLabel title="Department attention" />
          <div className="space-y-3">
            {m.departments.map((dept) => (
              <div
                key={dept.name}
                className="flex items-center justify-between rounded-2xl border border-border px-4 py-3"
              >
                <div>
                  <p className="font-semibold">{dept.name}</p>
                  <p className="text-sm text-muted">Needs leadership focus</p>
                </div>
                <Badge tone="warning">{dept.overdue} overdue</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-danger/15 bg-gradient-to-br from-[#fff1f2] to-white">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-danger-soft text-danger">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold">{m.bottleneck.title}</p>
              <p className="mt-1 text-sm text-muted">{m.bottleneck.summary}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {m.bottleneck.points.map((point) => (
              <li
                key={point}
                className="rounded-2xl bg-white/80 px-3 py-2.5 text-sm text-muted"
              >
                {point}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionLabel title="Recent critical cases" />
          {caseCreated ? (
            <Link
              href={getCaseHref()}
              className="block rounded-[18px] border border-border p-4 transition hover:border-accent/30 hover:bg-accent-soft/20"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{CANONICAL_CASE.title}</p>
                <Badge tone="danger">High Risk</Badge>
              </div>
              <p className="mt-2 text-sm text-muted">
                Written statement due {CANONICAL_CASE.writtenStatementDue} ·
                Owner {ownerName ?? "Unassigned"}
              </p>
              <div className="mt-3">
                <Button size="sm" variant="secondary">
                  Open case
                </Button>
              </div>
            </Link>
          ) : (
            <p className="text-sm text-muted">
              Create the demo case to populate critical case monitoring.
            </p>
          )}
        </Card>

        <Card>
          <SectionLabel title="Overdue actions by department" />
          <BarChart
            data={m.departments.map((d) => ({
              label: d.name,
              value: d.overdue,
            }))}
          />
        </Card>
      </div>
    </div>
  );
}
