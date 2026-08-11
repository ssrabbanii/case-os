import { CANONICAL_CASE } from "./demo-data";

export interface AskChart {
  type: "bar" | "spark" | "status";
  title: string;
  data: { label: string; value: number }[];
}

export interface AskMetric {
  label: string;
  value: string;
  tone?: "violet" | "amber" | "rose" | "cyan" | "green";
}

export interface RichAskResponse {
  id: string;
  matches: string[];
  thinkingSteps: string[];
  answerMarkdown: string;
  metrics?: AskMetric[];
  chart?: AskChart;
  sources: { label: string; documentId?: string; detail?: string }[];
  followUps: string[];
}

export const SUGGESTED_QUERIES = [
  "Why is COS-2026-00317 high risk?",
  "What needs to happen next on this case?",
  "What discrepancy was identified in the land area?",
  "Which documents support the written statement deadline?",
  "Who should own the Delta Urban case?",
  "Show high-risk cases with hearings this week",
  "Why is legal review a bottleneck?",
  "Summarise overdue actions across the ministry",
  "What is the next hearing date for Settlement Case 317/2026?",
  "Compare claimed vs official land measurement",
  "Which officers have the highest workload?",
  "What escalations need leadership attention?",
  "Explain the Mirpur abandoned property timeline",
  "How many cases are awaiting approval?",
  "What related cases share this property reference?",
  "Draft a hearing preparation brief for this case",
];

