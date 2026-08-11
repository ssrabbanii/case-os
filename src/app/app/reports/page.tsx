"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileBarChart2,
  Sparkles,
  X,
  Download,
  Printer,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BarChart, Sparkline, StatusStack } from "@/components/charts/SimpleCharts";
import { cn } from "@/lib/utils";
import { usePortfolioMetrics } from "@/lib/app-store";
import { getSeedBundle } from "@/lib/seed/generator";
import { LEADERSHIP_METRICS } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";

const templates = [
  {
    id: "weekly-ops",
    title: "Weekly operations brief",
    description: "Active cases, overdue actions and hearings for leadership.",
    audience: "Leadership",
  },
  {
    id: "legal-bottleneck",
    title: "Legal review bottleneck",
    description: "Cases waiting in legal review with age and risk profile.",
    audience: "Legal",
  },
  {
    id: "court-calendar",
    title: "Court calendar digest",
    description: "Upcoming hearings and written statement deadlines.",
    audience: "Court coordination",
  },
  {
    id: "org-comparison",
    title: "Organisation comparison",
    description: "Workload, risk and resolution rates across agencies.",
    audience: "Ministry",
  },
  {
    id: "officer-workload",
    title: "Officer workload report",
    description: "Capacity, overdue tasks and high-risk ownership.",
    audience: "Supervisors",
  },
  {
    id: "migration-quality",
    title: "Migration quality snapshot",
    description: "Batch progress, exceptions and data quality flags.",
    audience: "Digitisation",
  },
];

