"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import {
  useAppStore,
  DEMO_CASE_HREF,
} from "@/lib/app-store";
import { seedAllDocuments } from "@/lib/document-mapper";
import { Button } from "@/components/ui/Button";

export function DemoControls() {
  const open = useAppStore((s) => s.demoMenuOpen);
  const setDemoMenuOpen = useAppStore((s) => s.setDemoMenuOpen);
  const resetDemo = useAppStore((s) => s.resetDemo);
  const seedDefaultState = useAppStore((s) => s.seedDefaultState);
  const seedDocuments = useAppStore((s) => s.seedDocuments);
  const createDemoCase = useAppStore((s) => s.createDemoCase);
  const assignOwner = useAppStore((s) => s.assignOwner);
  const router = useRouter();

  const close = () => setDemoMenuOpen(false);

  const seedDemoCase = () => {
    seedDefaultState();
    seedDocuments(seedAllDocuments());
    createDemoCase();
    assignOwner("officer-arif");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Close demo menu"
            className="fixed inset-0 z-[70] bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-[71] w-[min(360px,calc(100%-2rem))] rounded-[24px] border border-border bg-white p-5 shadow-[var(--shadow-lift)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Demo controls</p>
                <p className="text-xs text-muted">Presentation utilities</p>
              </div>
              <button
                onClick={close}
                className="rounded-full p-1.5 text-muted hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  resetDemo();
                  close();
                  router.push("/");
                }}
              >
                Reset
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  close();
                  router.push("/app/home");
                }}
              >
                Jump Home
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  seedDocuments(seedAllDocuments());
                  close();
                  router.push("/app/cases/new/upload");
                }}
              >
                Jump Upload
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  seedDemoCase();
                  close();
                  router.push(DEMO_CASE_HREF);
                }}
              >
                Jump Case
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  close();
                  router.push("/app/caseq");
                }}
              >
                Jump CaseQ
              </Button>
              <Button
                variant="soft"
                size="sm"
                onClick={() => {
                  seedDefaultState();
                  close();
                  router.push("/app/home");
                }}
              >
                Seed default
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
