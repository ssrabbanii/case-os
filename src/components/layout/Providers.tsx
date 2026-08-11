"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/app-store";
import { Toast } from "@/components/ui/Toast";
import { DemoControls } from "@/components/caseos/DemoControls";

export function Providers({ children }: { children: React.ReactNode }) {
  const setHydrated = useAppStore((s) => s.setHydrated);
  const locale = useAppStore((s) => s.locale);

  useEffect(() => {
    setHydrated(true);
  }, [setHydrated]);

  useEffect(() => {
    document.documentElement.lang = locale === "bn" ? "bn" : "en";
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  return (
    <>
      {children}
      <Toast />
      <DemoControls />
    </>
  );
}
