"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Home,
  Search,
  Sparkles,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemoStore, getCaseHref } from "@/lib/demo-state";
import { ROLE_LABELS } from "@/lib/demo-data";

const nav = [
  { href: "/demo/home", label: "Home", icon: Home },
  { href: "cases", label: "Cases", icon: Briefcase },
  { href: "/demo/intelligence", label: "Intelligence", icon: Sparkles },
  { href: "/demo/search", label: "Search", icon: Search },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const role = useDemoStore((s) => s.role);
  const caseCreated = useDemoStore((s) => s.caseCreated);

  return (
    <aside
      className={cn(
        "w-[260px] shrink-0 flex-col border-r border-border bg-[#fbfbfd] px-4 py-5",
        className
      )}
    >
      <div className="mb-7 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-base font-bold tracking-tight">CaseOS</p>
          <p className="text-xs text-muted">MoHPW Bangladesh</p>
        </div>
      </div>

      <div className="mb-5 rounded-2xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-medium text-muted-soft">Signed in as</p>
        <p className="mt-0.5 text-sm font-semibold text-foreground">
          {role ? ROLE_LABELS[role] : "Guest"}
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {nav.map((item) => {
          const href =
            item.href === "cases"
              ? caseCreated
                ? getCaseHref()
                : "/demo/upload"
              : item.href;
          const active =
            item.href === "cases"
              ? pathname.startsWith("/demo/cases")
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted hover:bg-white hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-border bg-gradient-to-br from-[#f5f3ff] to-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Demo guide
        </p>
        <p className="mt-1 text-sm text-muted">
          Follow one primary action at a time. Reset anytime from the demo menu.
        </p>
      </div>
    </aside>
  );
}
