"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { SourcePreviewDrawer } from "@/components/caseos/SourcePreviewDrawer";
import { AssignmentPanel } from "@/components/caseos/AssignmentPanel";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background p-0 md:p-4 lg:p-5">
      <div className="mx-auto flex min-h-screen max-w-[1440px] md:min-h-[calc(100vh-2rem)]">
        <div className="premium-shell flex w-full overflow-hidden md:min-h-[calc(100vh-2.5rem)]">
          <Sidebar className="hidden lg:flex" />
          <div className="flex min-w-0 flex-1 flex-col">
            <Topbar onMenuClick={() => setMobileOpen(true)} />
            <main
              className={cn(
                "flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 lg:py-7",
                className
              )}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SourcePreviewDrawer />
      <AssignmentPanel />
    </div>
  );
}
