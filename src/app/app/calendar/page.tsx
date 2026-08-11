"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock3 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge, RiskBadge } from "@/components/ui/Badge";
import { useAllCases } from "@/lib/app-store";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

type ViewMode = "month" | "week" | "agenda";

export default function CalendarPage() {
  const { t } = useI18n();
  const [view, setView] = useState<ViewMode>("month");
  const allCases = useAllCases();

  const events = useMemo(() => {
    return allCases
      .filter(
        (c) =>
          Boolean(c.hearingDate) ||
          c.flags.some((f) =>
            [
              "deadline_approaching",
              "deadline_overdue",
              "court_hearing_approaching",
            ].includes(f.type)
          )
      )
      .map((c) => ({
        id: c.internalId,
        caseId: c.caseId,
        title: c.title,
        date: c.hearingDate || c.nextActionDueDate,
        kind: c.hearingDate ? ("hearing" as const) : ("deadline" as const),
        risk: c.risk,
        party: c.primaryParty,
        action: c.nextAction,
      }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 60);
  }, [allCases]);

  const upcoming = events.slice(0, 8);
  const weekEvents = events.slice(0, 12);
  const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("calendar.title")}
        description={t("calendar.description")}
        actions={
          <div className="flex gap-1 rounded-full border border-border bg-white p-1">
            {(["month", "week", "agenda"] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setView(mode)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize",
                  view === mode
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground"
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Card className="p-5 sm:p-6">
          {view === "month" && (
            <>
              <SectionLabel
                title="August 2026"
                description="Highlighted days carry hearings or deadline clusters"
              />
              <div className="grid grid-cols-7 gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <p
                    key={d}
                    className="text-center text-[11px] font-semibold uppercase tracking-wider text-muted-soft"
                  >
                    {d}
                  </p>
                ))}
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={`pad-${i}`} />
                ))}
                {monthDays.map((day) => {
                  const hit = events.some((e) => e.date.includes(`${day} Aug`));
                  const hearing = events.some(
                    (e) => e.kind === "hearing" && e.date.includes(`${day} Aug`)
                  );
                  return (
                    <div
                      key={day}
                      className={cn(
                        "min-h-[72px] rounded-2xl border px-2 py-2 text-sm",
                        hit
                          ? "border-accent/30 bg-accent-soft/20"
                          : "border-border bg-[#fbfbfd]"
                      )}
                    >
                      <p className="font-semibold">{day}</p>
                      {hit && (
                        <p className="mt-1 text-[10px] font-semibold text-accent">
                          {hearing ? "Hearing" : "Deadline"}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {view === "week" && (
            <>
              <SectionLabel
                title="This week"
                description="11–17 August 2026 operational window"
              />
              <div className="space-y-2">
                {weekEvents.map((e) => (
                  <Link
                    key={e.id}
                    href={`/app/cases/${e.caseId}`}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-border px-3 py-3 hover:bg-[#fafafa]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold">{e.caseId}</p>
                        <Badge tone={e.kind === "hearing" ? "accent" : "warning"}>
                          {e.kind === "hearing" ? "Hearing" : "Deadline"}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted">{e.title}</p>
                      <p className="mt-1 text-xs text-muted-soft">
                        {e.date} · {e.action}
                      </p>
                    </div>
                    <RiskBadge
                      level={e.risk === "moderate" ? "medium" : e.risk}
                    />
                  </Link>
                ))}
              </div>
            </>
          )}

          {view === "agenda" && (
            <>
              <SectionLabel title="Agenda" description="Chronological list" />
              <div className="space-y-2">
                {events.map((e) => (
                  <Link
                    key={e.id}
                    href={`/app/cases/${e.caseId}`}
                    className="flex gap-3 rounded-2xl border border-border px-3 py-3 hover:bg-[#fafafa]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                      {e.kind === "hearing" ? (
                        <CalendarDays className="h-4 w-4" />
                      ) : (
                        <Clock3 className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {e.caseId} · {e.date}
                      </p>
                      <p className="truncate text-sm text-muted">{e.title}</p>
                      <p className="text-xs text-muted-soft">{e.party}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <SectionLabel title="Upcoming" description="Next priorities" />
            <div className="space-y-2">
              {upcoming.map((e) => (
                <Link
                  key={e.id}
                  href={`/app/cases/${e.caseId}`}
                  className="block rounded-2xl bg-[#fbfbfd] px-3 py-3"
                >
                  <p className="text-sm font-semibold">{e.caseId}</p>
                  <p className="text-xs text-muted">
                    {e.date} · {e.kind}
                  </p>
                </Link>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <SectionLabel title="At a glance" />
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[#ecfeff] p-3">
                <p className="text-xs text-muted">Hearings</p>
                <p className="text-xl font-bold">
                  {events.filter((e) => e.kind === "hearing").length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#fff7ed] p-3">
                <p className="text-xs text-muted">Deadlines</p>
                <p className="text-xl font-bold">
                  {events.filter((e) => e.kind === "deadline").length}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
