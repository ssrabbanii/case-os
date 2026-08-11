"use client";

import { usePathname } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";

const bareRoutes = [
  "/demo/welcome",
  "/demo/upload",
  "/demo/processing",
  "/demo/review",
];

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isBare = bareRoutes.some(
    (r) => pathname === r || pathname.startsWith(r + "/")
  );

  if (isBare) {
    return (
      <div className="min-h-screen bg-background">
        {children}
      </div>
    );
  }

  return <AppShell>{children}</AppShell>;
}
