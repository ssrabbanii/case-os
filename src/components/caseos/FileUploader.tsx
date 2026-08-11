"use client";

import { useCallback, useRef, useState } from "react";
import { FileText, Trash2, UploadCloud, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  mapUploadedFilename,
  areAllRequiredDocumentsUploaded,
} from "@/lib/document-mapper";
import { REQUIRED_DOCUMENTS } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/demo-state";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function FileUploader({ onReadyCreate }: { onReadyCreate: () => void }) {
  const uploadedDocIds = useDemoStore((s) => s.uploadedDocIds);
  const addUploadedDoc = useDemoStore((s) => s.addUploadedDoc);
  const removeUploadedDoc = useDemoStore((s) => s.removeUploadedDoc);
  const seedDocuments = useDemoStore((s) => s.seedDocuments);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const ready = areAllRequiredDocumentsUploaded(uploadedDocIds);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      Array.from(files).forEach((file) => {
        const mapped = mapUploadedFilename(file.name);
        if (mapped.matchedDocumentId) {
          addUploadedDoc(mapped.matchedDocumentId);
        }
      });
    },
    [addUploadedDoc]
  );

  const uploadedDocs = REQUIRED_DOCUMENTS.filter((d) =>
    uploadedDocIds.includes(d.id)
  );

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "cursor-pointer rounded-[28px] border-2 border-dashed px-6 py-12 text-center transition-all",
          dragging
            ? "border-accent bg-accent-soft/40"
            : "border-border-strong bg-white hover:border-accent/40 hover:bg-[#fbfbfd]"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <UploadCloud className="h-6 w-6" />
        </div>
        <p className="mt-4 text-lg font-semibold text-foreground">
          Drop case documents here
        </p>
        <p className="mt-1 text-sm text-muted">
          or click to browse PDF files
        </p>
        <p className="mt-4 text-xs text-muted-soft">
          For this demo, upload the six sample case documents.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="soft"
          size="sm"
          onClick={() =>
            seedDocuments(REQUIRED_DOCUMENTS.map((d) => d.id))
          }
        >
          Use sample documents
        </Button>
        {ready && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1.5 text-xs font-semibold text-success">
            <CheckCircle2 className="h-3.5 w-3.5" />
            6 documents ready
          </div>
        )}
      </div>

      <AnimatePresence>
        {uploadedDocs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            {uploadedDocs.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white p-3.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-muted">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{doc.filename}</p>
                  <p className="text-xs text-muted">PDF · {doc.sizeLabel}</p>
                </div>
                <button
                  onClick={() => removeUploadedDoc(doc.id)}
                  className="rounded-xl p-2 text-muted hover:bg-danger-soft hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden sm:block">
        <Button fullWidth size="lg" disabled={!ready} onClick={onReadyCreate}>
          Create case
        </Button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-4 backdrop-blur sm:hidden">
        <Button fullWidth size="lg" disabled={!ready} onClick={onReadyCreate}>
          Create case
        </Button>
      </div>
    </div>
  );
}
