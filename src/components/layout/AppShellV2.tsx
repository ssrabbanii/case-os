"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  LayoutList,
  Calendar,
  FileText,
  Sparkles,
  BarChart3,
  Building2,
  Database,
  Settings,
  HelpCircle,
  User,
  Search,
  Bell,
  Plus,
  Menu,
  X,
  ChevronDown,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/app-store";
import { ROLE_LABELS, type AppRole } from "@/lib/seed/types";
import { getRoleProfile } from "@/lib/role-profiles";
import { useI18n } from "@/lib/i18n";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { SourcePreviewDrawer } from "@/components/caseos/SourcePreviewDrawer";
import { PdfPreviewModal } from "@/components/caseos/PdfPreviewModal";
import { AssignmentPanel } from "@/components/caseos/AssignmentPanel";
import { NewCaseModal } from "@/components/caseq/NewCaseModal";
import { NotificationPanel } from "@/components/notifications/NotificationPanel";

const primaryNavDefs = [
  { href: "/app/home", key: "nav.home", icon: Home },
  { href: "/app/caseq", key: "nav.caseq", icon: LayoutList },
  { href: "/app/calendar", key: "nav.calendar", icon: Calendar },
  { href: "/app/documents", key: "nav.documents", icon: FileText },
  { href: "/app/intelligence", key: "nav.intelligence", icon: Sparkles },
  { href: "/app/reports", key: "nav.reports", icon: BarChart3 },
] as const;

