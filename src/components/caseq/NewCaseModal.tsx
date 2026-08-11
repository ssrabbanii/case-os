"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FileUp, Keyboard, Copy, Import, X } from "lucide-react";
import { useAppStore } from "@/lib/app-store";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";

export function NewCaseModal() {
  const { t } = useI18n();
  const open = useAppStore((s) => s.newCaseModalOpen);
  const setOpen = useAppStore((s) => s.setNewCaseModalOpen);
  const router = useRouter();

  const go = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed left-1/2 top-1/2 z-[61] w-[min(520px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border border-border bg-white p-6 shadow-[var(--shadow-lift)]"
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold">{t("newCase.subtitle")}</h2>
                <p className="mt-1 text-sm text-muted">
                  {t("newCase.title")}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-muted hover:bg-black/[0.04]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3">
              <Choice
                icon={FileUp}
                title={t("newCase.uploadPath")}
                hint={t("newCase.recommended")}
                primary
                onClick={() => go("/app/cases/new/upload")}
              />
              <Choice
                icon={Keyboard}
                title={t("newCase.manual")}
                hint={t("newCase.manualHint")}
                onClick={() => go("/app/cases/new/upload")}
              />
              <Choice
                icon={Import}
                title="Import Existing Record"
                hint="Connect an organisation file reference"
                onClick={() => go("/app/migration")}
              />
              <Choice
                icon={Copy}
                title="Copy Existing Case"
                hint="Duplicate structure from a related matter"
                onClick={() => go("/app/caseq")}
              />
            </div>

            <div className="mt-5">
              <Button variant="secondary" fullWidth onClick={() => setOpen(false)}>
                {t("common.cancel")}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Choice({
  icon: Icon,
  title,
  hint,
  primary,
  onClick,
}: {
  icon: typeof FileUp;
  title: string;
  hint: string;
  primary?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-start gap-3 rounded-[18px] border p-4 text-left transition ${
        primary
          ? "border-accent bg-accent-soft/40"
          : "border-border hover:bg-[#fafafa]"
      }`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
          primary ? "bg-accent text-white" : "bg-[#f3f4f6] text-muted"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-muted">{hint}</p>
      </div>
    </button>
  );
}
