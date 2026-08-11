"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Sparkles } from "lucide-react";
import { GradientBanner } from "@/components/ui/GradientBanner";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BarChart, Sparkline, StatusStack } from "@/components/charts/SimpleCharts";
import { usePortfolioMetrics, DEMO_CASE_HREF, useAppStore } from "@/lib/app-store";
import { getSeedBundle } from "@/lib/seed/generator";
import { LEADERSHIP_METRICS } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";

export default function IntelligencePage() {
  const { t } = useI18n();
  const metrics = usePortfolioMetrics();
  const seed = getSeedBundle();
  const demoCaseCreated = useAppStore((s) => s.demoCaseCreated);
  const m = LEADERSHIP_METRICS;

  return (
    <div className="space-y-6">
      <GradientBanner
        variant="warm"
        title={t("intel.title")}
        description={t("intel.description")}
        actions={
          <Link href="/app/search">
            <Button className="bg-white text-foreground hover:bg-white/90">
              <Sparkles className="h-4 w-4" />
              {t("intel.askCaseos")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      >
        <div className="rounded-2xl glass-card px-4 py-3 text-sm text-white">
          <p className="font-semibold">{t("intel.livePulse")}</p>
          <p className="text-white/80">
            {metrics.activeCases.toLocaleString()} {t("intel.activeCases")}
          </p>
        </div>
      </GradientBanner>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("home.activeCases")}
          value={metrics.activeCases.toLocaleString()}
          accent="violet"
        />
        <StatCard
          label={t("home.needsAction")}
          value={metrics.needsAction}
          accent="amber"
          delay={0.05}
        />
        <StatCard
          label={t("home.overdue")}
          value={metrics.overdue}
          accent="rose"
          delay={0.1}
        />
        <StatCard
          label={t("home.hearingsThisWeek")}
          value={metrics.hearingsThisWeek}
          accent="cyan"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionLabel
            title={t("intel.casesByStatus")}
            description={t("intel.casesByStatusDesc")}
          />
          <StatusStack data={m.statusBreakdown} />
        </Card>
        <Card>
          <SectionLabel
            title={t("intel.workloadTrend")}
            description={t("intel.workloadTrendDesc")}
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
          <SectionLabel title={t("intel.orgComparison")} />
          <BarChart
            data={seed.organisations.slice(0, 6).map((o) => ({
              label: o.shortCode,
              value: o.activeCases,
            }))}
          />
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
          <Link
            href="/app/management/bottlenecks"
            className="mt-4 inline-flex text-sm font-semibold text-accent"
          >
            {t("intel.openBottleneck")}
          </Link>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionLabel title={t("intel.departmentAttention")} />
          <div className="space-y-3">
            {m.departments.map((dept) => (
              <div
                key={dept.name}
                className="flex items-center justify-between rounded-2xl border border-border px-4 py-3"
              >
                <div>
                  <p className="font-semibold">{dept.name}</p>
                  <p className="text-sm text-muted">{t("intel.needsFocus")}</p>
                </div>
                <Badge tone="warning">
                  {dept.overdue} {t("common.overdue").toLowerCase()}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionLabel title={t("intel.criticalMonitoring")} />
          {demoCaseCreated ? (
            <Link
              href={DEMO_CASE_HREF}
              className="block rounded-[18px] border border-border p-4 transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent-soft/20 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">Settlement Case No. 317/2026</p>
                <Badge tone="danger">{t("common.highRisk")}</Badge>
              </div>
              <p className="mt-2 text-sm text-muted">
                Written statement due 14 August 2026 · Legal opinion overdue
              </p>
              <p className="mt-2 text-xs font-semibold text-accent">
                {t("intel.openCase")}
              </p>
            </Link>
          ) : (
            <div className="space-y-2">
              {seed.attentionItems.slice(0, 3).map((c) => (
                <Link
                  key={c.internalId}
                  href={`/app/cases/${c.caseId}`}
                  className="block rounded-2xl border border-border px-3 py-3 transition hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent-soft/20"
                >
                  <p className="text-sm font-semibold">{c.caseId}</p>
                  <p className="truncate text-xs text-muted">{c.title}</p>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel
          title={t("intel.askCaseos")}
          description={t("intel.suggestedQuestions")}
          action={
            <Link href="/app/search" className="text-sm font-semibold text-accent">
              {t("intel.openChat")}
            </Link>
          }
        />
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            "Why is COS-2026-00317 high risk?",
            "Why is legal review a bottleneck?",
            "Show high-risk cases with hearings this week",
            "Which officers have the highest workload?",
            "What discrepancy was identified in the land area?",
            "What escalations need leadership attention?",
          ].map((q) => (
            <Link
              key={q}
              href="/app/search"
              className="rounded-2xl border border-border bg-[#fbfbfd] px-4 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft/30 hover:shadow-[var(--shadow-soft)]"
            >
              <span className="text-accent">→</span> {q}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
