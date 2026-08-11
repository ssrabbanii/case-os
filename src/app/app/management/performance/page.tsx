"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { BarChart, Sparkline } from "@/components/charts/SimpleCharts";
import { getSeedBundle } from "@/lib/seed/generator";
import { usePortfolioMetrics } from "@/lib/app-store";
import { STAGE_LABELS, type CaseStage } from "@/lib/seed/types";

export default function PerformancePage() {
  const seed = getSeedBundle();
  const metrics = usePortfolioMetrics();
  const monthly = seed.metrics.monthlyActivity;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance"
        description="Throughput, stage aging and resolution quality across the ministry portfolio."
      />

      <ManagementSubnav />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Resolution rate"
          value="68%"
          hint="Trailing 90 days"
          accent="green"
        />
        <StatCard
          label="Avg days open"
          value="41"
          hint="Active matters"
          accent="violet"
          delay={0.05}
        />
        <StatCard
          label="On-time actions"
          value="74%"
          hint="Against next-action due dates"
          accent="cyan"
          delay={0.1}
        />
        <StatCard
          label="Escalation rate"
          value="6.2%"
          hint="Of active caseload"
          accent="amber"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionLabel
            title="Monthly throughput"
            description="Opened vs resolved"
          />
          <BarChart
            data={monthly.slice(-6).map((m) => ({
              label: m.month,
              value: m.resolved,
            }))}
          />
        </Card>
        <Card className="p-5 sm:p-6">
          <SectionLabel title="Opened trend" />
          <Sparkline values={monthly.map((m) => m.opened)} />
          <p className="mt-3 text-sm text-muted">
            Active portfolio holds {metrics.activeCases.toLocaleString()} cases
            with {metrics.needsAction} currently needing action.
          </p>
        </Card>
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel title="Stage performance" description="Volume by stage" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {(
            [
              "registered",
              "initial_review",
              "assigned",
              "legal_review",
              "awaiting_approval",
              "court_action",
            ] as CaseStage[]
          ).map((stage) => (
            <div
              key={stage}
              className="rounded-2xl border border-border px-3 py-3"
            >
              <p className="text-sm font-semibold">{STAGE_LABELS[stage]}</p>
              <p className="mt-1 text-2xl font-bold">
                {seed.metrics.stageCounts[stage] ?? 0}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
