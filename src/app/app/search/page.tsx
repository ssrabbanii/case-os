"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  FileText,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  findRichAskResponse,
  SUGGESTED_QUERIES,
  type RichAskResponse,
} from "@/lib/query-engine";
import { useAppStore } from "@/lib/app-store";
import { BarChart, Sparkline, StatusStack } from "@/components/charts/SimpleCharts";
import { sleep, cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

type ChatMessage =
  | { id: string; role: "user"; content: string }
  | {
      id: string;
      role: "assistant";
      thinkingSteps: string[];
      thinkingDone: boolean;
      content: string;
      streaming: boolean;
      rich: RichAskResponse | null;
      miss?: boolean;
    };

function renderInlineMarkdown(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("### ")) {
      return (
        <h4 key={i} className="mt-4 text-sm font-bold text-foreground">
          {line.slice(4)}
        </h4>
      );
    }
    if (line.startsWith("|")) {
      return (
        <p key={i} className="font-mono text-xs text-muted">
          {line}
        </p>
      );
    }
    if (line.trim() === "") return <div key={i} className="h-2" />;
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="text-[15px] leading-7 text-foreground">
        {parts.map((part, j) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={j}>{part.slice(2, -2)}</strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </p>
    );
  });
}

export default function SearchPage() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const openSourceDrawer = useAppStore((s) => s.openSourceDrawer);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const ask = async (q: string) => {
    const value = q.trim();
    if (!value || busy) return;
    setBusy(true);
    setInput("");

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: value,
    };
    const assistantId = `a-${Date.now()}`;
    const rich = findRichAskResponse(value);

    setMessages((m) => [
      ...m,
      userMsg,
      {
        id: assistantId,
        role: "assistant",
        thinkingSteps: rich?.thinkingSteps ?? [
          "Reviewing CaseOS records…",
          "Searching related cases and documents…",
        ],
        thinkingDone: false,
        content: "",
        streaming: true,
        rich,
        miss: !rich,
      },
    ]);

    const steps = rich?.thinkingSteps ?? ["Reviewing CaseOS records…"];
    for (let i = 0; i < steps.length; i++) {
      await sleep(450 + i * 80);
      setMessages((msgs) =>
        msgs.map((msg) =>
          msg.id === assistantId && msg.role === "assistant"
            ? {
                ...msg,
                thinkingSteps: steps.slice(0, i + 1),
              }
            : msg
        )
      );
    }

    await sleep(350);
    setMessages((msgs) =>
      msgs.map((msg) =>
        msg.id === assistantId && msg.role === "assistant"
          ? { ...msg, thinkingDone: true }
          : msg
      )
    );

    const full = rich
      ? rich.answerMarkdown
      : `I couldn’t find a grounded answer for “${value}” yet.\n\nTry one of the suggested questions below — they’re connected to live CaseOS case, deadline and bottleneck data.`;

    // Stream word-by-word for ChatGPT feel
    const words = full.split(/(\s+)/);
    let acc = "";
    for (let i = 0; i < words.length; i++) {
      acc += words[i];
      const snapshot = acc;
      setMessages((msgs) =>
        msgs.map((msg) =>
          msg.id === assistantId && msg.role === "assistant"
            ? { ...msg, content: snapshot }
            : msg
        )
      );
      if (words[i].trim()) await sleep(18 + Math.random() * 22);
    }

    setMessages((msgs) =>
      msgs.map((msg) =>
        msg.id === assistantId && msg.role === "assistant"
          ? { ...msg, streaming: false, content: full }
          : msg
      )
    );
    setBusy(false);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col">
      <div className="mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {t("ask.title")}
            </h1>
            <p className="text-sm text-muted">
              {t("ask.description")}
            </p>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto rounded-[24px] border border-border bg-white p-4 shadow-[var(--shadow-soft)] sm:p-6">
        {messages.length === 0 && (
          <div className="flex h-full flex-col justify-center">
            <p className="text-center text-lg font-semibold text-foreground">
              {t("ask.whatLookInto")}
            </p>
            <p className="mt-2 text-center text-sm text-muted">
              {t("ask.pickQuestion")}
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {SUGGESTED_QUERIES.map((q) => (
                <button
                  key={q}
                  onClick={() => ask(q)}
                  className="rounded-2xl border border-border bg-[#fbfbfd] px-4 py-3 text-left text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft/30 hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="text-accent">→</span> {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) =>
          msg.role === "user" ? (
            <div key={msg.id} className="flex justify-end gap-3">
              <div className="max-w-[85%] rounded-3xl rounded-br-lg bg-primary px-4 py-3 text-sm text-white">
                {msg.content}
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-muted">
                <User className="h-4 w-4" />
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                {!msg.thinkingDone && (
                  <div className="rounded-2xl border border-accent/20 bg-accent-soft/40 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {t("ask.working")}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {msg.thinkingSteps.map((step, i) => (
                        <motion.p
                          key={step + i}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-sm text-muted"
                        >
                          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                          {step}
                        </motion.p>
                      ))}
                      <motion.span
                        className="inline-block h-2 w-2 rounded-full bg-accent"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      />
                    </div>
                  </div>
                )}

                {msg.thinkingDone && (
                  <div className="rounded-3xl rounded-tl-lg border border-border bg-[#fbfbfd] px-4 py-3">
                    {renderInlineMarkdown(msg.content)}
                    {msg.streaming && (
                      <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-accent align-middle" />
                    )}
                  </div>
                )}

                {msg.thinkingDone && !msg.streaming && msg.rich && (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      {msg.rich.metrics && (
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {msg.rich.metrics.map((m) => (
                            <div
                              key={m.label}
                              className={cn(
                                "rounded-2xl border border-border bg-white p-3",
                                m.tone === "rose" && "bg-danger-soft/40",
                                m.tone === "amber" && "bg-warning-soft/40",
                                m.tone === "violet" && "bg-accent-soft/40",
                                m.tone === "cyan" && "bg-[#ecfeff]",
                                m.tone === "green" && "bg-success-soft/40"
                              )}
                            >
                              <p className="text-[11px] text-muted">{m.label}</p>
                              <p className="mt-1 text-lg font-bold">{m.value}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {msg.rich.chart && (
                        <Card className="p-4">
                          <p className="mb-3 text-sm font-semibold">
                            {msg.rich.chart.title}
                          </p>
                          {msg.rich.chart.type === "bar" && (
                            <BarChart data={msg.rich.chart.data} />
                          )}
                          {msg.rich.chart.type === "spark" && (
                            <Sparkline
                              values={msg.rich.chart.data.map((d) => d.value)}
                            />
                          )}
                          {msg.rich.chart.type === "status" && (
                            <StatusStack data={msg.rich.chart.data} />
                          )}
                        </Card>
                      )}

                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-soft">
                          {t("ask.sources")}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {msg.rich.sources.map((source) => (
                            <button
                              key={source.label}
                              onClick={() => {
                                if (source.documentId) {
                                  openSourceDrawer(source.documentId);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft/30"
                            >
                              <FileText className="h-3 w-3 text-accent" />
                              {source.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {msg.rich.followUps.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-soft">
                            {t("ask.continue")}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {msg.rich.followUps.map((f) => (
                              <button
                                key={f}
                                onClick={() => ask(f)}
                                className="rounded-full border border-dashed border-accent/40 bg-accent-soft/20 px-3 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent-soft/50"
                              >
                                {f}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          )
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {SUGGESTED_QUERIES.slice(0, 6).map((q) => (
            <button
              key={q}
              disabled={busy}
              onClick={() => ask(q)}
              className="whitespace-nowrap rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-accent/40 hover:text-foreground disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="mt-3 flex items-center gap-2 rounded-[22px] border border-border bg-white p-2 shadow-[var(--shadow-soft)]"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("ask.messagePlaceholder")}
          className="h-11 flex-1 bg-transparent px-3 text-sm outline-none"
          disabled={busy}
        />
        <Button
          type="submit"
          size="sm"
          disabled={busy || !input.trim()}
          className="rounded-full"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </form>
      <p className="mt-2 text-center text-[11px] text-muted-soft">
        {t("ask.footer")}
      </p>
    </div>
  );
}