const RICH_RESPONSES: RichAskResponse[] = [
  {
    id: "high-risk",
    matches: [
      "why is cos-2026-00317 high risk",
      "why is the case high risk",
      "high risk",
      "why high risk",
    ],
    thinkingSteps: [
      "Locating Settlement Case No. 317/2026 in the active portfolio…",
      "Reading court notice, inspection report and internal action memo…",
      "Comparing claimed land area against official / field measurement…",
      "Checking deadline proximity and overdue legal opinion status…",
      "Assembling risk factors with source evidence…",
    ],
    answerMarkdown: `**COS-2026-00317 is marked High Risk for three compounding reasons.**

### 1. Overdue legal obligation
The internal legal opinion was due on **8 August 2026** and remains outstanding. That alone elevates procedural risk because the court written statement depends on it.

### 2. Imminent court deadline
The written statement is due **14 August 2026**, with the next hearing on **18 August 2026 at 10:30 AM** before the 1st Court of Settlement, Dhaka.

### 3. Material factual conflict
Documents show a land measurement discrepancy:
- Applicant claim: **10.00 katha**
- Official / inspection: **9.85 katha**
- Difference: **0.15 katha**

Taken together, CaseOS treats this as a high-risk matter because a missed court response combined with an unresolved factual conflict can weaken the ministry’s position at hearing.`,
    metrics: [
      { label: "Risk", value: "High", tone: "rose" },
      { label: "Priority", value: "High", tone: "amber" },
      { label: "Days to WS", value: "3", tone: "amber" },
      { label: "Area gap", value: "0.15 katha", tone: "violet" },
    ],
    chart: {
      type: "bar",
      title: "Risk signal strength",
      data: [
        { label: "Overdue opinion", value: 92 },
        { label: "Court deadline", value: 88 },
        { label: "Land conflict", value: 76 },
        { label: "Doc completeness", value: 64 },
      ],
    },
    sources: [
      {
        label: "Court Notice and Order",
        documentId: "doc-05",
        detail: "Written statement due 14 Aug · Hearing 18 Aug 10:30 AM",
      },
      {
        label: "Field Inspection Report",
        documentId: "doc-03",
        detail: "Measured area 9.85 katha",
      },
      {
        label: "Ministry Internal Action Memo",
        documentId: "doc-06",
        detail: "Legal opinion due 8 Aug 2026",
      },
    ],
    followUps: [
      "What needs to happen next on this case?",
      "Compare claimed vs official land measurement",
      "Which documents support the written statement deadline?",
    ],
  },
  {
    id: "needs-attention",
    matches: [
      "what needs to happen next",
      "what needs attention",
      "next on this case",
      "next action",
    ],
    thinkingSteps: [
      "Loading case workflow stage and open tasks…",
      "Checking overdue vs upcoming deadlines…",
      "Identifying blocked dependencies…",
      "Ranking recommended actions by urgency…",
    ],
    answerMarkdown: `**Next actions for Settlement Case No. 317/2026, ordered by urgency:**

1. **Complete / obtain the internal legal opinion** (overdue since 8 August 2026).
2. **Prepare the written statement** for filing by 14 August 2026.
3. **Confirm the land discrepancy note** (10.00 vs 9.85 katha) so counsel language is consistent.
4. **Obtain supervisor approval** before court submission.
5. **Prepare for the 18 August 2026 hearing** (10:30 AM).

CaseOS recommends treating steps 1–2 as the same workstream: the legal opinion unlocks a defensible written statement.`,
    metrics: [
      { label: "Open tasks", value: "4", tone: "amber" },
      { label: "Blocked", value: "1", tone: "rose" },
      { label: "Due soon", value: "2", tone: "violet" },
    ],
    chart: {
      type: "status",
      title: "Workflow progress",
      data: [
        { label: "Done", value: 4 },
        { label: "Current", value: 1 },
        { label: "Pending", value: 4 },
      ],
    },
    sources: [
      { label: "Case Timeline", detail: "Deadlines and hearing nodes" },
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
      { label: "Court Notice and Order", documentId: "doc-05" },
    ],
    followUps: [
      "Why is COS-2026-00317 high risk?",
      "Draft a hearing preparation brief for this case",
      "Who should own the Delta Urban case?",
    ],
  },
  {
    id: "discrepancy",
    matches: [
      "discrepancy",
      "land area",
      "claimed vs official",
      "measurement",
      "10.00",
      "9.85",
    ],
    thinkingSteps: [
      "Extracting claimed area from applicant representation…",
      "Extracting official area from abandoned property record…",
      "Cross-checking field inspection measurement…",
      "Computing difference and confidence…",
    ],
    answerMarkdown: `**A land measurement discrepancy of 0.15 katha was identified.**

| Source | Area |
|---|---|
| Applicant Representation | **10.00 katha** |
| Abandoned Property Record Extract | **9.85 katha** |
| Field Inspection Report | **9.85 katha** |

CaseOS marks this as **Needs review** because two independent official sources agree at 9.85 katha while the applicant claim remains at 10.00 katha. This should be explicitly addressed in the written statement and legal opinion.`,
    metrics: [
      { label: "Claimed", value: "10.00", tone: "violet" },
      { label: "Official", value: "9.85", tone: "cyan" },
      { label: "Difference", value: "0.15", tone: "amber" },
    ],
    chart: {
      type: "bar",
      title: "Area comparison (katha × 100)",
      data: [
        { label: "Claimed", value: 1000 },
        { label: "Record", value: 985 },
        { label: "Inspection", value: 985 },
      ],
    },
    sources: [
      { label: "Applicant Representation", documentId: "doc-01" },
      { label: "Abandoned Property Record Extract", documentId: "doc-02" },
      { label: "Field Inspection Report", documentId: "doc-03" },
    ],
    followUps: [
      "Why is COS-2026-00317 high risk?",
      "What needs to happen next on this case?",
    ],
  },
  {
    id: "hearing",
    matches: ["hearing", "next hearing", "18 august", "settlement case 317"],
    thinkingSteps: [
      "Searching court notice for hearing schedule…",
      "Confirming courtroom and case number…",
      "Linking related submission deadlines…",
    ],
    answerMarkdown: `**Next hearing for Settlement Case No. 317/2026**

- **Date:** 18 August 2026  
- **Time:** 10:30 AM  
- **Court:** 1st Court of Settlement, Dhaka  
- **Preceding deadline:** Written statement due 14 August 2026  

CaseOS recommends completing the legal opinion and written statement at least 48 hours before the hearing so supervisor approval can finish in time.`,
    metrics: [
      { label: "Hearing", value: "18 Aug", tone: "cyan" },
      { label: "WS due", value: "14 Aug", tone: "amber" },
      { label: "Court", value: "1st COS", tone: "violet" },
    ],
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Case Timeline" },
    ],
    followUps: [
      "Which documents support the written statement deadline?",
      "Draft a hearing preparation brief for this case",
    ],
  },
  {
    id: "owner",
    matches: ["who should own", "owner", "arif", "assign"],
    thinkingSteps: [
      "Matching case type to officer specialty…",
      "Comparing active caseloads…",
      "Checking abandoned property experience signals…",
    ],
    answerMarkdown: `**Recommended owner: Md. Arif Rahman, Senior Case Officer.**

Reasoning:
- Specialty covers **land / abandoned property** matters
- Current active load is manageable (**18 cases**, rising to 19 after this assignment)
- Internal action memo already proposes him for MoHPW/AP/Legal/2026/184

Alternative officers exist, but Arif is the strongest specialty + capacity match for this file.`,
    metrics: [
      { label: "Recommended", value: "Arif", tone: "green" },
      { label: "Active", value: "18", tone: "violet" },
      { label: "High risk", value: "2", tone: "amber" },
    ],
    sources: [
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
      { label: "Officer workload model" },
    ],
    followUps: [
      "Which officers have the highest workload?",
      "What needs to happen next on this case?",
    ],
  },
  {
    id: "bottleneck",
    matches: ["bottleneck", "legal review", "why is legal"],
    thinkingSteps: [
      "Aggregating cases currently in legal review…",
      "Measuring wait times vs ministry average…",
      "Identifying aged backlog over 14 days…",
    ],
    answerMarkdown: `**Legal review is the primary ministry bottleneck.**

- **42** cases currently require legal review  
- **17** have waited longer than 14 days  
- Average review time rose from **8 days → 11 days** (**+38%**)

This pattern concentrates risk in court-facing abandoned property and litigation matters, where delayed opinions cascade into written-statement failures.`,
    metrics: [
      { label: "In legal review", value: "42", tone: "violet" },
      { label: ">14 days", value: "17", tone: "rose" },
      { label: "Avg days", value: "11", tone: "amber" },
    ],
    chart: {
      type: "spark",
      title: "Legal review age trend",
      data: [
        { label: "W1", value: 8 },
        { label: "W2", value: 8 },
        { label: "W3", value: 9 },
        { label: "W4", value: 10 },
        { label: "W5", value: 11 },
        { label: "W6", value: 11 },
      ],
    },
    sources: [
      { label: "Ministry operations metrics" },
      { label: "Legal Affairs backlog extract" },
    ],
    followUps: [
      "Summarise overdue actions across the ministry",
      "What escalations need leadership attention?",
    ],
  },
  {
    id: "ministry-overdue",
    matches: ["overdue actions", "summarise overdue", "ministry"],
    thinkingSteps: [
      "Counting overdue deadline flags across active cases…",
      "Grouping by department…",
      "Ranking severity…",
    ],
    answerMarkdown: `**Ministry overdue snapshot**

Across the live portfolio, CaseOS currently tracks **34 overdue actions**.

Department concentration:
- Land Administration — highest overdue count  
- Legal Affairs — second, driven by opinion delays  
- Public Works — contractor claim follow-ups  

Leadership should prioritise overdue legal opinions that sit in front of court deadlines within 7 days.`,
    metrics: [
      { label: "Overdue", value: "34", tone: "rose" },
      { label: "Needs action", value: "107", tone: "amber" },
      { label: "Active", value: "1,284", tone: "violet" },
    ],
    chart: {
      type: "bar",
      title: "Overdue by department",
      data: [
        { label: "Land", value: 12 },
        { label: "Legal", value: 9 },
        { label: "PWD", value: 7 },
        { label: "Other", value: 6 },
      ],
    },
    sources: [
      { label: "Dashboard metrics" },
      { label: "Department attention cards" },
    ],
    followUps: [
      "Why is legal review a bottleneck?",
      "What escalations need leadership attention?",
    ],
  },
  {
    id: "high-risk-hearings",
    matches: [
      "high-risk cases with hearings",
      "hearings this week",
      "high risk cases with hearing",
    ],
    thinkingSteps: [
      "Filtering high-risk active cases…",
      "Intersecting with hearing dates in the next 7 days…",
      "Sorting by deadline proximity…",
    ],
    answerMarkdown: `**High-risk cases with hearings this week**

CaseOS finds a focused set of matters where high risk coincides with an upcoming hearing. The demo settlement case (**COS-2026-00317 / Settlement Case No. 317/2026**) is the clearest example:

- Hearing: **18 August 2026, 10:30 AM**
- Written statement: **14 August 2026**
- Legal opinion: **overdue since 8 August 2026**
- Land discrepancy: **0.15 katha**

Additional portfolio hearings exist across MoHPW and PWD; open CaseQ → *Court This Week* filtered by High Risk for the full list.`,
    metrics: [
      { label: "Hearings/week", value: "18", tone: "cyan" },
      { label: "High risk", value: "126", tone: "rose" },
      { label: "Demo case", value: "317/2026", tone: "violet" },
    ],
    sources: [
      { label: "Court calendar" },
      { label: "Court Notice and Order", documentId: "doc-05" },
    ],
    followUps: [
      "Why is COS-2026-00317 high risk?",
      "What is the next hearing date for Settlement Case 317/2026?",
    ],
  },
  {
    id: "documents-deadline",
    matches: [
      "documents support",
      "written statement deadline",
      "which documents",
    ],
    thinkingSteps: [
      "Tracing deadline provenance…",
      "Collecting supporting source excerpts…",
      "Ranking document relevance…",
    ],
    answerMarkdown: `**Documents supporting the written statement deadline**

The **14 August 2026** written statement deadline is grounded primarily in:

1. **Court Notice and Order** — directs filing on or before 14 August 2026 and sets the 18 August hearing.
2. **Settlement Case Filing Summary** — confirms Settlement Case No. 317/2026 and parties.
3. **Ministry Internal Action Memo** — ties the ministry response path and legal opinion due date (8 August).

Supporting context documents (representation, record extract, inspection) inform the substance of the statement but do not themselves set the court deadline.`,
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Settlement Case Filing Summary", documentId: "doc-04" },
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
    ],
    followUps: [
      "What discrepancy was identified in the land area?",
      "Draft a hearing preparation brief for this case",
    ],
  },
  {
    id: "workload",
    matches: ["highest workload", "officer workload", "farzana"],
    thinkingSteps: [
      "Loading officer capacity model…",
      "Comparing active and high-risk counts…",
      "Generating redistribution recommendation…",
    ],
    answerMarkdown: `**Officer workload highlights**

- **Md. Arif Rahman** — 18 active, 2 high risk, capacity **Moderate**
- **Farzana Islam** — 16 active, **6 high risk**, capacity **High**

**AI recommendation:** Consider redistributing three new land matters away from Farzana Islam because her current high-risk workload exceeds the team average.`,
    metrics: [
      { label: "Arif active", value: "18", tone: "violet" },
      { label: "Farzana HR", value: "6", tone: "rose" },
    ],
    chart: {
      type: "bar",
      title: "High-risk cases by officer",
      data: [
        { label: "Farzana", value: 6 },
        { label: "Arif", value: 2 },
        { label: "Team avg", value: 3 },
      ],
    },
    sources: [{ label: "Officer workload model" }, { label: "Management · Workload" }],
    followUps: [
      "What escalations need leadership attention?",
      "Who should own the Delta Urban case?",
    ],
  },
  {
    id: "escalations",
    matches: ["escalations", "leadership attention"],
    thinkingSteps: [
      "Scanning critical overdue and court-deadline risk groups…",
      "Clustering inactive and approval-delayed matters…",
    ],
    answerMarkdown: `**Escalations needing leadership attention**

CaseOS currently groups escalations into:
- Critical overdue
- Court deadline risk
- Inactive 30+ days
- Senior approval delayed
- Unresolved data conflicts

The demo settlement case sits in **Court deadline risk** because the overdue legal opinion sits immediately upstream of a written statement and hearing.`,
    metrics: [
      { label: "Escalated", value: "48", tone: "rose" },
      { label: "Overdue", value: "34", tone: "amber" },
    ],
    sources: [{ label: "Escalation center" }, { label: "Case flags" }],
    followUps: [
      "Why is legal review a bottleneck?",
      "Summarise overdue actions across the ministry",
    ],
  },
  {
    id: "timeline",
    matches: ["mirpur", "timeline", "chronology"],
    thinkingSteps: [
      "Reconstructing chronology from uploaded documents…",
      "Ordering gazette → representation → inspection → court…",
    ],
    answerMarkdown: `**Mirpur abandoned property chronology (Holding 17/A)**

- **14 Sep 1988** — Gazette AP-112/88, List 'Ka' recorded  
- **15 Jul 2026** — Applicant representation submitted  
- **22 Jul 2026** — Abandoned property record reviewed  
- **25 Jul 2026** — Field inspection completed (9.85 katha)  
- **30 Jul 2026** — Settlement case filing noted  
- **01 Aug 2026** — Court notice received  
- **08 Aug 2026** — Internal legal opinion due (**overdue**)  
- **14 Aug 2026** — Written statement due  
- **18 Aug 2026** — Hearing scheduled (10:30 AM)

Property: ${CANONICAL_CASE.property}`,
    sources: [
      { label: "Case Timeline" },
      { label: "Applicant Representation", documentId: "doc-01" },
      { label: "Court Notice and Order", documentId: "doc-05" },
    ],
    followUps: [
      "Compare claimed vs official land measurement",
      "Why is COS-2026-00317 high risk?",
    ],
  },
  {
    id: "approvals-count",
    matches: ["awaiting approval", "how many cases are awaiting"],
    thinkingSteps: [
      "Aggregating awaiting-approval status across portfolio…",
    ],
    answerMarkdown: `**167 cases** are currently in **Awaiting Approval** status across the ministry portfolio.

This includes supervisor and section-head queues. For presentation, your demo case enters this bucket after the case officer submits a court response and requests approval.`,
    metrics: [
      { label: "Awaiting approval", value: "167", tone: "amber" },
      { label: "Active", value: "1,284", tone: "violet" },
    ],
    sources: [{ label: "Portfolio status distribution" }],
    followUps: [
      "What escalations need leadership attention?",
      "Which officers have the highest workload?",
    ],
  },
  {
    id: "related",
    matches: ["related cases", "property reference", "same applicant"],
    thinkingSteps: [
      "Matching property references…",
      "Matching applicant entity…",
      "Scoring similarity…",
    ],
    answerMarkdown: `**Related cases for the Mirpur / Delta Urban matter**

- **COS-2024-00741** — Shared property reference  
- **COS-2025-01128** — Same applicant entity  
- **COS-2023-00409** — Similar abandoned property issue  
- **COS-2025-01992** — Same administrative area  

These links help reviewers reuse prior legal reasoning and avoid inconsistent ministry positions.`,
    sources: [{ label: "Related case graph" }, { label: "Party intelligence" }],
    followUps: [
      "Explain the Mirpur abandoned property timeline",
      "Why is COS-2026-00317 high risk?",
    ],
  },
  {
    id: "hearing-brief",
    matches: ["hearing preparation brief", "draft a hearing"],
    thinkingSteps: [
      "Collecting parties, deadlines and discrepancy facts…",
      "Drafting structured hearing brief…",
      "Attaching source citations…",
    ],
    answerMarkdown: `**Hearing preparation brief — Settlement Case No. 317/2026**

**Matter:** Abandoned property / land dispute  
**Applicant:** Delta Urban Holdings Limited (C-145821/2018)  
**Property:** Holding 17/A, Road 6, Block D, Mirpur Housing Estate, Dhaka  
**Court:** 1st Court of Settlement, Dhaka · 18 Aug 2026, 10:30 AM  

**Key issues for counsel**
1. Overdue internal legal opinion (due 8 Aug)
2. Written statement due 14 Aug
3. Area discrepancy 10.00 vs 9.85 katha

**Recommended posture**
Acknowledge official/inspection measurement, explain variance handling, and confirm filing readiness before hearing.`,
    metrics: [
      { label: "Confidence", value: "High", tone: "green" },
      { label: "Sources", value: "6 docs", tone: "violet" },
    ],
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Field Inspection Report", documentId: "doc-03" },
      { label: "Applicant Representation", documentId: "doc-01" },
    ],
    followUps: [
      "What needs to happen next on this case?",
      "Which documents support the written statement deadline?",
    ],
  },
];

