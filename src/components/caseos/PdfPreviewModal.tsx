"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { useAppStore } from "@/lib/app-store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function PdfPreviewModal() {
  const preview = useAppStore((s) => s.pdfPreview);
  const closePdfPreview = useAppStore((s) => s.closePdfPreview);

  return (
    <AnimatePresence>
      {preview && (
        <>
          <motion.button
            aria-label="Close document preview"
            className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePdfPreview}
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-3 z-[81] mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[24px] border border-border bg-white shadow-[var(--shadow-lift)] sm:inset-y-6 sm:inset-x-8"
          >
            <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{preview.title}</p>
                  <p className="truncate text-xs text-muted">{preview.filename || preview.path}</p>
                  <div className="mt-1.5">
                    <Badge tone="violet">In-app preview</Badge>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={preview.path} download>
                  <Button variant="secondary" size="sm">
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </Button>
                </a>
                <button
                  onClick={closePdfPreview}
                  className="rounded-full p-2 text-muted hover:bg-black/[0.04]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-[#f3f4f6] p-2 sm:p-3">
              <iframe
                title={preview.title}
                src={`${preview.path}#toolbar=1&navpanes=0`}
                className="h-full w-full rounded-2xl border border-border bg-white"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5">
              <p className="text-xs text-muted">
                Previewing inside CaseOS — no new browser tab.
              </p>
              <a
                href={preview.path}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                Open externally
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
