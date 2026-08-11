"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  FileText,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  getCategoryById,
  getDocumentsByCategory,
} from "@/lib/document-catalog";
import { useI18n } from "@/lib/i18n";

const PAGE_SIZE = 20;

export default function DocumentCategoryPage() {
  const { t } = useI18n();
  const params = useParams<{ category: string }>();
  const categoryId = params.category;
  const category = getCategoryById(categoryId);
  const docs = useMemo(
    () => (category ? getDocumentsByCategory(category.id) : []),
    [category]
  );

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs;
    return docs.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.caseId.toLowerCase().includes(q) ||
        d.filename.toLowerCase().includes(q) ||
        d.uploadedBy.toLowerCase().includes(q)
    );
  }, [docs, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageItems = filtered.slice(
    safePage * PAGE_SIZE,
    (safePage + 1) * PAGE_SIZE
  );

  if (!category) {
    return (
      <EmptyState
        title={t("docs.categoryNotFound")}
        description={t("docs.categoryNotFoundDesc")}
        action={
          <Link href="/app/documents">
            <Button variant="secondary">{t("docs.backToCenter")}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <Link
        href="/app/documents"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("docs.back")}
      </Link>

      <PageHeader
        title={t(`docs.cat.${category.id}`)}
        description={category.description}
        badge={
          <Badge tone="accent">
            {filtered.length.toLocaleString()} {t("common.documents")}
          </Badge>
        }
      />

      <div className="flex h-11 items-center gap-2 rounded-full border border-border bg-white px-3">
        <Search className="h-4 w-4 text-muted" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          placeholder={t("docs.searchPlaceholder")}
          className="h-full w-full bg-transparent text-sm outline-none"
        />
      </div>

      <Card className="overflow-hidden p-0">
        <div className="hidden border-b border-border bg-[#fbfbfd] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-soft md:grid md:grid-cols-[1.4fr_0.7fr_0.7fr_0.5fr_0.5fr_auto] md:gap-3">
          <span>{t("docs.document")}</span>
          <span>{t("docs.case")}</span>
          <span>{t("docs.uploadedBy")}</span>
          <span>{t("docs.date")}</span>
          <span>{t("docs.pages")}</span>
          <span />
        </div>

        {pageItems.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title={t("docs.noSearchMatch")}
              description={t("docs.noSearchMatchDesc")}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setPage(0);
                  }}
                >
                  {t("docs.clearSearch")}
                </Button>
              }
            />
          </div>
        ) : (
          <div className="divide-y divide-border">
            {pageItems.map((doc) => (
              <div
                key={doc.id}
                className="grid gap-3 px-4 py-4 md:grid-cols-[1.4fr_0.7fr_0.7fr_0.5fr_0.5fr_auto] md:items-center md:gap-3"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{doc.title}</p>
                    <p className="truncate text-xs text-muted">{doc.filename}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <Badge tone="violet">{doc.typeLabel}</Badge>
                      <Badge
                        tone={
                          doc.confidentiality === "Restricted"
                            ? "danger"
                            : doc.confidentiality === "Internal"
                              ? "warning"
                              : "neutral"
                        }
                      >
                        {doc.confidentiality}
                      </Badge>
                      <span className="text-xs text-muted-soft">
                        {doc.sizeLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/app/cases/${doc.caseId}`}
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  {doc.caseId}
                </Link>
                <p className="text-sm text-muted">{doc.uploadedBy}</p>
                <p className="text-sm text-muted">{doc.uploadedAt}</p>
                <p className="text-sm text-muted">{doc.pageCount}</p>
                <div className="flex gap-2">
                  <Link href={`/app/cases/${doc.caseId}`}>
                    <Button variant="secondary" size="sm">
                      <Eye className="h-3.5 w-3.5" />
                      {t("common.openCase")}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="secondary"
          size="sm"
          disabled={safePage === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
        >
          <ChevronLeft className="h-4 w-4" />
          {t("common.previous")}
        </Button>
        <p className="text-sm text-muted">
          {t("common.pageOf", { page: safePage + 1, total: pageCount })}
          <span className="hidden sm:inline">
            {" "}
            ·{" "}
            {t("common.showingOf", {
              shown: pageItems.length,
              total: filtered.length.toLocaleString(),
            })}
          </span>
        </p>
        <Button
          variant="secondary"
          size="sm"
          disabled={safePage >= pageCount - 1}
          onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
        >
          {t("common.next")}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
