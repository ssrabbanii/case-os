"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge, RiskBadge } from "@/components/ui/Badge";
import { useAllCases } from "@/lib/app-store";
import { CASE_TYPE_LABELS } from "@/lib/seed/types";

const groups = [
  {
    id: "court",
    title: "Court deadline cluster",
    description: "Hearings and written statements requiring immediate coordination.",
    filter: (c: { hearingDate?: string; flags: { type: string }[] }) =>
      Boolean(c.hearingDate) ||
      c.flags.some((f) => f.type === "court_hearing_approaching"),
  },
  {
    id: "overdue",
    title: "Overdue legal / officer actions",
    description: "Deadline breaches and overdue officer actions.",
    filter: (c: { flags: { type: string }[] }) =>
      c.flags.some((f) =>
        ["deadline_overdue", "officer_action_overdue", "legal_opinion_missing"].includes(
          f.type
        )
      ),
  },
  {
    id: "risk",
    title: "High-risk escalations",
    description: "High-risk matters already escalated or awaiting leadership.",
    filter: (c: { risk: string; status: string }) =>
      c.risk === "high" && (c.status === "escalated" || c.status === "awaiting_approval"),
  },
  {
    id: "unassigned",
    title: "Ownership gaps",
    description: "Cases without a confirmed owner.",
    filter: (c: { ownerName: string; ownerId: string }) =>
      !c.ownerId || c.ownerName === "Unassigned",
  },
];

export default function EscalationsPage() {
  const allCases = useAllCases();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Escalations"
        description="Grouped matters that need supervisory or leadership attention."
      />

      <ManagementSubnav />

      <div className="space-y-5">
        {groups.map((group) => {
          const items = allCases.filter(group.filter).slice(0, 5);
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <SectionLabel
                title={group.title}
                description={group.description}
                action={
                  <Badge tone="warning">{items.length}+ shown</Badge>
                }
              />
              <div className="space-y-2">
                {items.length === 0 ? (
                  <p className="text-sm text-muted">No cases in this group.</p>
                ) : (
                  items.map((c) => (
                    <Link
                      key={c.internalId}
                      href={`/app/cases/${c.caseId}`}
                      className="flex flex-col gap-2 rounded-2xl border border-border px-3 py-3 hover:bg-[#fafafa] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{c.caseId}</p>
                          <Badge tone="violet">
                            {CASE_TYPE_LABELS[c.caseType]}
                          </Badge>
                          <RiskBadge
                            level={c.risk === "moderate" ? "medium" : c.risk}
                          />
                        </div>
                        <p className="mt-1 truncate text-sm text-muted">
                          {c.title}
                        </p>
                        <p className="text-xs text-muted-soft">
                          Owner: {c.ownerName} · {c.nextAction}
                        </p>
                      </div>
                      <Badge tone="danger">Escalate</Badge>
                    </Link>
                  ))
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
