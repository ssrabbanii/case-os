"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

const initialRules = [
  {
    id: "r1",
    title: "Overdue legal opinion elevates risk",
    description:
      "If internal legal opinion is overdue and a court deadline is within 10 days, set risk to High.",
    enabled: true,
  },
  {
    id: "r2",
    title: "Land measurement conflict",
    description:
      "Flag conflicting_information when claimed area differs from inspection or official record.",
    enabled: true,
  },
  {
    id: "r3",
    title: "Unassigned high-priority cases",
    description:
      "Escalate ownership gaps for priority Critical/High after 48 hours.",
    enabled: true,
  },
  {
    id: "r4",
    title: "Hearing approaching without response",
    description:
      "Create court_hearing_approaching flag when hearing is ≤7 days and response task open.",
    enabled: true,
  },
  {
    id: "r5",
    title: "High workload owner warning",
    description:
      "Warn when assigning to officers marked high capacity with ≥5 overdue tasks.",
    enabled: true,
  },
  {
    id: "r6",
    title: "Duplicate case suspicion",
    description:
      "Compare party + location + gazette references across open abandoned property cases.",
    enabled: false,
  },
  {
    id: "r7",
    title: "No activity for 30 days",
    description: "Auto-flag no_activity_30 on dormant active cases.",
    enabled: true,
  },
  {
    id: "r8",
    title: "Sensitive document access",
    description:
      "Require supervisor acknowledgement when sensitive_document flag is present.",
    enabled: false,
  },
];

export default function RiskRulesPage() {
  const { t } = useI18n();
  const [rules, setRules] = useState(initialRules);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.riskRules")}
        description="Toggle the intelligence rules that drive flags, risk scores and recommended actions."
      />

      <div className="grid gap-3">
        {rules.map((rule) => (
          <Card key={rule.id} className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{rule.title}</p>
                  <Badge tone={rule.enabled ? "success" : "neutral"}>
                    {rule.enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-muted">{rule.description}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={rule.enabled}
                onClick={() =>
                  setRules((list) =>
                    list.map((r) =>
                      r.id === rule.id ? { ...r, enabled: !r.enabled } : r
                    )
                  )
                }
                className={cn(
                  "relative h-8 w-14 shrink-0 rounded-full transition",
                  rule.enabled ? "bg-accent" : "bg-[#e5e7eb]"
                )}
              >
                <span
                  className={cn(
                    "absolute top-1 h-6 w-6 rounded-full bg-white shadow transition",
                    rule.enabled ? "left-7" : "left-1"
                  )}
                />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