const demoRoles: AppRole[] = [
  "senior_case_officer",
  "supervisor",
  "legal_officer",
  "department_head",
  "ministry_leadership",
  "system_admin",
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, locale } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const setSidebarCollapsed = useAppStore((s) => s.setSidebarCollapsed);
  const setNewCaseModalOpen = useAppStore((s) => s.setNewCaseModalOpen);
  const setDemoMenuOpen = useAppStore((s) => s.setDemoMenuOpen);
  const currentRole = useAppStore((s) => s.currentRole);
  const setCurrentRole = useAppStore((s) => s.setCurrentRole);
  const currentUserName = useAppStore((s) => s.currentUserName);
  const notifications = useAppStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;
  const profile = getRoleProfile(currentRole);

  const NavLink = ({
    href,
    label,
    icon: Icon,
    onClick,
  }: {
    href: string;
    label: string;
    icon: typeof Home;
    onClick?: () => void;
  }) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
          active
            ? "bg-accent-soft text-accent shadow-sm"
            : "text-muted hover:bg-white hover:text-foreground hover:shadow-sm",
          collapsed && "justify-center px-2"
        )}
        title={collapsed ? label : undefined}
      >
        {active && (
          <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
        )}
        <Icon className="h-4 w-4 shrink-0" />
        {!collapsed && <span>{label}</span>}
      </Link>
    );
  };

  const sidebarInner = (mobile = false) => (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className={cn(
          "mb-4 flex shrink-0 items-center gap-3",
          collapsed && !mobile && "justify-center"
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
          <Building2 className="h-5 w-5" />
        </div>
        {(!collapsed || mobile) && (
          <div>
            <p className="font-bold leading-none">CaseOS</p>
            <p className="mt-1 text-[11px] text-muted">
              {locale === "bn" ? "গৃহায়ন ও গণপূর্ত মন্ত্রণালয়" : "MoHPW Bangladesh"}
            </p>
          </div>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
        <p
          className={cn(
            "mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-muted-soft",
            collapsed && !mobile && "px-0 text-center"
          )}
        >
          {collapsed && !mobile ? "·" : t("nav.primary")}
        </p>
        <nav className="flex flex-col gap-0.5">
          {primaryNavDefs.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={t(item.key)}
              icon={item.icon}
              onClick={() => setMobileOpen(false)}
            />
          ))}
        </nav>

        <p
          className={cn(
            "mb-2 mt-5 px-3 text-[10px] font-bold uppercase tracking-wider text-muted-soft",
            collapsed && !mobile && "px-0 text-center"
          )}
        >
          {collapsed && !mobile ? "·" : t("nav.secondary")}
        </p>
        <nav className="flex flex-col gap-0.5">
          {profile.showManagement && (
            <NavLink
              href="/app/management/overview"
              label={t("nav.management")}
              icon={Building2}
              onClick={() => setMobileOpen(false)}
            />
          )}
          {profile.showMigration && (
            <NavLink
              href="/app/migration"
              label={t("nav.migration")}
              icon={Database}
              onClick={() => setMobileOpen(false)}
            />
          )}
          {profile.showAdmin && (
            <NavLink
              href="/app/admin/users"
              label={t("nav.admin")}
              icon={Settings}
              onClick={() => setMobileOpen(false)}
            />
          )}
        </nav>
      </div>

      <div className="mt-3 shrink-0 space-y-2 border-t border-border pt-3">
        <LanguageToggle collapsed={collapsed && !mobile} />
        <div className="space-y-0.5">
          <NavLink href="/app/search" label={t("nav.help")} icon={HelpCircle} />
          <NavLink href="/app/home" label={t("nav.profile")} icon={User} />
          <NavLink
            href={profile.showAdmin ? "/app/admin/users" : "/app/home"}
            label={t("nav.settings")}
            icon={Settings}
          />
        </div>
        {!mobile && (
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!collapsed)}
            className="mt-1 flex w-full items-center justify-center rounded-xl border border-border py-2 text-muted transition hover:bg-white hover:text-foreground"
          >
            {collapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-0 md:p-3 lg:p-4">
      <div className="mx-auto flex min-h-screen max-w-[1500px] md:min-h-[calc(100vh-1.5rem)]">
        <div className="premium-shell flex w-full overflow-hidden md:min-h-[calc(100vh-2rem)]">
          <aside
            className={cn(
              "hidden h-[calc(100vh-2rem)] shrink-0 flex-col border-r border-border bg-[#fbfbfd] px-3 py-4 transition-all lg:flex",
              collapsed ? "w-[76px]" : "w-[248px]"
            )}
          >
            {sidebarInner(false)}
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-white/90 px-3 backdrop-blur-md sm:h-16 sm:px-5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:bg-[#f7f7f9] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => router.push("/app/search")}
                className="flex h-10 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-full border border-border bg-[#fbfbfd] px-3 text-sm text-muted transition hover:border-accent/30 hover:bg-white sm:max-w-md"
              >
                <Search className="h-4 w-4 shrink-0" />
                <span className="truncate">{t("header.search")}</span>
              </button>

              <button
                type="button"
                onClick={() => router.push("/app/search")}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-accent/25 bg-gradient-to-r from-violet to-cyan px-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 hover:shadow-[var(--shadow-soft)] sm:px-4"
                title={t("header.askCaseos")}
              >
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">{t("header.askAi")}</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setQuickOpen((v) => !v)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3 text-sm font-semibold text-white transition hover:bg-[#262833] sm:px-4"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">{t("header.quickAdd")}</span>
                </button>
                <AnimatePresence>
                  {quickOpen && (
                    <>
                      <button
                        type="button"
                        className="fixed inset-0 z-40"
                        onClick={() => setQuickOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-[var(--shadow-lift)]"
                      >
                        {[
                          [
                            t("header.newCase"),
                            () => {
                              setQuickOpen(false);
                              setNewCaseModalOpen(true);
                            },
                          ],
                          [
                            t("header.askCaseos"),
                            () => {
                              setQuickOpen(false);
                              router.push("/app/search");
                            },
                          ],
                          [
                            t("header.generateReport"),
                            () => {
                              setQuickOpen(false);
                              router.push("/app/reports");
                            },
                          ],
                        ].map(([label, fn]) => (
                          <button
                            key={label as string}
                            type="button"
                            onClick={fn as () => void}
                            className="flex w-full cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-[#f7f7f9]"
                          >
                            {label as string}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setNotifOpen(true)}
                className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border transition hover:bg-[#f7f7f9]"
              >
                <Bell className="h-4 w-4" />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setRoleOpen((v) => !v)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-white pl-1.5 pr-2.5 transition hover:border-accent/30 hover:bg-accent-soft/20"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet via-indigo to-cyan text-[11px] font-bold text-white">
                    A
                  </span>
                  <span className="hidden max-w-[120px] truncate text-sm font-semibold md:inline">
                    {ROLE_LABELS[currentRole].split("/")[0]}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted" />
                </button>
                <AnimatePresence>
                  {roleOpen && (
                    <>
                      <button
                        type="button"
                        className="fixed inset-0 z-40"
                        onClick={() => setRoleOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-white p-1.5 shadow-[var(--shadow-lift)]"
                      >
                        <p className="px-3 py-2 text-xs text-muted-soft">
                          {currentUserName}
                        </p>
                        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-soft">
                          {t("header.switchRole")}
                        </p>
                        {demoRoles.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              setCurrentRole(r);
                              setRoleOpen(false);
                              router.push("/app/home");
                            }}
                            className={cn(
                              "flex w-full cursor-pointer flex-col rounded-xl px-3 py-2.5 text-left transition hover:bg-[#f7f7f9]",
                              currentRole === r && "bg-accent-soft text-accent"
                            )}
                          >
                            <span className="text-sm font-semibold">
                              {ROLE_LABELS[r]}
                            </span>
                            <span className="text-[11px] opacity-70">
                              {getRoleProfile(r).homeSubtitle.slice(0, 58)}…
                            </span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setRoleOpen(false);
                            setDemoMenuOpen(true);
                          }}
                          className="mt-1 flex w-full cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium text-muted hover:bg-[#f7f7f9]"
                        >
                          {t("header.demoControls")}
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
              <motion.div
                key={pathname + currentRole + locale}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {children}
              </motion.div>
            </main>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-50 bg-black/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[300px] flex-col bg-white p-4 shadow-[var(--shadow-lift)] lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mb-4 self-end rounded-xl border border-border p-2"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarInner(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
      <NewCaseModal />
      <SourcePreviewDrawer />
      <PdfPreviewModal />
      <AssignmentPanel />
    </div>
  );
}

export { AppShell as AppShellV2 };
