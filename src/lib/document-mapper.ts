import {
  getDocumentByFilename,
  REQUIRED_DOCUMENTS,
  type DemoDocument,
} from "./demo-data";

export interface UploadedFileMeta {
  id: string;
  filename: string;
  sizeLabel: string;
  matchedDocumentId?: string;
  status: "ready" | "unrecognized";
}

export function mapUploadedFilename(filename: string): UploadedFileMeta {
  const matched = getDocumentByFilename(filename);
  if (matched) {
    return {
      id: matched.id,
      filename: matched.filename,
      sizeLabel: matched.sizeLabel,
      matchedDocumentId: matched.id,
      status: "ready",
    };
  }

  return {
    id: `upload-${filename}-${Date.now()}`,
    filename,
    sizeLabel: "—",
    status: "unrecognized",
  };
}

export function areAllRequiredDocumentsUploaded(
  uploadedIds: string[]
): boolean {
  const set = new Set(uploadedIds);
  return REQUIRED_DOCUMENTS.every((d) => set.has(d.id));
}

export function getMatchedDocuments(uploadedIds: string[]): DemoDocument[] {
  return REQUIRED_DOCUMENTS.filter((d) => uploadedIds.includes(d.id));
}

export function seedAllDocuments(): string[] {
  return REQUIRED_DOCUMENTS.map((d) => d.id);
}
