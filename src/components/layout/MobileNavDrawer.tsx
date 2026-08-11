"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  Home,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getCaseHref, useDemoStore } from "@/lib/demo-state";

const nav = [
  { href: "/demo/home", label: "Home", icon: Home },
  { href: "cases", label: "Cases", icon: Briefcase },
  { href: "/demo/intelligence", label: "Intelligence", icon: Sparkles },
  { href: "/demo/search", label: "Search", icon: Search },
];

export function MobileNavDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const caseCreated = useDemoStore((s) => s.caseCreated);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Close menu"
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[2px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-50 flex w-[300px] flex-col bg-white p-5 shadow-[var(--shadow-lift)] lg:hidden"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold">CaseOS</p>
                  <p className="text-xs text-muted">MoHPW</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-xl border border-border p-2 text-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-1">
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
                    : pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium",
                      active
                        ? "bg-primary text-white"
                        : "text-muted hover:bg-[#f7f7f9] hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
