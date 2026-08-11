"use client";

import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getSeedBundle } from "@/lib/seed/generator";
import { DEMO_USER } from "@/lib/seed/types";
import { cn } from "@/lib/utils";

export default function WorkloadPage() {
  const officers = getSeedBundle().officers;
  const arif = officers.find((o) => o.id === DEMO_USER.id)!;
  const farzana = officers.find((o) => o.id === "officer-farzana")!;
  const spotlight = [arif, farzana, ...officers.filter((o) => o.organisationId === "org-mohpw").slice(0, 8)]
    .filter((o, i, arr) => arr.findIndex((x) => x.id === o.id) === i)
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Officer workload"
        description="Capacity, overdue tasks and high-risk ownership across case officers."
      />

      <ManagementSubnav />

      <Card className="border-accent/20 bg-gradient-to-br from-[#f5f3ff] to-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold">AI recommendation</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Farzana Islam currently carries {farzana.activeCases} active cases
              with {farzana.highRiskCases} high-risk matters and{" "}
              {farzana.overdueTasks} overdue tasks. Capacity is marked{" "}
              <span className="font-semibold text-foreground">high pressure</span>.
              Prefer assigning new abandoned-property matters to Md. Arif Rahman
              (moderate capacity, specialty alignment) until Farzana&apos;s overdue
              queue clears.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {[arif, farzana].map((o) => (
          <Card key={o.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{o.name}</p>
                <p className="text-sm text-muted">{o.designation}</p>
              </div>
              <Badge
                tone={
                  o.capacity === "high"
                    ? "danger"
                    : o.capacity === "moderate"
                      ? "warning"
                      : "success"
                }
              >
                {o.capacity} capacity
              </Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Active", o.activeCases],
                ["High risk", o.highRiskCases],
                ["Overdue", o.overdueTasks],
                ["Hearings", o.upcomingHearings],
              ].map(([l, v]) => (
                <div key={String(l)} className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5">
                  <p className="text-[11px] text-muted">{l}</p>
                  <p className="text-lg font-bold">{v}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              Avg response {o.avgResponseDays} days · {o.email}
            </p>
          </Card>
        ))}
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel title="Team workload board" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-soft">
              <tr>
                {["Officer", "Active", "High risk", "Overdue", "Capacity", "Avg days"].map(
                  (h) => (
                    <th key={h} className="px-3 py-3 font-semibold">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {spotlight.map((o) => (
                <tr key={o.id} className="border-b border-border/70">
                  <td className="px-3 py-3">
                    <p className="font-semibold">{o.name}</p>
                    <p className="text-xs text-muted">{o.designation}</p>
                  </td>
                  <td className="px-3 py-3">{o.activeCases}</td>
                  <td className="px-3 py-3">{o.highRiskCases}</td>
                  <td className="px-3 py-3">{o.overdueTasks}</td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        o.capacity === "high"
                          ? "bg-danger-soft text-danger"
                          : o.capacity === "moderate"
                            ? "bg-warning-soft text-warning"
                            : "bg-success-soft text-success"
                      )}
                    >
                      {o.capacity}
                    </span>
                  </td>
                  <td className="px-3 py-3">{o.avgResponseDays}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
