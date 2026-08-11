"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Filter, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, RiskBadge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAppStore, useAllCases } from "@/lib/app-store";
import {
  CASE_TYPE_LABELS,
  DEMO_USER,
  PARTY_TYPE_LABELS,
  PRIORITY_LABELS,
  STAGE_LABELS,
  type CaseRecord,
  type Priority,
} from "@/lib/seed/types";
import { cn } from "@/lib/utils";
import { parseCaseQuery } from "@/lib/caseq-search";
import { useI18n } from "@/lib/i18n";

const PAGE_SIZE = 20;

const savedViewIds = [
  "all",
  "my",
  "action",
  "highrisk",
  "overdue",
  "court",
  "approvals",
  "unassigned",
  "recent",
  "closed",
] as const;

export default function CaseQClient() {
  const { t } = useI18n();
  const params = useSearchParams();
  const allCases = useAllCases();
  const setNewCaseModalOpen = useAppStore((s) => s.setNewCaseModalOpen);
  const addSavedView = useAppStore((s) => s.addSavedView);

  const initialView = params.get("view") || "all";
  const [view, setView] = useState(initialView);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: params.get("type") || "",
    status: params.get("status") || "",
    stage: params.get("stage") || "",
    priority: params.get("priority") || "",
    risk: params.get("risk") || "",
    organisation: "",
    flag: "",
  });

  const filtered = useMemo(() => {
    let list = [...allCases];

    if (view === "my") list = list.filter((c) => c.ownerId === DEMO_USER.id);
    if (view === "action")
      list = list.filter(
        (c) =>
          c.flags.some((f) =>
            [
              "deadline_overdue",
              "officer_action_overdue",
              "supervisor_review_required",
            ].includes(f.type)
          ) || c.status === "court_action_due"
      );
    if (view === "highrisk") list = list.filter((c) => c.risk === "high");
    if (view === "overdue")
      list = list.filter((c) =>
        c.flags.some((f) => f.type === "deadline_overdue")
      );
    if (view === "court") list = list.filter((c) => Boolean(c.hearingDate));
    if (view === "approvals")
      list = list.filter((c) => c.status === "awaiting_approval");
    if (view === "unassigned")
      list = list.filter((c) => !c.ownerId || c.ownerName === "Unassigned");
    if (view === "closed") list = list.filter((c) => c.status === "closed");
    if (view === "recent") list = list.slice(0, 80);

    if (filters.type) list = list.filter((c) => c.caseType === filters.type);
    if (filters.status) list = list.filter((c) => c.status === filters.status);
    if (filters.stage) list = list.filter((c) => c.stage === filters.stage);
    if (filters.priority)
      list = list.filter((c) => c.priority === filters.priority);
    if (filters.risk) list = list.filter((c) => c.risk === filters.risk);
    if (filters.organisation)
      list = list.filter((c) => c.organisationId === filters.organisation);
    if (filters.flag)
      list = list.filter((c) => c.flags.some((f) => f.type === filters.flag));

    const parsed = parseCaseQuery(query);
    if (parsed) {
      list = list.filter(parsed);
    } else if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) =>
          c.caseId.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.primaryParty.toLowerCase().includes(q) ||
          c.ownerName.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          (c.courtReference || "").toLowerCase().includes(q) ||
          (c.ministryFileReference || "").toLowerCase().includes(q)
      );
    }

    return list;
  }, [allCases, view, filters, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const clearFilters = () => {
    setFilters({
      type: "",
      status: "",
      stage: "",
      priority: "",
      risk: "",
      organisation: "",
      flag: "",
    });
    setQuery("");
    setView("all");
    setPage(0);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("caseq.title")}
        description={t("caseq.description")}
        actions={
          <Button onClick={() => setNewCaseModalOpen(true)}>
            <Plus className="h-4 w-4" />
            {t("caseq.addNewCase")}
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-full border border-border bg-white px-3">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder={t("caseq.searchPlaceholder")}
            className="h-full w-full bg-transparent text-sm outline-none"
          />
        </div>
        <Button variant="secondary" onClick={() => setFiltersOpen(true)}>
          <Filter className="h-4 w-4" />
          {t("common.filter")}
        </Button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {savedViewIds.map((id) => (
          <button
            key={id}
            onClick={() => {
              setView(id);
              setPage(0);
            }}
            className={cn(
              "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold",
              view === id
                ? "bg-primary text-white"
                : "border border-border bg-white text-muted hover:text-foreground"
            )}
          >
            {t(`caseq.view.${id}`)}
          </button>
        ))}
        <button
          onClick={() =>
            addSavedView({
              id: `custom-${Date.now()}`,
              name: "Custom view",
              filters: { ...filters },
            })
          }
          className="whitespace-nowrap rounded-full border border-dashed border-border-strong px-3.5 py-1.5 text-xs font-semibold text-muted"
        >
          {t("caseq.saveView")}
        </button>
      </div>

      <div className="flex items-center justify-between text-sm text-muted">
        <p>
          <span className="font-semibold text-foreground">
            {t("common.matchingCases", {
              count: filtered.length.toLocaleString(),
            })}
          </span>
        </p>
        {(filters.type || filters.risk || filters.status || query) && (
          <button onClick={clearFilters} className="font-semibold text-accent">
            {t("common.clearAll")}
          </button>
        )}
      </div>

      <div className="hidden overflow-hidden rounded-[16px] border border-border bg-white shadow-[var(--shadow-soft)] xl:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-border bg-[#fbfbfd] text-xs uppercase tracking-wider text-muted-soft">
              <tr>
                {(
                  [
                    "caseq.col.caseId",
                    "caseq.col.case",
                    "caseq.col.party",
                    "caseq.col.type",
                    "caseq.col.officer",
                    "caseq.col.stage",
                    "caseq.col.priority",
                    "caseq.col.risk",
                    "caseq.col.flags",
                    "caseq.col.nextAction",
                    "caseq.col.due",
                  ] as const
                ).map((h) => (
                  <th key={h} className="px-3 py-3 font-semibold">
                    {t(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageItems.map((c) => (
                <CaseRow key={c.internalId} c={c} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 xl:hidden">
        {pageItems.map((c) => (
          <Link
            key={c.internalId}
            href={`/app/cases/${c.caseId}`}
            className="rounded-[16px] border border-border bg-white p-4 shadow-[var(--shadow-soft)]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold">{c.caseId}</p>
              {c.isDemoCase && <Badge tone="accent">{t("caseq.new")}</Badge>}
              <RiskBadge level={c.risk === "moderate" ? "medium" : c.risk} />
            </div>
            <p className="mt-1 text-sm font-medium">{c.title}</p>
            <p className="mt-1 text-sm text-muted">{c.primaryParty}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
              <Badge tone="violet">{CASE_TYPE_LABELS[c.caseType]}</Badge>
              <Badge tone="neutral">{STAGE_LABELS[c.stage]}</Badge>
              <span>
                {t("caseq.owner")}: {c.ownerName}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-soft">
              {c.nextAction} · Due {c.nextActionDueDate}
            </p>
          </Link>
        ))}
      </div>

      {pageItems.length === 0 && (
        <EmptyState
          title={t("caseq.noMatch")}
          description={t("caseq.noMatchDesc")}
          action={
            <Button variant="secondary" onClick={clearFilters}>
              {t("common.clearFilters")}
            </Button>
          }
        />
      )}

      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          size="sm"
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
        >
          {t("common.previous")}
        </Button>
        <p className="text-sm text-muted">
          {t("common.pageOf", { page: page + 1, total: pageCount })}
        </p>
        <Button
          variant="secondary"
          size="sm"
          disabled={page >= pageCount - 1}
          onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
        >
          {t("common.next")}
        </Button>
      </div>

      {filtersOpen && (
        <>
          <button
            className="fixed inset-0 z-50 bg-black/30"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto bg-white p-5 shadow-[var(--shadow-lift)] sm:rounded-l-[24px]">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold">{t("common.filter")}</p>
              <button onClick={() => setFiltersOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterSelect
              label={t("caseq.filter.caseType")}
              allLabel={t("caseq.filter.all")}
              value={filters.type}
              onChange={(v) => {
                setFilters((f) => ({ ...f, type: v }));
                setPage(0);
              }}
              options={Object.entries(CASE_TYPE_LABELS).map(([k, v]) => [k, v])}
            />
            <FilterSelect
              label={t("caseq.filter.status")}
              allLabel={t("caseq.filter.all")}
              value={filters.status}
              onChange={(v) => {
                setFilters((f) => ({ ...f, status: v }));
                setPage(0);
              }}
              options={[
                ["under_review", "Under Review"],
                ["assigned", "Assigned"],
                ["awaiting_information", "Awaiting Information"],
                ["awaiting_approval", "Awaiting Approval"],
                ["court_action_due", "Court Action Due"],
                ["on_hold", "On Hold"],
                ["escalated", "Escalated"],
                ["closed", "Closed"],
              ]}
            />
            <FilterSelect
              label={t("caseq.filter.priority")}
              allLabel={t("caseq.filter.all")}
              value={filters.priority}
              onChange={(v) => {
                setFilters((f) => ({ ...f, priority: v }));
                setPage(0);
              }}
              options={Object.entries(PRIORITY_LABELS).map(([k, v]) => [k, v])}
            />
            <FilterSelect
              label={t("caseq.filter.risk")}
              allLabel={t("caseq.filter.all")}
              value={filters.risk}
              onChange={(v) => {
                setFilters((f) => ({ ...f, risk: v }));
                setPage(0);
              }}
              options={[
                ["high", "High Risk"],
                ["moderate", "Moderate Risk"],
                ["low", "Low Risk"],
              ]}
            />
            <div className="mt-6 flex gap-2">
              <Button variant="secondary" fullWidth onClick={clearFilters}>
                {t("common.clearAll")}
              </Button>
              <Button fullWidth onClick={() => setFiltersOpen(false)}>
                {t("common.apply")}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CaseRow({ c }: { c: CaseRecord }) {
  const { t } = useI18n();
  return (
    <tr className="border-b border-border/70 transition hover:bg-accent-soft/20">
      <td className="px-3 py-3">
        <Link href={`/app/cases/${c.caseId}`} className="font-semibold text-accent">
          {c.caseId}
        </Link>
        {c.isDemoCase && (
          <Badge tone="accent" className="ml-2">
            {t("caseq.new")}
          </Badge>
        )}
      </td>
      <td className="max-w-[220px] truncate px-3 py-3">{c.title}</td>
      <td className="px-3 py-3">
        <p>{c.primaryParty}</p>
        <p className="text-xs text-muted">{PARTY_TYPE_LABELS[c.partyType]}</p>
      </td>
      <td className="px-3 py-3">{CASE_TYPE_LABELS[c.caseType]}</td>
      <td className="px-3 py-3">{c.ownerName}</td>
      <td className="px-3 py-3">{STAGE_LABELS[c.stage]}</td>
      <td className="px-3 py-3">
        <Badge
          tone={
            c.priority === "critical" || c.priority === "high"
              ? "warning"
              : "neutral"
          }
        >
          {PRIORITY_LABELS[c.priority as Priority]}
        </Badge>
      </td>
      <td className="px-3 py-3">
        <RiskBadge
          level={c.risk === "moderate" ? "medium" : (c.risk as "high" | "low")}
        />
      </td>
      <td className="px-3 py-3">
        <div className="flex max-w-[140px] flex-wrap gap-1">
          {c.flags.slice(0, 2).map((f) => (
            <Badge key={f.type} tone="danger">
              {f.label.split(" ")[0]}
            </Badge>
          ))}
        </div>
      </td>
      <td className="max-w-[140px] truncate px-3 py-3 text-muted">
        {c.nextAction}
      </td>
      <td className="whitespace-nowrap px-3 py-3">{c.nextActionDueDate}</td>
    </tr>
  );
}

function FilterSelect({
  label,
  allLabel,
  value,
  onChange,
  options,
}: {
  label: string;
  allLabel: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][] | string[][];
}) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm"
      >
        <option value="">{allLabel}</option>
        {options.map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
}
