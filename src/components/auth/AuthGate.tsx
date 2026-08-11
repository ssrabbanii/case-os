"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/app-store";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useAppStore((s) => s.hydrated);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const onboardingCompleted = useAppStore((s) => s.onboardingCompleted);

  useEffect(() => {
    if (!hydrated) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (!onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [hydrated, isAuthenticated, onboardingCompleted, router]);

  if (!hydrated || !isAuthenticated || !onboardingCompleted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-pulse rounded-2xl bg-accent-soft" />
      </div>
    );
  }

  return <>{children}</>;
}
