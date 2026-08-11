"use client";

import { Suspense } from "react";
import CaseQClient from "./CaseQClient";
import { useI18n } from "@/lib/i18n";

function CaseQFallback() {
  const { t } = useI18n();
  return (
    <div className="rounded-[16px] border border-border bg-white p-8 text-sm text-muted">
      {t("common.loading")}
    </div>
  );
}

export default function CaseQPage() {
  return (
    <Suspense fallback={<CaseQFallback />}>
      <CaseQClient />
    </Suspense>
  );
}
