"use client";

import Link from "next/link";
import { FileText, FolderOpen, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, SectionLabel } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  DOCUMENT_TYPE_LABELS,
  REQUIRED_DOCUMENTS,
} from "@/lib/demo-data";
import { DOCUMENT_CATEGORIES } from "@/lib/document-catalog";
import { useAppStore } from "@/lib/app-store";
import { PreviewDocumentButton } from "@/components/caseos/PreviewDocumentButton";
import { useI18n } from "@/lib/i18n";

const sampleDocs = [
  {
    title: "PWD contractor claim annex pack",
    meta: "PWD-CON-2026-00821 · 4 files",
    tone: "neutral" as const,
  },
  {
    title: "NHA Mirpur plot correspondence",
    meta: "NHA-LND-2026-00214 · 3 files",
    tone: "violet" as const,
  },
  {
    title: "Legal review bundle — abandoned property",
    meta: "MoHPW Legal · 12 files",
    tone: "accent" as const,
  },
];

export default function DocumentsPage() {
  const { t } = useI18n();
  const openSourceDrawer = useAppStore((s) => s.openSourceDrawer);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("docs.title")}
        description={t("docs.description")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {DOCUMENT_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/app/documents/${cat.id}`}
            className="group block"
          >
            <Card className="h-full p-5 transition group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-[var(--shadow-lift)]" hover>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <FolderOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-accent">
                      {t(`docs.cat.${cat.id}`)}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {cat.count} {t("common.documents")}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-accent opacity-0 transition group-hover:opacity-100">
                      {t("common.clickToBrowse")}
                    </p>
                  </div>
                </div>
                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-soft transition group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="p-5 sm:p-6">
        <SectionLabel
          title={t("docs.settlementPack")}
          description={t("docs.settlementPackDesc")}
        />
        <div className="space-y-3">
          {REQUIRED_DOCUMENTS.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col gap-3 rounded-[16px] border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f4f6] text-muted">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{doc.title}</p>
                    <Badge tone="violet">{DOCUMENT_TYPE_LABELS[doc.type]}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{doc.filename}</p>
                  <p className="text-xs text-muted-soft">{doc.sizeLabel}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <PreviewDocumentButton
                  path={doc.path}
                  title={doc.title}
                  filename={doc.filename}
                />
                <Button
                  variant="soft"
                  size="sm"
                  onClick={() => openSourceDrawer(doc.id)}
                >
                  {t("docs.viewExtraction")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <SectionLabel title={t("docs.recentCollections")} />
        <div className="grid gap-3 md:grid-cols-3">
          {sampleDocs.map((doc) => (
            <div
              key={doc.title}
              className="rounded-2xl border border-border px-4 py-4"
            >
              <Badge tone={doc.tone}>{t("docs.collection")}</Badge>
              <p className="mt-3 font-semibold">{doc.title}</p>
              <p className="mt-1 text-sm text-muted">{doc.meta}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
