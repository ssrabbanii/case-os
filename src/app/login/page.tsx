"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/app-store";
import { useI18n } from "@/lib/i18n";

export default function LoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const login = useAppStore((s) => s.login);
  const onboardingCompleted = useAppStore((s) => s.onboardingCompleted);
  const seedDefaultState = useAppStore((s) => s.seedDefaultState);
  const [email, setEmail] = useState("arif.rahman@mohpw.gov.bd");
  const [password, setPassword] = useState("••••••••");
  const [remember, setRemember] = useState(true);

  const enter = (demo = false) => {
    if (demo) {
      seedDefaultState();
      router.push("/app/home");
      return;
    }
    login(email);
    router.push(onboardingCompleted ? "/app/home" : "/onboarding");
  };

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-2">
      <div className="relative hidden overflow-hidden gradient-welcome lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_40%)]" />
        <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold">CaseOS</p>
              <p className="text-sm text-white/80">Ministry case operations</p>
            </div>
          </div>
          <div>
            <h1 className="max-w-md text-4xl font-bold leading-tight">
              The intelligent operating system for government cases.
            </h1>
            <p className="mt-4 max-w-md text-white/85">
              Cases, documents, deadlines, approvals and operational intelligence —
              in one live Ministry workspace.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
              {[
                ["15,000", "Historical"],
                ["1,284", "Active"],
                ["240", "Officers"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-white/15 p-3 backdrop-blur">
                  <p className="text-xl font-bold">{v}</p>
                  <p className="text-xs text-white/75">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-white/70">
            Synthetic demo · Ministry of Housing and Public Works
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-bold">CaseOS</span>
          </Link>

          <h2 className="text-3xl font-bold tracking-tight">{t("login.welcomeBack")}</h2>
          <p className="mt-2 text-muted">
            {t("login.signInHint")}
          </p>

          <div className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">{t("login.email")}</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-accent"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">{t("login.password")}</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-accent"
              />
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded"
                />
                {t("login.remember")}
              </label>
              <button className="font-medium text-accent">{t("login.forgot")}</button>
            </div>
            <Button size="lg" fullWidth onClick={() => enter(false)}>
              {t("login.signIn")}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Link href="/signup" className="block">
              <Button size="lg" fullWidth variant="secondary">
                {t("login.createAccount")}
              </Button>
            </Link>
            <button
              onClick={() => enter(true)}
              className="w-full pt-2 text-center text-sm font-semibold text-accent hover:underline"
            >
              {t("login.enterDemo")}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
