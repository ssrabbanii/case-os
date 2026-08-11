"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sparkline, BarChart } from "@/components/charts/SimpleCharts";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { usePortfolioMetrics } from "@/lib/app-store";
import { getSeedBundle } from "@/lib/seed/generator";
import { LEADERSHIP_METRICS } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";

export default function ManagementOverviewPage() {
  const { t } = useI18n();
  const metrics = usePortfolioMetrics();
  const seed = getSeedBundle();
  const m = LEADERSHIP_METRICS;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("mgmt.overview")}
        description={t("mgmt.overviewDesc")}
        actions={
          <Link href="/app/intelligence">
            <Button variant="secondary">
              {t("mgmt.openIntel")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <ManagementSubnav />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("home.activeCases")}
          value={metrics.activeCases.toLocaleString()}
          hint="Portfolio total"
          accent="violet"
        />
        <StatCard
          label={t("home.highPriority")}
          value={metrics.highPriority}
          hint={t("home.orgImportance")}
          accent="amber"
          delay={0.05}
        />
        <StatCard
          label={t("common.highRisk")}
          value={metrics.highRisk}
          hint={t("home.risk")}
          accent="rose"
          delay={0.1}
        />
        <StatCard
          label={t("home.awaitingApproval")}
          value={metrics.awaitingApproval}
          hint={t("home.pendingDecisions")}
          accent="cyan"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionLabel title="Trend" description="Awaiting-action trajectory" />
          <Sparkline values={m.trend} />
          <p className="mt-2 text-sm text-muted">
            Pressure is concentrated in legal review and approval queues.
          </p>
        </Card>
        <Card className="p-5 sm:p-6">
          <SectionLabel title="Organisation load" />
          <BarChart
            data={seed.organisations.slice(0, 5).map((o) => ({
              label: o.shortCode,
              value: o.activeCases,
            }))}
          />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-danger/15 bg-gradient-to-br from-[#fff1f2] to-white p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-danger-soft text-danger">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold">{m.bottleneck.title}</p>
              <p className="mt-1 text-sm text-muted">{m.bottleneck.summary}</p>
            </div>
          </div>
          <Link
            href="/app/management/bottlenecks"
            className="mt-4 inline-flex text-sm font-semibold text-accent"
          >
            Review bottleneck detail
          </Link>
        </Card>

        <Card className="p-5 sm:p-6">
          <SectionLabel
            title={t("mgmt.escalations")}
            action={
              <Link
                href="/app/management/escalations"
                className="text-sm font-semibold text-accent"
              >
                {t("common.viewAll")}
              </Link>
            }
          />
          <div className="space-y-2">
            {[
              {
                title: "Court deadline cluster",
                meta: "6 cases · written statements this week",
                tone: "warning" as const,
              },
              {
                title: "High-risk unassigned",
                meta: "3 matters without confirmed owner",
                tone: "danger" as const,
              },
              {
                title: "Cross-agency land disputes",
                meta: "NHA / MoHPW coordination required",
                tone: "violet" as const,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border px-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted">{item.meta}</p>
                </div>
                <Badge tone={item.tone}>{t("common.open")}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
