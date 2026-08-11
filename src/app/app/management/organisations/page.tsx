"use client";

import Link from "next/link";
import { Building2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ManagementSubnav } from "@/components/management/ManagementSubnav";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getSeedBundle } from "@/lib/seed/generator";

export default function OrganisationsPage() {
  const orgs = getSeedBundle().organisations;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organisations"
        description="Active caseload, risk and resolution performance across MoHPW and affiliated bodies."
      />

      <ManagementSubnav />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {orgs.map((org) => (
          <Card key={org.id} className="p-5" hover>
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold">{org.shortCode}</p>
                  <Badge tone="neutral">{org.activeCases} active</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">{org.name}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5">
                <p className="text-[11px] text-muted">Overdue</p>
                <p className="text-lg font-bold">{org.overdue}</p>
              </div>
              <div className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5">
                <p className="text-[11px] text-muted">High risk</p>
                <p className="text-lg font-bold">{org.highRisk}</p>
              </div>
              <div className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5">
                <p className="text-[11px] text-muted">Avg age</p>
                <p className="text-lg font-bold">{org.avgAgeDays}d</p>
              </div>
              <div className="rounded-2xl bg-[#fbfbfd] px-3 py-2.5">
                <p className="text-[11px] text-muted">Resolution</p>
                <p className="text-lg font-bold">{org.resolutionRate}%</p>
              </div>
            </div>
            <Link
              href={`/app/caseq?organisation=${org.id}`}
              className="mt-4 inline-flex text-sm font-semibold text-accent"
            >
              Open in CaseQ
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