export default function ReportsPage() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"templates" | "mine">("templates");
  const [generating, setGenerating] = useState<string | null>(null);
  const [genStep, setGenStep] = useState(0);
  const [preview, setPreview] = useState<(typeof templates)[number] | null>(null);
  const metrics = usePortfolioMetrics();
  const seed = getSeedBundle();
  const m = LEADERSHIP_METRICS;

  const generate = async (tpl: (typeof templates)[number]) => {
    setGenerating(tpl.id);
    setGenStep(0);
    for (let i = 0; i < 4; i++) {
      setGenStep(i);
      await new Promise((r) => setTimeout(r, 700));
    }
    setGenerating(null);
    setPreview(tpl);
  };

  const genSteps = [
    t("reports.step1"),
    t("reports.step2"),
    t("reports.step3"),
    t("reports.step4"),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("reports.title")}
        description={t("reports.description")}
      />

      <div className="flex gap-2">
        {(
          [
            ["templates", t("reports.templates")],
            ["mine", t("reports.myReports")],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5",
              tab === id
                ? "bg-primary text-white"
                : "border border-border bg-white text-muted hover:border-accent/40"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "templates" && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((tpl) => (
            <Card
              key={tpl.id}
              className="flex cursor-pointer flex-col p-5 transition hover:-translate-y-1 hover:border-accent/30 hover:shadow-[var(--shadow-lift)]"
              hover
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
                <FileBarChart2 className="h-5 w-5" />
              </div>
              <p className="mt-4 font-semibold">{tpl.title}</p>
              <p className="mt-1 flex-1 text-sm text-muted">{tpl.description}</p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <Badge tone="violet">{tpl.audience}</Badge>
                <Button
                  size="sm"
                  disabled={generating === tpl.id}
                  onClick={() => generate(tpl)}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {generating === tpl.id
                    ? t("common.generating")
                    : t("common.generate")}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "mine" && (
        <Card className="p-5 sm:p-6">
          <SectionLabel title={t("reports.saved")} />
          <div className="space-y-2">
            {["August leadership pack", "Legal review backlog — draft", "Arif Rahman caseload note"].map(
              (title, i) => (
                <button
                  key={title}
                  onClick={() => generate(templates[i]!)}
                  className="flex w-full cursor-pointer flex-col gap-2 rounded-2xl border border-border px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft/20 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-xs text-muted">{t("reports.clickRegenerate")}</p>
                  </div>
                  <Badge tone="success">{t("reports.ready")}</Badge>
                </button>
              )
            )}
          </div>
        </Card>
      )}

      <AnimatePresence>
        {generating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-sm"
          >
            <div className="w-[min(420px,calc(100%-2rem))] rounded-[24px] bg-white p-6 shadow-[var(--shadow-lift)]">
              <p className="text-lg font-bold">{t("reports.preparing")}</p>
              <div className="mt-4 space-y-2 text-sm">
                {genSteps.map((label, i) => (
                  <div
                    key={label}
                    className={cn(
                      "rounded-xl px-3 py-2.5 font-medium",
                      i <= genStep
                        ? "bg-success-soft text-success"
                        : "bg-[#f3f4f6] text-muted"
                    )}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {preview && (
          <>
            <motion.button
              aria-label="Close report"
              className="fixed inset-0 z-50 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreview(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed inset-3 z-50 mx-auto flex max-w-4xl flex-col overflow-hidden rounded-[24px] border border-border bg-[#f3f4f6] shadow-[var(--shadow-lift)] sm:inset-y-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {t("reports.generated")}
                  </p>
                  <h2 className="text-lg font-bold">{preview.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm">
                    <Download className="h-3.5 w-3.5" /> {t("common.export")}
                  </Button>
                  <Button variant="secondary" size="sm">
                    <Printer className="h-3.5 w-3.5" /> {t("common.print")}
                  </Button>
                  <button
                    onClick={() => setPreview(null)}
                    className="rounded-full p-2 text-muted hover:bg-black/[0.04]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                {/* Page 1 */}
                <section className="overflow-hidden rounded-[20px] border border-border bg-white shadow-sm">
                  <div className="gradient-welcome px-6 py-8 text-white">
                    <Badge tone="dark" className="bg-white/20 text-white">
                      {t("reports.page1")}
                    </Badge>
                    <h3 className="mt-4 text-3xl font-bold">{preview.title}</h3>
                    <p className="mt-2 max-w-xl text-white/85">{preview.description}</p>
                    <p className="mt-6 text-sm text-white/75">
                      Ministry of Housing and Public Works · Generated 11 Aug 2026 · CaseOS
                    </p>
                  </div>
                  <div className="grid gap-3 p-6 sm:grid-cols-4">
                    {[
                      [t("home.activeCases"), metrics.activeCases.toLocaleString()],
                      [t("home.needsAction"), String(metrics.needsAction)],
                      [t("home.overdue"), String(metrics.overdue)],
                      [t("home.hearingsThisWeek"), String(metrics.hearingsThisWeek)],
                    ].map(([l, v]) => (
                      <div key={l} className="rounded-2xl bg-[#fbfbfd] p-4">
                        <p className="text-xs text-muted">{l}</p>
                        <p className="mt-1 text-2xl font-bold">{v}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Page 2 */}
                <section className="rounded-[20px] border border-border bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">{t("reports.page2")}</h3>
                    <Badge tone="accent">{t("reports.charts")}</Badge>
                  </div>
                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-2xl border border-border p-4">
                      <p className="mb-3 text-sm font-semibold">{t("home.monthlyActivity")}</p>
                      <BarChart
                        data={seed.metrics.monthlyActivity.slice(-6).map((d) => ({
                          label: d.month,
                          value: d.opened,
                        }))}
                      />
                    </div>
                    <div className="rounded-2xl border border-border p-4">
                      <p className="mb-3 text-sm font-semibold">{t("intel.casesByStatus")}</p>
                      <StatusStack data={m.statusBreakdown} />
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl bg-accent-soft/40 p-4 text-sm text-muted">
                    <strong className="text-foreground">{t("reports.dataSources")}:</strong> CaseOS
                    active portfolio ({metrics.activeCases.toLocaleString()} cases),
                    monthly activity series, status aggregation engine.
                  </div>
                </section>

                {/* Page 3 */}
                <section className="rounded-[20px] border border-border bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">{t("reports.page3")}</h3>
                    <Badge tone="danger">{t("home.priority")}</Badge>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {seed.attentionItems.slice(0, 4).map((c) => (
                      <div
                        key={c.internalId}
                        className="rounded-2xl border border-border bg-gradient-to-br from-[#fff1f2] to-white p-4"
                      >
                        <p className="font-semibold">{c.caseId}</p>
                        <p className="mt-1 text-sm text-muted">{c.title}</p>
                        <p className="mt-2 text-xs text-danger">
                          {c.flags[0]?.label || c.nextAction}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl border border-border p-4">
                    <p className="mb-2 text-sm font-semibold">{t("intel.workloadTrend")}</p>
                    <Sparkline values={m.trend} />
                  </div>
                  <div className="mt-4 rounded-2xl bg-warning-soft/50 p-4 text-sm text-muted">
                    <strong className="text-foreground">{t("reports.dataSources")}:</strong> Case
                    flags, deadline engine, attention queue for Senior Case Officer
                    visibility scope.
                  </div>
                </section>

                {/* Page 4 */}
                <section className="rounded-[20px] border border-border bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">{t("reports.page4")}</h3>
                    <Badge tone="success">{t("reports.actions")}</Badge>
                  </div>
                  <ol className="space-y-3 text-sm">
                    {[
                      "Prioritise legal opinions sitting in front of court deadlines within 7 days.",
                      "Rebalance high-risk land matters away from overloaded officers where capacity is High.",
                      "Escalate inactive 30+ day cases in Land Administration and Legal Affairs.",
                      "Keep Settlement Case No. 317/2026 on the hearing readiness watchlist through 18 Aug.",
                    ].map((item, i) => (
                      <li
                        key={item}
                        className="flex gap-3 rounded-2xl bg-[#fbfbfd] px-4 py-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 rounded-2xl gradient-soft-banner p-4 text-sm">
                    <p className="font-semibold">{t("reports.evidenceBase")}</p>
                    <p className="mt-1 text-muted">
                      Based on {metrics.activeCases.toLocaleString()} active cases,{" "}
                      {metrics.needsAction} needs-action items,{" "}
                      {metrics.hearingsThisWeek} hearings this week, organisation
                      comparison metrics and CaseOS bottleneck model. Confidence: High.
                    </p>
                  </div>
                </section>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
