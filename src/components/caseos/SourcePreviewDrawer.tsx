"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, X } from "lucide-react";
import { useDemoStore } from "@/lib/demo-state";
import { useAppStore } from "@/lib/app-store";
import { getDocumentById, DOCUMENT_TYPE_LABELS } from "@/lib/demo-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function SourcePreviewDrawer() {
  const docId = useDemoStore((s) => s.sourceDrawerDocId);
  const openSourceDrawer = useDemoStore((s) => s.openSourceDrawer);
  const openPdfPreview = useAppStore((s) => s.openPdfPreview);
  const doc = docId ? getDocumentById(docId) : null;

  return (
    <AnimatePresence>
      {doc && (
        <>
          <motion.button
            aria-label="Close source preview"
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => openSourceDrawer(null)}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-[61] max-h-[85vh] overflow-y-auto rounded-t-[28px] border border-border bg-white p-5 shadow-[var(--shadow-lift)] sm:inset-y-4 sm:right-4 sm:left-auto sm:w-[440px] sm:rounded-[28px] sm:p-6"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{doc.title}</p>
                  <p className="mt-1 text-sm text-muted">{doc.filename}</p>
                  <div className="mt-2">
                    <Badge tone="violet">
                      {DOCUMENT_TYPE_LABELS[doc.type]}
                    </Badge>
                  </div>
                </div>
              </div>
              <button
                onClick={() => openSourceDrawer(null)}
                className="rounded-full p-2 text-muted hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-[20px] border border-border bg-[#fbfbfd] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-soft">
                Highlighted excerpt
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                <mark className="rounded bg-[#fef3c7] px-1 py-0.5">
                  {doc.sourceExcerpt}
                </mark>
              </p>
            </div>

            <p className="mt-4 text-sm text-muted">{doc.description}</p>

            <div className="mt-6 flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  openPdfPreview({
                    path: doc.path,
                    title: doc.title,
                    filename: doc.filename,
                  });
                }}
              >
                Open PDF
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => openSourceDrawer(null)}
              >
                Done
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
