"use client";

import { usePathname } from "next/navigation";
import { AuthGate } from "@/components/auth/AuthGate";
import { AppShellV2 } from "@/components/layout/AppShellV2";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBare = pathname.includes("/cases/new");

  if (isBare) {
    return <AuthGate>{children}</AuthGate>;
  }

  return (
    <AuthGate>
      <AppShellV2>{children}</AppShellV2>
    </AuthGate>
  );
}
