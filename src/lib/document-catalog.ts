import { createSeededRandom, hashString, pad, pick } from "@/lib/seed/rng";
import { getSeedBundle } from "@/lib/seed/generator";
import { FIRST_NAMES, LAST_NAMES } from "@/lib/seed/types";

export interface DocumentCategory {
  id: string;
  label: string;
  description: string;
  count: number;
}

export interface CatalogDocument {
  id: string;
  categoryId: string;
  title: string;
  filename: string;
  caseId: string;
  uploadedBy: string;
  uploadedAt: string;
  pageCount: number;
  sizeLabel: string;
  confidentiality: "Public" | "Internal" | "Restricted";
  typeLabel: string;
}

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  {
    id: "court",
    label: "Court orders & notices",
    description: "Settlement court notices, orders and hearing schedules.",
    count: 214,
  },
  {
    id: "inspection",
    label: "Field inspection reports",
    description: "On-site verification and measurement findings.",
    count: 168,
  },
  {
    id: "representation",
    label: "Applicant representations",
    description: "Formal representations submitted by parties.",
    count: 312,
  },
  {
    id: "record",
    label: "Property record extracts",
    description: "Abandoned property and land record extracts.",
    count: 245,
  },
  {
    id: "memo",
    label: "Internal action memos",
    description: "Ministry internal notes and action requests.",
    count: 189,
  },
  {
    id: "filing",
    label: "Settlement filings",
    description: "Case filing summaries and court submissions.",
    count: 156,
  },
];

const TITLE_BY_CATEGORY: Record<string, string[]> = {
  court: [
    "Court notice and order",
    "Hearing schedule notice",
    "Written statement direction",
    "Interim order extract",
    "Settlement court summons",
  ],
  inspection: [
    "Field inspection report",
    "Boundary verification note",
    "Site measurement sheet",
    "Inspection photograph log",
    "Joint verification report",
  ],
  representation: [
    "Applicant representation",
    "Party submission letter",
    "Counsel representation",
    "Supplementary representation",
    "Objection petition",
  ],
  record: [
    "Abandoned property record extract",
    "Gazette list extract",
    "Mutation record copy",
    "Holding record summary",
    "Land schedule extract",
  ],
  memo: [
    "Internal action memo",
    "Legal opinion request",
    "Department routing note",
    "Case ownership recommendation",
    "Deadline escalation memo",
  ],
  filing: [
    "Settlement case filing summary",
    "Court submission bundle",
    "Index of documents filed",
    "Written statement filing",
    "Hearing brief filing",
  ],
};

const TYPE_LABEL: Record<string, string> = {
  court: "Court order",
  inspection: "Inspection",
  representation: "Representation",
  record: "Record",
  memo: "Internal memo",
  filing: "Filing",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

let cache: Record<string, CatalogDocument[]> | null = null;

function officerName(rng: () => number) {
  return `Md. ${pick(rng, FIRST_NAMES)} ${pick(rng, LAST_NAMES)}`;
}

function buildCategoryDocs(
  category: DocumentCategory,
  caseIds: string[]
): CatalogDocument[] {
  const rng = createSeededRandom(hashString(`docs-${category.id}-v1`));
  const titles = TITLE_BY_CATEGORY[category.id]!;
  const docs: CatalogDocument[] = [];

  for (let i = 0; i < category.count; i++) {
    const titleBase = pick(rng, titles);
    const caseId = caseIds[Math.floor(rng() * caseIds.length)]!;
    const seq = pad(i + 1, 4);
    const day = 1 + Math.floor(rng() * 28);
    const month = pick(rng, MONTHS);
    const year = rng() > 0.35 ? 2026 : 2025;
    const pages = 2 + Math.floor(rng() * 18);
    const kb = 28 + Math.floor(rng() * 220);
    const confRoll = rng();
    const confidentiality: CatalogDocument["confidentiality"] =
      confRoll > 0.85 ? "Restricted" : confRoll > 0.45 ? "Internal" : "Public";

    docs.push({
      id: `${category.id}-${seq}`,
      categoryId: category.id,
      title: `${titleBase} · ${caseId}`,
      filename: `${category.id}_${seq}_${caseId.replace(/[^A-Za-z0-9]/g, "_")}.pdf`,
      caseId,
      uploadedBy: officerName(rng),
      uploadedAt: `${pad(day, 2)} ${month} ${year}`,
      pageCount: pages,
      sizeLabel: `${kb} KB`,
      confidentiality,
      typeLabel: TYPE_LABEL[category.id]!,
    });
  }

  return docs;
}

export function getDocumentCatalog(): Record<string, CatalogDocument[]> {
  if (cache) return cache;
  const caseIds = getSeedBundle().cases.map((c) => c.caseId);
  const map: Record<string, CatalogDocument[]> = {};
  for (const cat of DOCUMENT_CATEGORIES) {
    map[cat.id] = buildCategoryDocs(cat, caseIds);
  }
  cache = map;
  return cache;
}

export function getCategoryById(id: string) {
  return DOCUMENT_CATEGORIES.find((c) => c.id === id);
}

export function getDocumentsByCategory(id: string) {
  return getDocumentCatalog()[id] ?? [];
}
