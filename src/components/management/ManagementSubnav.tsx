"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Gauge,
  Users,
  AlertTriangle,
  Siren,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

const links = [
  {
    href: "/app/management/organisations",
    labelKey: "mgmt.organisations",
    hintKey: "mgmt.organisationsHint",
    icon: Building2,
    className: "from-[#ede9fe] to-white border-violet/20 hover:border-violet/50",
    iconClass: "bg-violet text-white",
  },
  {
    href: "/app/management/performance",
    labelKey: "mgmt.performance",
    hintKey: "mgmt.performanceHint",
    icon: Gauge,
    className: "from-[#e0f2fe] to-white border-cyan/30 hover:border-cyan/60",
    iconClass: "bg-cyan text-white",
  },
  {
    href: "/app/management/workload",
    labelKey: "mgmt.workload",
    hintKey: "mgmt.workloadHint",
    icon: Users,
    className: "from-[#fce7f3] to-white border-pink/30 hover:border-magenta/50",
    iconClass: "bg-magenta text-white",
  },
  {
    href: "/app/management/bottlenecks",
    labelKey: "mgmt.bottlenecks",
    hintKey: "mgmt.bottlenecksHint",
    icon: AlertTriangle,
    className: "from-[#ffedd5] to-white border-warning/30 hover:border-warning/60",
    iconClass: "bg-warning text-white",
  },
  {
    href: "/app/management/escalations",
    labelKey: "mgmt.escalations",
    hintKey: "mgmt.escalationsHint",
    icon: Siren,
    className: "from-[#fee2e2] to-white border-danger/20 hover:border-danger/50",
    iconClass: "bg-danger text-white",
  },
] as const;

export function ManagementSubnav() {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {links.map((l) => {
        const Icon = l.icon;
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "group flex cursor-pointer items-center gap-3 rounded-[18px] border bg-gradient-to-br p-4 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]",
              l.className,
              active && "ring-2 ring-accent ring-offset-2"
            )}
          >
            <div
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-2xl",
                l.iconClass
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-foreground">{t(l.labelKey)}</p>
              <p className="text-xs text-muted">{t(l.hintKey)}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-foreground" />
          </Link>
        );
      })}
    </div>
  );
}
