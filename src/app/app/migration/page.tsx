"use client";

import { Database, FileWarning, CheckCircle2, Clock3 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { GradientBanner } from "@/components/ui/GradientBanner";
import { useI18n } from "@/lib/i18n";

const batches = [
  {
    id: "MB-2026-041",
    name: "Abandoned property legacy files — Dhaka",
    total: 4200,
    imported: 4012,
    review: 142,
    failed: 46,
    status: "In progress",
  },
  {
    id: "MB-2026-038",
    name: "Settlement court index 2018–2022",
    total: 2800,
    imported: 2688,
    review: 91,
    failed: 21,
    status: "In progress",
  },
  {
    id: "MB-2026-033",
    name: "PWD contractor claims archive",
    total: 1900,
    imported: 1840,
    review: 48,
    failed: 12,
    status: "Quality hold",
  },
  {
    id: "MB-2026-029",
    name: "NHA plot correspondence pack",
    total: 1500,
    imported: 1472,
    review: 22,
    failed: 6,
    status: "Complete",
  },
  {
    id: "MB-2026-024",
    name: "Internal legal memo digitisation",
    total: 2200,
    imported: 2030,
    review: 148,
    failed: 22,
    status: "In progress",
  },
];

const qualityIssues = [
  {
    title: "Missing court reference",
    count: 312,
    severity: "high",
  },
  {
    title: "Party name normalisation required",
    count: 248,
    severity: "medium",
  },
  {
    title: "Duplicate suspected",
    count: 183,
    severity: "high",
  },
  {
    title: "Incomplete location fields",
    count: 169,
    severity: "medium",
  },
];

export default function MigrationPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <GradientBanner
        variant="soft"
        title={t("migration.title")}
        description={t("migration.description")}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-accent shadow-sm">
          <Database className="h-6 w-6" />
        </div>
      </GradientBanner>

      <PageHeader
        title="Migration portfolio"
        description="Target volume and current import health for the ministry digitisation programme."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Target records" value="15,000" accent="violet" />
        <StatCard
          label="Imported"
          value="13,842"
          hint="Clean + staged"
          accent="green"
          delay={0.04}
        />
        <StatCard
          label="Needs review"
          value="912"
          hint="Exception queue"
          accent="amber"
          delay={0.08}
        />
        <StatCard
          label="Duplicates"
          value="183"
          hint="Suspected matches"
          accent="rose"
          delay={0.12}
        />
        <StatCard
          label="Failed"
          value="63"
          hint="Requires remapping"
          accent="indigo"
          delay={0.16}
        />
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel title="Batches" description="Active and recent import runs" />
        <div className="space-y-3">
          {batches.map((b) => (
            <div
              key={b.id}
              className="rounded-[16px] border border-border px-4 py-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{b.id}</p>
                    <Badge
                      tone={
                        b.status === "Complete"
                          ? "success"
                          : b.status === "Quality hold"
                            ? "warning"
                            : "accent"
                      }
                    >
                      {b.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{b.name}</p>
                </div>
                <p className="text-sm text-muted">
                  {b.imported.toLocaleString()} / {b.total.toLocaleString()}
                </p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f3f4f6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
                  style={{ width: `${Math.round((b.imported / b.total) * 100)}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  Imported {b.imported}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5 text-warning" />
                  Review {b.review}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileWarning className="h-3.5 w-3.5 text-danger" />
                  Failed {b.failed}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <SectionLabel
          title="Data quality"
          description="Issues blocking clean promotion into the live portfolio"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {qualityIssues.map((q) => (
            <div
              key={q.title}
              className="flex items-center justify-between rounded-2xl border border-border px-4 py-3"
            >
              <div>
                <p className="font-semibold">{q.title}</p>
                <p className="text-xs text-muted">Requires digitisation review</p>
              </div>
              <Badge tone={q.severity === "high" ? "danger" : "warning"}>
                {q.count}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
