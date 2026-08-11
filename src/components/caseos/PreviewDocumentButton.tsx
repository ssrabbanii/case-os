"use client";

import { Eye } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/app-store";

/** Opens PDF in the in-app preview modal instead of a new tab */
export function PreviewDocumentButton({
  path,
  title,
  filename,
  size = "sm",
  variant = "secondary",
  label = "Preview",
}: {
  path: string;
  title: string;
  filename?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "ghost" | "soft";
  label?: string;
}) {
  const openPdfPreview = useAppStore((s) => s.openPdfPreview);

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => openPdfPreview({ path, title, filename })}
    >
      <Eye className="h-3.5 w-3.5" />
      {label}
    </Button>
  );
}
