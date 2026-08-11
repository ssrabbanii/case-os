"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { EXTRACTION_GROUPS, CANONICAL_CASE } from "@/lib/demo-data";
import { useDemoStore, getCaseHref } from "@/lib/demo-state";
import { areAllRequiredDocumentsUploaded } from "@/lib/document-mapper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { sleep } from "@/lib/utils";

export default function ReviewPage() {
  const router = useRouter();
  const hydrated = useDemoStore((s) => s.hydrated);
  const uploadedDocIds = useDemoStore((s) => s.uploadedDocIds);
  const reviewEdits = useDemoStore((s) => s.reviewEdits);
  const setReviewEdits = useDemoStore((s) => s.setReviewEdits);
  const createCase = useDemoStore((s) => s.createCase);
  const setStage = useDemoStore((s) => s.setStage);
  const [expanded, setExpanded] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createStep, setCreateStep] = useState(0);

  useEffect(() => {
    if (!hydrated) return;
    if (!areAllRequiredDocumentsUploaded(uploadedDocIds)) {
      router.replace("/demo/upload");
    }
  }, [hydrated, uploadedDocIds, router]);

  const handleConfirm = async () => {
    setCreating(true);
    setStage("creating");
    const steps = [0, 1, 2, 3];
    for (const step of steps) {
      setCreateStep(step);
      await sleep(650);
    }
    createCase();
    router.push(getCaseHref());
  };

  const createLabels = [
    "Creating case record",
    "Organizing documents",
    "Building case workspace",
    "Case created",
  ];

  return (
    <div className="min-h-screen px-4 pb-28 pt-6 sm:px-6 sm:pb-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/demo/upload"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            We prepared the case for you
          </h1>
          <p className="mt-2 max-w-2xl text-muted">
            Please review the information before creating the official case
            record.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="accent">42 details found automatically</Badge>
            <Badge tone="success">39 high-confidence fields</Badge>
            <Badge tone="warning">3 require review</Badge>
          </div>
        </motion.div>

        <div className="mt-8 space-y-4">
          {EXTRACTION_GROUPS.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * gi, duration: 0.4 }}
              className="rounded-[24px] border border-border bg-white p-5 shadow-[var(--shadow-soft)] sm:p-6"
            >
              <h2 className="text-lg font-semibold">{group.title}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.fields.map((field) => {
                  const editable = field.editable && field.key;
                  const value = editable
                    ? reviewEdits[field.key as keyof typeof reviewEdits]
                    : field.value;
                  return (
                    <div
                      key={field.label}
                      className="rounded-2xl border border-border bg-[#fbfbfd] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-muted-soft">
                          {field.label}
                        </p>
                        {editable && <Badge tone="warning">Review</Badge>}
                      </div>
                      {editable ? (
                        <input
                          value={value}
                          onChange={(e) =>
                            setReviewEdits({
                              [field.key!]: e.target.value,
                            })
                          }
                          className="mt-1.5 w-full rounded-xl border border-border bg-white px-3 py-2 text-sm font-medium outline-none focus:border-accent"
                        />
                      ) : (
                        <p className="mt-1.5 text-sm font-semibold text-foreground">
                          {value}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
          >
            View all extracted information
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 overflow-hidden rounded-[20px] border border-border bg-white p-4"
              >
                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  {[
                    ["Gazette reference", CANONICAL_CASE.gazetteReference],
                    ["Area difference", CANONICAL_CASE.areaDifference],
                    ["Proposed designation", CANONICAL_CASE.proposedDesignation],
                    ["Risk level", "High"],
                    ["Source documents", "6 PDFs linked"],
                    ["Confidence", "93% overall"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#fbfbfd] px-3 py-2"
                    >
                      <p className="text-xs text-muted-soft">{label}</p>
                      <p className="font-medium">{value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 hidden gap-3 sm:flex">
          <Button size="lg" onClick={handleConfirm}>
            Confirm and create case
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => setExpanded(true)}
          >
            View all extracted information
          </Button>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-4 backdrop-blur sm:hidden">
          <Button size="lg" fullWidth onClick={handleConfirm}>
            Confirm and create case
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {creating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-[min(400px,calc(100%-2rem))] rounded-[28px] border border-border bg-white p-6 shadow-[var(--shadow-lift)]"
            >
              <p className="text-lg font-bold">Creating your case</p>
              <div className="mt-5 space-y-2">
                {createLabels.map((label, i) => (
                  <div
                    key={label}
                    className={`rounded-2xl px-3 py-2.5 text-sm font-medium ${
                      i <= createStep
                        ? "bg-success-soft text-success"
                        : "bg-[#f3f4f6] text-muted"
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
