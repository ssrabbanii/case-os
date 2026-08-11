"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { findAskResponse, SUGGESTED_QUERIES } from "@/lib/query-engine";
import type { AskResponse } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/demo-state";
import { sleep } from "@/lib/utils";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [miss, setMiss] = useState(false);
  const openSourceDrawer = useDemoStore((s) => s.openSourceDrawer);
  const caseCreated = useDemoStore((s) => s.caseCreated);

  const ask = async (q: string) => {
    const value = q.trim();
    if (!value) return;
    setQuery(value);
    setLoading(true);
    setResult(null);
    setMiss(false);
    await sleep(1100);
    const found = findAskResponse(value);
    setLoading(false);
    if (found) {
      setResult(found);
    } else {
      setMiss(true);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Ask CaseOS"
        description="Ask about any case, deadline or bottleneck. Answers are grounded in uploaded documents and case activity."
        badge={<Badge tone="dark">NEW AI</Badge>}
      />

      <Card className="p-3 sm:p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(query);
          }}
          className="flex items-center gap-2"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Search className="h-5 w-5" />
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about any case, deadline or bottleneck..."
            className="h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-soft"
          />
          <Button type="submit" disabled={loading || !query.trim()}>
            Ask
          </Button>
        </form>
      </Card>

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUERIES.map((q) => (
          <button
            key={q}
            onClick={() => ask(q)}
            className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-accent/30 hover:text-foreground"
          >
            {q}
          </button>
        ))}
      </div>

      {!caseCreated && (
        <Card className="border-warning/20 bg-warning-soft/40">
          <p className="text-sm text-muted">
            Tip: Create the demo case first for the richest answers. Suggested
            questions still work using the canonical case facts.
          </p>
        </Card>
      )}

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="rounded-[24px] border border-border bg-white p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
              <div>
                <p className="font-semibold">Reviewing case activity</p>
                <p className="text-sm text-muted">
                  Checking documents, deadlines and timeline events…
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[24px] border border-border bg-white p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <p className="text-sm font-semibold text-accent">Answer</p>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground">
              {result.answer}
            </p>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-soft">
                Sources
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.sources.map((source) => (
                  <button
                    key={source.label}
                    onClick={() =>
                      source.documentId
                        ? openSourceDrawer(source.documentId)
                        : undefined
                    }
                    className="rounded-full border border-border bg-[#fbfbfd] px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-accent/40 hover:bg-accent-soft/40"
                  >
                    {source.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {miss && !loading && (
          <motion.div
            key="miss"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[24px] border border-border bg-white p-6"
          >
            <p className="font-semibold">No grounded answer for that yet</p>
            <p className="mt-2 text-sm text-muted">
              Try one of the suggested questions about this case’s deadlines,
              risk, discrepancy or ownership.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
