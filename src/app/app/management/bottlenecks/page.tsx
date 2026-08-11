"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BarChart } from "@/components/charts/SimpleCharts";
import { getSeedBundle } from "@/lib/seed/generator";
import { LEADERSHIP_METRICS } from "@/lib/demo-data";
import { STAGE_LABELS } from "@/lib/seed/types";

const bottlenecks = [
  {
    title: "Legal Review",
    summary: "38% longer than ministry average",
    severity: "critical" as const,
    points: LEADERSHIP_METRICS.bottleneck.points,
    href: "/app/caseq?stage=legal_review",
  },
  {
    title: "Awaiting Approval",
    summary: "Supervisor queues growing in Legal Affairs",
    severity: "high" as const,
    points: [
      "167 cases awaiting approval",
      "Average wait increased to 6.4 days",
      "High-risk share above portfolio baseline",
    ],
    href: "/app/caseq?view=approvals",
  },
  {
    title: "Document completeness",
    summary: "Missing document flags delaying assignment",
    severity: "medium" as const,
    points: [
      "Document-missing flags concentrated in migrated records",
      "Digitisation batches contributing 41% of gaps",
      "Case officers blocked on external responses",
    ],
    href: "/app/caseq?flag=document_missing",
  },
];

export default function BottlenecksPage() {
  const seed = getSeedBundle();
  const stageData = (
    ["legal_review", "awaiting_approval", "awaiting_information", "court_action"] as const
  ).map((s) => ({
    label: STAGE_LABELS[s],
    value: seed.metrics.stageCounts[s] ?? 0,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bottlenecks"
        description="Where work is slowing — with clear paths into CaseQ for remediation."
      />

      <ManagementSubnav />

      <Card className="border-danger/15 bg-gradient-to-br from-[#fff1f2] to-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-danger-soft text-danger">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold">Primary bottleneck: Legal Review</p>
            <p className="mt-1 text-sm text-muted">
              {LEADERSHIP_METRICS.bottleneck.summary}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {bottlenecks.map((b) => (
            <Card key={b.title} className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-lg font-bold">{b.title}</p>
                <Badge
                  tone={
                    b.severity === "critical"
                      ? "danger"
                      : b.severity === "high"
                        ? "warning"
                        : "neutral"
                  }
                >
                  {b.severity}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted">{b.summary}</p>
              <ul className="mt-4 space-y-2">
                {b.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5 text-sm text-muted"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={b.href} className="mt-4 inline-block">
                <Button size="sm" variant="secondary">
                  Open related cases
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        <Card className="p-5 sm:p-6 h-fit">
          <SectionLabel title="Stage pressure" />
          <BarChart data={stageData} />
        </Card>
      </div>
    </div>
  );
}
