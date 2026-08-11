"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import { ProcessingTimeline } from "@/components/caseos/ProcessingTimeline";
import { useAppStore } from "@/lib/app-store";
import { areAllRequiredDocumentsUploaded } from "@/lib/document-mapper";

export default function NewCaseProcessingPage() {
  const router = useRouter();
  const uploadedDocIds = useAppStore((s) => s.uploadedDocIds);
  const setStage = useAppStore((s) => s.setStage);
  const hydrated = useAppStore((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    if (!areAllRequiredDocumentsUploaded(uploadedDocIds)) {
      router.replace("/app/cases/new/upload");
    }
  }, [hydrated, uploadedDocIds, router]);

  const onComplete = useCallback(() => {
    setStage("review");
    router.push("/app/cases/new/review");
  }, [router, setStage]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-[#ddd6fe]/50 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-[#fbcfe8]/40 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold text-accent">Processing documents</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          CaseOS is preparing your case
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Reading files, matching entities, detecting deadlines and assembling a
          review package before it joins the Ministry portfolio.
        </p>
      </div>
      <div className="relative mx-auto mt-10 max-w-3xl rounded-[32px] border border-border bg-white/80 p-5 shadow-[var(--shadow-soft)] backdrop-blur sm:p-8">
        <ProcessingTimeline onComplete={onComplete} />
      </div>
    </div>
  );
}
