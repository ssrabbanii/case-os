"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileWarning,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge, RiskBadge } from "@/components/ui/Badge";
import {
  useAppStore,
  usePortfolioMetrics,
} from "@/lib/app-store";
import { getSeedBundle } from "@/lib/seed/generator";
import {
  CASE_TYPE_LABELS,
  PRIORITY_LABELS,
  STAGE_LABELS,
  STATUS_LABELS,
  type CaseStage,
  type CaseType,
  type Priority,
} from "@/lib/seed/types";
import { DEMO_USER } from "@/lib/seed/types";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/dashboard/AnimatedNumber";
import { MonthlyActivityChart } from "@/components/dashboard/MonthlyActivityChart";
import { getRoleProfile } from "@/lib/role-profiles";
import { useI18n } from "@/lib/i18n";

export default function HomeDashboardPage() {
  const { t } = useI18n();
  const setNewCaseModalOpen = useAppStore((s) => s.setNewCaseModalOpen);
  const currentUserName = useAppStore((s) => s.currentUserName);
  const currentRole = useAppStore((s) => s.currentRole);
  const metrics = usePortfolioMetrics();
  const seed = getSeedBundle();
  const profile = getRoleProfile(currentRole);
  const firstName = currentUserName.split(" ").slice(-2, -1)[0] || "Arif";

  const hour = 11;
  const greeting =
    hour < 12
      ? t("home.greeting.morning")
      : hour < 18
        ? t("home.greeting.afternoon")
        : t("home.greeting.evening");

  const displayAttention = profile.showApprovals
    ? 27
    : profile.showMinistryMetrics
      ? 34
      : Math.min(14, Math.max(seed.attentionItems.length, 8));

  const bannerClass =
    profile.accentBanner === "insight"
      ? "gradient-insight"
      : profile.accentBanner === "warm"
        ? "gradient-warm"
        : profile.accentBanner === "soft"
          ? "gradient-soft-banner text-foreground"
          : "gradient-welcome";
  const lightBanner = profile.accentBanner === "soft";

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        key={currentRole}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative overflow-hidden rounded-[24px] p-6 sm:p-8",
          bannerClass,
          !lightBanner && "text-white"
        )}
      >
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-16 left-20 h-40 w-40 rounded-full bg-cyan/30 blur-3xl" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p
                className={cn(
                  "text-sm font-semibold",
                  lightBanner ? "text-accent" : "text-white/80"
                )}
              >
                {greeting}, {firstName}
              </p>
              <Badge tone={lightBanner ? "accent" : "dark"} className={!lightBanner ? "bg-white/20 text-white" : undefined}>
                {profile.label}
              </Badge>
            </div>
            <h1 className="mt-2 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
              {profile.homeTitle}
            </h1>
            <p
              className={cn(
                "mt-2 max-w-lg text-sm",
                lightBanner ? "text-muted" : "text-white/85"
              )}
            >
              {profile.homeSubtitle}{" "}
              {t("home.attentionCount", {
                count: displayAttention,
                label: profile.attentionLabel.toLowerCase(),
              })}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/app/caseq?view=${profile.defaultCaseQView}`}>
                <Button
                  className={
                    lightBanner
                      ? undefined
                      : "bg-white text-foreground hover:bg-white/90"
                  }
                >
                  {profile.quickActions[0]}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              {profile.showApprovals ? (
                <Link href="/app/caseq?view=approvals">
                  <Button
                    className={
                      lightBanner
                        ? undefined
                        : "border-white/30 bg-white/15 text-white hover:bg-white/25"
                    }
                    variant="secondary"
                  >
                    {t("home.pendingApprovals")}
                  </Button>
                </Link>
              ) : profile.showMinistryMetrics ? (
                <Link href="/app/management/overview">
                  <Button
                    className={
                      lightBanner
                        ? undefined
                        : "border-white/30 bg-white/15 text-white hover:bg-white/25"
                    }
                    variant="secondary"
                  >
                    {t("home.openManagement")}
                  </Button>
                </Link>
              ) : (
                <Button
                  className={
                    lightBanner
                      ? undefined
                      : "border-white/30 bg-white/15 text-white hover:bg-white/25"
                  }
                  variant="secondary"
                  onClick={() => setNewCaseModalOpen(true)}
                >
                  {t("home.addNewCase")}
                </Button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {(profile.showMinistryMetrics
              ? [
                  [t("common.active"), metrics.activeCases.toLocaleString()],
                  [t("home.highRiskShort"), String(metrics.highRisk)],
                  [t("home.overdue"), String(metrics.overdue)],
                ]
              : profile.showApprovals
                ? [
                    ["Approvals", "27"],
                    ["Team overdue", "9"],
                    ["Hearings", String(metrics.hearingsThisWeek)],
                  ]
                : profile.role === "legal_officer"
                  ? [
                      ["Legal review", "42"],
                      ["Court due", "18"],
                      ["Opinions due", "11"],
                    ]
                  : profile.role === "system_admin"
                    ? [
                        [t("admin.users"), "240"],
                        ["Workflows", "6"],
                        [t("admin.riskRules"), "8"],
                      ]
                    : [
                        [t("home.myCasesShort"), String(metrics.arifCases)],
                        [t("home.needsMe"), "4"],
                        [t("home.highRiskShort"), "2"],
                      ]
            ).map(([l, v]) => (
              <div
                key={l}
                className={cn(
                  "rounded-2xl px-3 py-2.5 backdrop-blur",
                  lightBanner ? "border border-border bg-white/80" : "bg-white/15"
                )}
              >
                <p
                  className={cn(
                    "text-[11px]",
                    lightBanner ? "text-muted" : "text-white/75"
                  )}
                >
                  {l}
                </p>
                <p className="text-xl font-bold">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Metrics */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {[
          {
            label: t("home.activeCases"),
            value: metrics.activeCases,
            hint: t("home.vsLastMonth"),
            icon: Scale,
            accent: "from-[#f5f3ff] to-white",
          },
          {
            label: t("home.needsAction"),
            value: metrics.needsAction,
            hint: t("home.acrossVisibility"),
            icon: FileWarning,
            accent: "from-[#fff7ed] to-white",
          },
          {
            label: t("home.highPriority"),
            value: metrics.highPriority,
            hint: t("home.orgImportance"),
            icon: AlertTriangle,
            accent: "from-[#fef2f2] to-white",
          },
          {
            label: t("home.overdue"),
            value: metrics.overdue,
            hint: t("home.deadlineBreaches"),
            icon: Clock3,
            accent: "from-[#fff1f2] to-white",
          },
          {
            label: t("home.hearingsThisWeek"),
            value: metrics.hearingsThisWeek,
            hint: t("home.courtCalendar"),
            icon: CalendarDays,
            accent: "from-[#ecfeff] to-white",
          },
          {
            label: t("home.awaitingApproval"),
            value: profile.showApprovals
              ? 27
              : metrics.awaitingApproval > 100
                ? 27
                : metrics.awaitingApproval,
            hint: t("home.pendingDecisions"),
            icon: CheckCircle2,
            accent: "from-[#eff6ff] to-white",
          },
        ].map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={cn(
                "rounded-[16px] border border-border bg-gradient-to-br p-4 shadow-[var(--shadow-soft)]",
                m.accent
              )}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-muted">{m.label}</p>
                <Icon className="h-4 w-4 text-muted-soft" />
              </div>
              <p className="mt-2 text-3xl font-bold tracking-tight">
                <AnimatedNumber value={m.value} />
              </p>
              <p className="mt-1 text-xs text-muted-soft">{m.hint}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <Card className="p-5 sm:p-6">
          <SectionLabel
            title={t("home.monthlyActivity")}
            description={t("home.monthlyActivityDesc")}
          />
          <MonthlyActivityChart data={seed.metrics.monthlyActivity} />
        </Card>

        <Card className="p-5 sm:p-6">
          <SectionLabel
            title={t("home.caseStage")}
            description={t("home.caseStageDesc")}
            action={
              <Link href="/app/caseq" className="text-sm font-semibold text-accent">
                {t("common.viewAll")}
              </Link>
            }
          />
          <div className="space-y-2.5">
            {(
              [
                "registered",
                "initial_review",
                "assigned",
                "awaiting_information",
                "legal_review",
                "awaiting_approval",
                "court_action",
                "resolution",
                "closed",
              ] as CaseStage[]
            ).map((stage) => {
              const count = seed.metrics.stageCounts[stage] ?? 0;
              const pct = Math.round((count / metrics.activeCases) * 1000) / 10;
              return (
                <Link
                  key={stage}
                  href={`/app/caseq?stage=${stage}`}
                  className="block"
                >
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      {STAGE_LABELS[stage]}
                    </span>
                    <span className="text-muted">
                      {count} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f3f4f6]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, pct * 2.2)}%` }}
                      transition={{ duration: 0.7 }}
                      className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Type + Priority/Risk */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionLabel title={t("home.casesByType")} />
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(CASE_TYPE_LABELS) as CaseType[]).map((type) => (
              <Link
                key={type}
                href={`/app/caseq?type=${type}`}
                className="rounded-2xl border border-border px-3 py-3 transition hover:border-accent/30 hover:bg-accent-soft/20"
              >
                <p className="text-xs text-muted">{CASE_TYPE_LABELS[type]}</p>
                <p className="mt-1 text-lg font-bold">
                  {seed.metrics.typeCounts[type] ?? 0}
                </p>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <SectionLabel
            title={t("home.priorityRisk")}
            description={t("home.priorityRiskDesc")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-soft">
                {t("home.priority")}
              </p>
              {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
                <Link
                  key={p}
                  href={`/app/caseq?priority=${p}`}
                  className="mb-2 flex items-center justify-between rounded-xl bg-[#fbfbfd] px-3 py-2 text-sm"
                >
                  <span>{PRIORITY_LABELS[p]}</span>
                  <span className="font-bold">
                    {seed.metrics.priorityCounts[p] ?? 0}
                  </span>
                </Link>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-soft">
                {t("home.risk")}
              </p>
              {(["high", "moderate", "low"] as const).map((r) => (
                <Link
                  key={r}
                  href={`/app/caseq?risk=${r}`}
                  className="mb-2 flex items-center justify-between rounded-xl bg-[#fbfbfd] px-3 py-2 text-sm"
                >
                  <RiskBadge level={r === "moderate" ? "medium" : r} />
                  <span className="font-bold">
                    {seed.metrics.riskCounts[r] ?? 0}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Needs attention */}
      <Card className="p-5 sm:p-6">
        <SectionLabel
          title={t("home.needsAttention")}
          description={`Priority queue for ${DEMO_USER.name}`}
          action={
            <Link href="/app/caseq?view=action" className="text-sm font-semibold text-accent">
              {t("home.openCaseQ")}
            </Link>
          }
        />
        <div className="space-y-2">
          {seed.attentionItems.slice(0, 5).map((c) => (
            <Link
              key={c.internalId}
              href={`/app/cases/${c.caseId}`}
              className="flex flex-col gap-2 rounded-[16px] border border-border p-4 transition hover:border-accent/30 hover:bg-accent-soft/15 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{c.caseId}</p>
                  <Badge tone="violet">{CASE_TYPE_LABELS[c.caseType]}</Badge>
                  <RiskBadge level={c.risk === "moderate" ? "medium" : c.risk} />
                </div>
                <p className="mt-1 truncate text-sm text-muted">{c.title}</p>
                <p className="mt-1 text-xs text-muted-soft">
                  {c.flags[0]?.label || c.nextAction} · Due {c.nextActionDueDate}
                </p>
              </div>
              <Badge tone="neutral">{STATUS_LABELS[c.status]}</Badge>
            </Link>
          ))}
        </div>
      </Card>

      {/* My cases + activity */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionLabel
            title={t("home.myCases")}
            action={
              <Link href="/app/caseq?view=my" className="text-sm font-semibold text-accent">
                {t("common.viewAll")}
              </Link>
            }
          />
          <div className="space-y-2">
            {seed.arifCases.slice(0, 5).map((c) => (
              <Link
                key={c.internalId}
                href={`/app/cases/${c.caseId}`}
                className="block rounded-2xl border border-border px-3 py-3 hover:bg-[#fafafa]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{c.caseId}</p>
                  <span className="text-xs text-muted">{c.nextActionDueDate}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-muted">{c.primaryParty}</p>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <SectionLabel title={t("home.upcomingEvents")} />
          <div className="space-y-3">
            {[
              {
                title: "Hearing — Settlement matters",
                meta: "18 Aug 2026 · 10:30 AM",
                tone: "accent" as const,
              },
              {
                title: "Written statement deadline cluster",
                meta: "14 Aug 2026 · 6 cases",
                tone: "warning" as const,
              },
              {
                title: "Supervisor reviews pending",
                meta: "Today · Legal Affairs",
                tone: "violet" as const,
              },
              {
                title: "Migration batch quality review",
                meta: "912 records need review",
                tone: "neutral" as const,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start justify-between gap-3 rounded-2xl bg-[#fbfbfd] px-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted">{item.meta}</p>
                </div>
                <Badge tone={item.tone}>{t("common.open")}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
