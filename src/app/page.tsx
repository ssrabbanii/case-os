"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  FileSearch,
  GitBranch,
  CalendarClock,
  Building2,
  BarChart3,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const capabilities = [
  {
    title: "Case Operations",
    description: "CaseQ, ownership and next actions in one operational queue.",
    icon: Briefcase,
  },
  {
    title: "Document Intelligence",
    description: "Extract parties, property, dates and references from files.",
    icon: FileSearch,
  },
  {
    title: "Workflow",
    description: "Stage-based progress from registration through resolution.",
    icon: GitBranch,
  },
  {
    title: "Court & Deadlines",
    description: "Hearings, written statements and overdue legal actions.",
    icon: CalendarClock,
  },
  {
    title: "Management",
    description: "Workload, bottlenecks and organisation comparison.",
    icon: Building2,
  },
  {
    title: "Reporting",
    description: "Leadership-ready briefs generated from live portfolio data.",
    icon: BarChart3,
  },
];

const outcomes = [
  {
    title: "Faster case readiness",
    text: "Documents become structured case records in minutes.",
  },
  {
    title: "Fewer missed deadlines",
    text: "Court and internal dates stay visible and actionable.",
  },
  {
    title: "Clear accountability",
    text: "Every case has an owner, next action and audit trail.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#f9a8d4]/40 blur-3xl"
              animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-0 top-24 h-80 w-80 rounded-full bg-[#c4b5fd]/45 blur-3xl"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#a5f3fc]/40 blur-3xl"
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="relative mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-sm font-semibold text-accent">
                CaseOS · Intelligent case operations for government
              </p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                One intelligent workspace for every government case.
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg">
                CaseOS turns scattered documents, deadlines, workflows and
                responsibilities into one live operational system for the
                Ministry of Housing and Public Works.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/login">
                  <Button size="lg" className="min-w-[160px]">
                    Enter Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#platform">
                  <Button variant="secondary" size="lg" className="min-w-[160px]">
                    Explore Platform
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[32px] gradient-hero p-6 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
                <div>
                  <p className="text-sm font-semibold text-foreground/80">
                    Ministry dashboard preview
                  </p>
                  <p className="mt-2 max-w-md text-sm text-muted">
                    Live portfolio metrics, stage pressure and hearing readiness
                    — designed for officers and leadership alike.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      ["Active", "1,284"],
                      ["Needs action", "107"],
                      ["Overdue", "34"],
                      ["Hearings", "18"],
                    ].map(([l, v]) => (
                      <div
                        key={l}
                        className="rounded-2xl border border-white/70 bg-white/80 px-3 py-3 shadow-sm"
                      >
                        <p className="text-[11px] text-muted">{l}</p>
                        <p className="text-xl font-bold">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-[20px] border border-white/70 bg-white/75 p-4 backdrop-blur">
                    <p className="text-xs font-semibold text-muted">
                      Monthly activity
                    </p>
                    <div className="mt-3 flex h-16 items-end gap-1.5">
                      {[42, 55, 48, 62, 70, 66, 78, 84, 76, 90, 88, 96].map(
                        (h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 0.3 + i * 0.04, duration: 0.4 }}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-violet to-cyan"
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/60 bg-white/75 p-4 shadow-[var(--shadow-soft)] backdrop-blur">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-bold">Attention queue</p>
                    <span className="rounded-full bg-danger-soft px-2 py-1 text-[10px] font-bold text-danger">
                      High Risk
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      {
                        id: "COS-2026-00317",
                        text: "Written statement due 14 Aug · Legal opinion overdue",
                      },
                      {
                        id: "MHPW-LND-2026-00412",
                        text: "Legal review waiting 16 days",
                      },
                      {
                        id: "PWD-CON-2026-00821",
                        text: "Supervisor approval pending",
                      },
                    ].map((item) => (
                      <div key={item.id} className="rounded-2xl bg-white p-3">
                        <p className="text-xs font-semibold">{item.id}</p>
                        <p className="mt-1 text-sm text-muted">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="why" className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight">Why CaseOS</h2>
              <p className="mt-3 text-muted">
                Government casework fails when information is scattered. CaseOS
                keeps documents, deadlines and decisions in one clear flow.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {outcomes.map((item, i) => (
                <Card key={item.title} delay={i * 0.05} className="p-6">
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="platform" className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight">
                Platform capabilities
              </h2>
              <p className="mt-3 text-muted">
                One primary action per screen. Powerful underneath, simple on the
                surface.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} delay={i * 0.04} hover className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-base font-semibold">{item.title}</p>
                    <p className="mt-1.5 text-sm text-muted">{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="outcomes" className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] gradient-insight p-8 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">
                  Key outcomes for ministry teams
                </h2>
                <p className="mt-3 max-w-xl text-white/80">
                  Case officers move faster. Supervisors approve with context.
                  Leadership sees bottlenecks before they become crises.
                </p>
              </div>
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-white text-foreground hover:bg-white/90"
                >
                  Enter Demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold">CaseOS</p>
          <p className="text-sm text-muted">
            Synthetic demo for Ministry of Housing and Public Works, Bangladesh
          </p>
        </div>
      </footer>
    </div>
  );
}
