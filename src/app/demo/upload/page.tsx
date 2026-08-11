"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, FileUp, Keyboard, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { FileUploader } from "@/components/caseos/FileUploader";
import { useDemoStore } from "@/lib/demo-state";
import { cn } from "@/lib/utils";

export default function UploadPage() {
  const router = useRouter();
  const setStage = useDemoStore((s) => s.setStage);

  return (
    <div className="min-h-screen px-4 pb-28 pt-6 sm:px-6 sm:pb-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/demo/welcome" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-bold">CaseOS</span>
          </Link>
          <Link
            href="/demo/welcome"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Bring a case into CaseOS
          </h1>
          <p className="mt-2 max-w-2xl text-muted">
            Upload the six sample case documents. CaseOS will read them, extract
            key facts, and prepare a review package.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div
                className={cn(
                  "rounded-[24px] border-2 border-accent bg-accent-soft/30 p-5"
                )}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-white">
                  <FileUp className="h-5 w-5" />
                </div>
                <p className="mt-3 font-semibold">Upload case documents</p>
                <p className="mt-1 text-sm text-muted">
                  Recommended path for this demo
                </p>
              </div>
              <div className="rounded-[24px] border border-border bg-white p-5 opacity-70">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f4f6] text-muted">
                  <Keyboard className="h-5 w-5" />
                </div>
                <p className="mt-3 font-semibold">Enter case manually</p>
                <p className="mt-1 text-sm text-muted">
                  Available in the full product
                </p>
              </div>
            </div>

            <FileUploader
              onReadyCreate={() => {
                setStage("processing");
                router.push("/demo/processing");
              }}
            />
          </div>

          <aside className="h-fit rounded-[24px] border border-border bg-white p-5 shadow-[var(--shadow-soft)] lg:sticky lg:top-6">
            <p className="text-sm font-semibold text-foreground">
              What CaseOS will do next
            </p>
            <ul className="mt-4 space-y-3">
              {[
                "Read documents",
                "Identify case details",
                "Build timeline",
                "Detect deadlines",
                "Prepare review",
              ].map((item, i) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
