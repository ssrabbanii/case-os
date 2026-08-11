"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

const templates = [
  {
    title: "Abandoned Property",
    stages: 9,
    active: true,
    description: "Canonical MoHPW abandoned property / settlement workflow.",
  },
  {
    title: "Land Dispute",
    stages: 8,
    active: true,
    description: "Inter-agency land conflict with inspection checkpoints.",
  },
  {
    title: "Contractor Claim",
    stages: 7,
    active: true,
    description: "PWD contractor claim review and approval path.",
  },
  {
    title: "Administrative Matter",
    stages: 6,
    active: false,
    description: "Lightweight administrative case template.",
  },
];

const abandonedStages = [
  "Registered",
  "Initial Review",
  "Assigned",
  "Awaiting Information",
  "Legal Review",
  "Awaiting Approval",
  "Court Action",
  "Resolution",
  "Closed",
];

export default function AdminWorkflowsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.workflows")}
        description="Configure stage sequences used across the ministry. Abandoned Property includes a visual builder preview."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {templates.map((tpl) => (
          <Card key={tpl.title} className="p-5" hover>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{tpl.title}</p>
                <p className="mt-1 text-sm text-muted">{tpl.description}</p>
              </div>
              <Badge tone={tpl.active ? "success" : "neutral"}>
                {tpl.active ? t("common.active") : "Draft"}
              </Badge>
            </div>
            <p className="mt-4 text-xs text-muted-soft">{tpl.stages} stages</p>
          </Card>
        ))}
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel
          title="Visual builder — Abandoned Property"
          description="Current stage highlighted for the demo settlement case"
        />
        <div className="mt-2 flex flex-col gap-3">
          {abandonedStages.map((stage, i) => {
            const current = stage === "Legal Review";
            return (
              <div key={stage} className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    current
                      ? "bg-primary text-white"
                      : i < 4
                        ? "bg-success-soft text-success"
                        : "bg-[#f3f4f6] text-muted"
                  )}
                >
                  {i + 1}
                </div>
                <div
                  className={cn(
                    "flex-1 rounded-2xl border px-4 py-3",
                    current
                      ? "border-accent/40 bg-accent-soft/30"
                      : "border-border bg-white"
                  )}
                >
                  <p className="font-semibold">{stage}</p>
                  {current && (
                    <p className="text-xs text-muted">
                      Current for Settlement Case No. 317/2026
                    </p>
                  )}
                </div>
                {i < abandonedStages.length - 1 && (
                  <div className="hidden w-8 border-t border-dashed border-border sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
