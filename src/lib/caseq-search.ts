import type { CaseRecord } from "./seed/types";
import { DEMO_USER } from "./seed/types";

type Predicate = (c: CaseRecord) => boolean;

/** Deterministic natural-language filters for CaseQ demo phrases */
export function parseCaseQuery(query: string): Predicate | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  if (
    q.includes("abandoned property") &&
    (q.includes("hearing") || q.includes("this month"))
  ) {
    return (c) =>
      c.caseType === "abandoned_property" && Boolean(c.hearingDate);
  }

  if (q.includes("high risk") && q.includes("arif")) {
    return (c) => c.risk === "high" && c.ownerId === DEMO_USER.id;
  }

  if (q.includes("mirpur") && (q.includes("legal") || q.includes("review"))) {
    return (c) =>
      c.location.toLowerCase().includes("mirpur") &&
      (c.stage === "legal_review" || c.status === "under_review");
  }

  if (q.includes("delta urban")) {
    return (c) => c.primaryParty.toLowerCase().includes("delta urban");
  }

  if (q.includes("overdue") && q.includes("legal")) {
    return (c) =>
      c.stage === "legal_review" &&
      c.flags.some((f) => f.type === "deadline_overdue");
  }

  if (q.includes("hearings next week") || q.includes("hearing this week")) {
    return (c) => Boolean(c.hearingDate);
  }

  if (q.includes("assigned to arif") || q.includes("arif rahman")) {
    return (c) => c.ownerId === DEMO_USER.id;
  }

  return null;
}
