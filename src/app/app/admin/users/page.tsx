"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getSeedBundle } from "@/lib/seed/generator";
import { ROLE_LABELS } from "@/lib/seed/types";
import { useI18n } from "@/lib/i18n";

export default function AdminUsersPage() {
  const { t } = useI18n();
  const officers = getSeedBundle().officers.slice(0, 40);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.users")}
        description="Officer directory from the seeded ministry workforce. Use role switching in the shell for demo perspectives."
      />

      <div className="flex flex-wrap gap-2">
        {[
          ["/app/admin/workflows", t("admin.workflows")],
          ["/app/admin/risk-rules", t("admin.riskRules")],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-border bg-[#fbfbfd] text-xs uppercase tracking-wider text-muted-soft">
              <tr>
                {[
                  "Name",
                  "Role",
                  "Designation",
                  "Active cases",
                  "Capacity",
                  "Email",
                ].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {officers.map((o) => (
                <tr key={o.id} className="border-b border-border/70">
                  <td className="px-4 py-3 font-semibold">{o.name}</td>
                  <td className="px-4 py-3">
                    <Badge tone="violet">{ROLE_LABELS[o.role]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted">{o.designation}</td>
                  <td className="px-4 py-3">{o.activeCases}</td>
                  <td className="px-4 py-3">
                    <Badge
                      tone={
                        o.capacity === "high"
                          ? "danger"
                          : o.capacity === "moderate"
                            ? "warning"
                            : "success"
                      }
                    >
                      {o.capacity}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-muted">{o.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