export function findRichAskResponse(query: string): RichAskResponse | null {
  const normalized = query.trim().toLowerCase().replace(/[?!.,]/g, "");
  if (!normalized) return null;

  for (const response of RICH_RESPONSES) {
    if (
      response.matches.some((m) => normalized.includes(m) || m.includes(normalized))
    ) {
      return response;
    }
  }

  if (normalized.includes("risk")) return RICH_RESPONSES.find((r) => r.id === "high-risk")!;
  if (normalized.includes("hearing")) return RICH_RESPONSES.find((r) => r.id === "hearing")!;
  if (normalized.includes("discrep") || normalized.includes("katha"))
    return RICH_RESPONSES.find((r) => r.id === "discrepancy")!;
  if (normalized.includes("owner") || normalized.includes("assign"))
    return RICH_RESPONSES.find((r) => r.id === "owner")!;
  if (normalized.includes("bottleneck") || normalized.includes("legal review"))
    return RICH_RESPONSES.find((r) => r.id === "bottleneck")!;
  if (normalized.includes("overdue"))
    return RICH_RESPONSES.find((r) => r.id === "ministry-overdue")!;
  if (normalized.includes("workload"))
    return RICH_RESPONSES.find((r) => r.id === "workload")!;
  if (normalized.includes("escalat"))
    return RICH_RESPONSES.find((r) => r.id === "escalations")!;
  if (normalized.includes("timeline") || normalized.includes("mirpur"))
    return RICH_RESPONSES.find((r) => r.id === "timeline")!;
  if (normalized.includes("related"))
    return RICH_RESPONSES.find((r) => r.id === "related")!;
  if (normalized.includes("brief"))
    return RICH_RESPONSES.find((r) => r.id === "hearing-brief")!;
  if (normalized.includes("attention") || normalized.includes("next"))
    return RICH_RESPONSES.find((r) => r.id === "needs-attention")!;

  return null;
}

/** Back-compat for older callers */
export function findAskResponse(query: string) {
  const rich = findRichAskResponse(query);
  if (!rich) return null;
  return {
    id: rich.id,
    matches: rich.matches,
    answer: rich.answerMarkdown.replace(/\*\*/g, "").replace(/#{1,3}\s/g, ""),
    sources: rich.sources.map((s) => ({
      label: s.label,
      documentId: s.documentId,
    })),
  };
}
