export type Role =
  | "case_officer"
  | "supervisor"
  | "department_head"
  | "ministry_leadership";

export type DemoStage =
  | "welcome"
  | "upload"
  | "processing"
  | "review"
  | "creating"
  | "case_created"
  | "assigned"
  | "task_submitted"
  | "supervisor_approved";

export type RiskLevel = "low" | "medium" | "high";
export type CaseStatus =
  | "draft"
  | "under_review"
  | "awaiting_approval"
  | "approved"
  | "closed";

export interface DemoDocument {
  id: string;
  filename: string;
  title: string;
  type:
    | "representation"
    | "record"
    | "inspection"
    | "filing"
    | "court_order"
    | "internal_memo";
  description: string;
  path: string;
  sizeLabel: string;
  sourceExcerpt: string;
}

export interface Officer {
  id: string;
  name: string;
  designation: string;
  specialty: string;
  activeCases: number;
  recommended?: boolean;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  sourceDocumentId?: string;
  kind: "historical" | "deadline" | "hearing" | "system";
  overdue?: boolean;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  actor: string;
}

export interface ExtractedFieldGroup {
  id: string;
  title: string;
  fields: { label: string; value: string; editable?: boolean; key?: string }[];
}

export interface AskResponse {
  id: string;
  matches: string[];
  answer: string;
  sources: { label: string; documentId?: string }[];
}

export const CASE_ID = "317-2026";

export const CANONICAL_CASE = {
  id: CASE_ID,
  title: "Settlement Case No. 317/2026",
  caseType: "Abandoned property land dispute",
  caseNumber: "317/2026",
  ministryFile: "MoHPW/AP/Legal/2026/184",
  court: "1st Court of Settlement, Dhaka",
  applicant: "Delta Urban Holdings Limited",
  companyRegistration: "C-145821/2018",
  property:
    "Holding 17/A, Road 6, Block D, Mirpur Housing Estate, Dhaka",
  gazetteReference: "AP-112/88, List 'Ka', dated 14 September 1988",
  claimedArea: "10.00 katha",
  officialArea: "9.85 katha",
  areaDifference: "0.15 katha",
  writtenStatementDue: "14 August 2026",
  nextHearing: "18 August 2026 at 10:30 AM",
  nextHearingShort: "18 August 2026",
  internalLegalOpinionDue: "8 August 2026",
  proposedOwner: "Md. Arif Rahman",
  proposedDesignation: "Senior Case Officer",
  status: "under_review" as CaseStatus,
  risk: "high" as RiskLevel,
  summary:
    "This case concerns an application by Delta Urban Holdings Limited regarding the release or correction of abandoned property records for Holding 17/A, Road 6, Block D, Mirpur Housing Estate, Dhaka. The case is currently under review before the 1st Court of Settlement, Dhaka. The uploaded records indicate a discrepancy between the applicant’s claimed land area of 10.00 katha and the official record / inspection finding of 9.85 katha.",
};

export const REQUIRED_DOCUMENTS: DemoDocument[] = [
  {
    id: "doc-01",
    filename: "01_Applicant_Representation.pdf",
    title: "Applicant Representation",
    type: "representation",
    description:
      "Formal representation submitted by Delta Urban Holdings Limited requesting review of abandoned property classification.",
    path: "/demo-documents/01_Applicant_Representation.pdf",
    sizeLabel: "36 KB",
    sourceExcerpt:
      "Delta Urban Holdings Limited (C-145821/2018) respectfully submits this representation concerning Holding 17/A, Road 6, Block D, Mirpur Housing Estate, Dhaka, claiming an area of 10.00 katha under Gazette reference AP-112/88, List 'Ka'.",
  },
  {
    id: "doc-02",
    filename: "02_Abandoned_Property_Record_Extract.pdf",
    title: "Abandoned Property Record Extract",
    type: "record",
    description:
      "Official extract from abandoned property records referencing Gazette AP-112/88.",
    path: "/demo-documents/02_Abandoned_Property_Record_Extract.pdf",
    sizeLabel: "61 KB",
    sourceExcerpt:
      "Record extract confirms property listed under Gazette AP-112/88, List 'Ka', dated 14 September 1988. Ministry file reference MoHPW/AP/Legal/2026/184. Official recorded area: 9.85 katha.",
  },
  {
    id: "doc-03",
    filename: "03_Field_Inspection_Report.pdf",
    title: "Field Inspection Report",
    type: "inspection",
    description:
      "On-site inspection findings for the Mirpur Housing Estate holding.",
    path: "/demo-documents/03_Field_Inspection_Report.pdf",
    sizeLabel: "33 KB",
    sourceExcerpt:
      "Field inspection completed on 25 July 2026. Measured land area: 9.85 katha. Boundary markers partially inconsistent with applicant claim of 10.00 katha. Discrepancy of 0.15 katha noted for legal review.",
  },
  {
    id: "doc-04",
    filename: "04_Settlement_Case_Filing_Summary.pdf",
    title: "Settlement Case Filing Summary",
    type: "filing",
    description:
      "Filing summary for Settlement Case No. 317/2026 before the 1st Court of Settlement.",
    path: "/demo-documents/04_Settlement_Case_Filing_Summary.pdf",
    sizeLabel: "43 KB",
    sourceExcerpt:
      "Settlement Case No. 317/2026 filed before the 1st Court of Settlement, Dhaka. Applicant: Delta Urban Holdings Limited. Subject property: Holding 17/A, Road 6, Block D, Mirpur Housing Estate, Dhaka.",
  },
  {
    id: "doc-05",
    filename: "05_Court_Notice_and_Order.pdf",
    title: "Court Notice and Order",
    type: "court_order",
    description:
      "Court notice setting written statement deadline and next hearing date.",
    path: "/demo-documents/05_Court_Notice_and_Order.pdf",
    sizeLabel: "46 KB",
    sourceExcerpt:
      "The 1st Court of Settlement, Dhaka directs that the written statement be filed on or before 14 August 2026. Next hearing scheduled for 18 August 2026 at 10:30 AM in Settlement Case No. 317/2026.",
  },
  {
    id: "doc-06",
    filename: "06_Ministry_Internal_Action_Memo.pdf",
    title: "Ministry Internal Action Memo",
    type: "internal_memo",
    description:
      "Internal ministry memo proposing case ownership and legal opinion timeline.",
    path: "/demo-documents/06_Ministry_Internal_Action_Memo.pdf",
    sizeLabel: "39 KB",
    sourceExcerpt:
      "Internal action memo recommends assignment to Md. Arif Rahman, Senior Case Officer. Internal legal opinion due 8 August 2026. File: MoHPW/AP/Legal/2026/184.",
  },
];

export const OFFICERS: Officer[] = [
  {
    id: "officer-arif",
    name: "Md. Arif Rahman",
    designation: "Senior Case Officer",
    specialty: "Land / abandoned property matters",
    activeCases: 7,
    recommended: true,
  },
  {
    id: "officer-nasrin",
    name: "Nasrin Akter",
    designation: "Case Officer",
    specialty: "Settlement court coordination",
    activeCases: 11,
  },
  {
    id: "officer-karim",
    name: "Farhan Karim",
    designation: "Legal Case Officer",
    specialty: "Ministry legal review",
    activeCases: 9,
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "tl-1",
    date: "14 Sep 1988",
    title: "Gazette reference recorded",
    description: "Property listed under AP-112/88, List 'Ka'.",
    sourceDocumentId: "doc-02",
    kind: "historical",
  },
  {
    id: "tl-2",
    date: "15 Jul 2026",
    title: "Applicant representation submitted",
    description: "Delta Urban Holdings Limited filed a formal representation.",
    sourceDocumentId: "doc-01",
    kind: "historical",
  },
  {
    id: "tl-3",
    date: "22 Jul 2026",
    title: "Abandoned property record reviewed",
    description: "Official record extract prepared for ministry file.",
    sourceDocumentId: "doc-02",
    kind: "historical",
  },
  {
    id: "tl-4",
    date: "25 Jul 2026",
    title: "Field inspection completed",
    description: "Inspection measured 9.85 katha against claimed 10.00 katha.",
    sourceDocumentId: "doc-03",
    kind: "historical",
  },
  {
    id: "tl-5",
    date: "30 Jul 2026",
    title: "Settlement case filing noted",
    description: "Settlement Case No. 317/2026 recorded.",
    sourceDocumentId: "doc-04",
    kind: "historical",
  },
  {
    id: "tl-6",
    date: "01 Aug 2026",
    title: "Court notice received",
    description: "Written statement and hearing dates issued.",
    sourceDocumentId: "doc-05",
    kind: "historical",
  },
  {
    id: "tl-7",
    date: "08 Aug 2026",
    title: "Internal legal opinion due",
    description: "Ministry internal deadline for legal opinion.",
    sourceDocumentId: "doc-06",
    kind: "deadline",
    overdue: true,
  },
  {
    id: "tl-8",
    date: "14 Aug 2026",
    title: "Written statement due",
    description: "Court-directed written statement deadline.",
    sourceDocumentId: "doc-05",
    kind: "deadline",
  },
  {
    id: "tl-9",
    date: "18 Aug 2026",
    title: "Hearing scheduled",
    description: "Next hearing at 10:30 AM before 1st Court of Settlement.",
    sourceDocumentId: "doc-05",
    kind: "hearing",
  },
];

export const EXTRACTION_GROUPS: ExtractedFieldGroup[] = [
  {
    id: "identity",
    title: "Case identity",
    fields: [
      { label: "Case type", value: CANONICAL_CASE.caseType, editable: true, key: "caseCategory" },
      { label: "Case number", value: CANONICAL_CASE.caseNumber },
      { label: "Ministry file", value: CANONICAL_CASE.ministryFile },
      { label: "Court", value: CANONICAL_CASE.court },
    ],
  },
  {
    id: "parties",
    title: "Parties and property",
    fields: [
      { label: "Applicant", value: CANONICAL_CASE.applicant },
      { label: "Company Registration", value: CANONICAL_CASE.companyRegistration },
      { label: "Property", value: CANONICAL_CASE.property },
    ],
  },
  {
    id: "dates",
    title: "Key dates",
    fields: [
      { label: "Written statement due", value: CANONICAL_CASE.writtenStatementDue },
      { label: "Next hearing", value: CANONICAL_CASE.nextHearing },
      { label: "Internal legal opinion due", value: CANONICAL_CASE.internalLegalOpinionDue },
    ],
  },
  {
    id: "signals",
    title: "Signals",
    fields: [
      { label: "Claimed area", value: CANONICAL_CASE.claimedArea },
      { label: "Official/inspection area", value: CANONICAL_CASE.officialArea },
      {
        label: "Discrepancy status",
        value: "Needs review",
        editable: true,
        key: "discrepancyNote",
      },
      { label: "Proposed owner", value: CANONICAL_CASE.proposedOwner },
      {
        label: "Responsible department",
        value: "Land Administration / Legal",
        editable: true,
        key: "department",
      },
    ],
  },
];

export const PROCESSING_STAGES = [
  {
    id: "reading",
    title: "Reading documents",
    detail: "6 documents found",
    duration: 1600,
  },
  {
    id: "identifying",
    title: "Identifying case information",
    detail: "Case references detected",
    duration: 1700,
  },
  {
    id: "matching",
    title: "Matching related entities",
    detail: "Property details matched",
    duration: 1600,
  },
  {
    id: "timeline",
    title: "Building case timeline",
    detail: "Court dates identified",
    duration: 1700,
  },
  {
    id: "deadlines",
    title: "Detecting deadlines and risks",
    detail: "Deadline extracted · discrepancy found",
    duration: 1900,
  },
  {
    id: "review",
    title: "Preparing review",
    detail: "Review package prepared",
    duration: 1500,
  },
] as const;

export const LEADERSHIP_METRICS = {
  activeCases: 1284,
  awaitingAction: 107,
  overdueActions: 34,
  hearingsThisWeek: 18,
  departments: [
    { name: "Land Administration", overdue: 12, color: "violet" },
    { name: "Legal", overdue: 9, color: "indigo" },
    { name: "Public Works", overdue: 7, color: "cyan" },
  ],
  statusBreakdown: [
    { label: "Under review", value: 482 },
    { label: "Awaiting approval", value: 214 },
    { label: "Awaiting documents", value: 318 },
    { label: "Hearing scheduled", value: 170 },
    { label: "Resolved", value: 100 },
  ],
  bottleneck: {
    title: "Potential bottleneck detected",
    summary: "Legal review is taking 38% longer than ministry average.",
    points: [
      "42 cases currently require legal review",
      "17 have waited longer than 14 days",
      "Average review time increased from 8 days to 11 days",
    ],
  },
  trend: [62, 68, 71, 74, 79, 86, 91, 88, 94, 101, 107],
};

export const ASK_RESPONSES: AskResponse[] = [
  {
    id: "why-open",
    matches: [
      "why is this case still open",
      "why is the case still open",
      "why open",
      "still open",
    ],
    answer:
      "The case remains open because the written statement deadline is pending and the internal legal opinion was overdue on 8 August 2026. The next hearing is scheduled for 18 August 2026 at 10:30 AM.",
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
      { label: "Case Timeline" },
    ],
  },
  {
    id: "needs-attention",
    matches: [
      "what needs attention",
      "needs attention in this case",
      "what needs attention in this case",
    ],
    answer:
      "This case needs attention on three fronts: the overdue internal legal opinion (due 8 August 2026), the court written statement due 14 August 2026, and the land area discrepancy of 0.15 katha between the applicant claim and inspection record.",
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Field Inspection Report", documentId: "doc-03" },
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
    ],
  },
  {
    id: "next-hearing",
    matches: [
      "what is the next hearing date",
      "next hearing",
      "hearing date",
    ],
    answer:
      "The next hearing for Settlement Case No. 317/2026 is scheduled for 18 August 2026 at 10:30 AM before the 1st Court of Settlement, Dhaka.",
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Case Timeline" },
    ],
  },
  {
    id: "high-risk",
    matches: [
      "why is the case high risk",
      "high risk",
      "why high risk",
    ],
    answer:
      "The case is marked high risk because an overdue legal opinion coincides with an imminent court written statement deadline, and documents show a measurable land area discrepancy that may affect the ministry’s response.",
    sources: [
      { label: "Court Notice and Order", documentId: "doc-05" },
      { label: "Field Inspection Report", documentId: "doc-03" },
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
    ],
  },
  {
    id: "discrepancy",
    matches: [
      "what discrepancy was found",
      "discrepancy",
      "land discrepancy",
    ],
    answer:
      "A land area discrepancy of 0.15 katha was found. The applicant claimed 10.00 katha, while the official abandoned property record and field inspection measured 9.85 katha.",
    sources: [
      { label: "Applicant Representation", documentId: "doc-01" },
      { label: "Abandoned Property Record Extract", documentId: "doc-02" },
      { label: "Field Inspection Report", documentId: "doc-03" },
    ],
  },
  {
    id: "who-own",
    matches: [
      "who should own this case",
      "who should own",
      "recommended owner",
      "case owner",
    ],
    answer:
      "Md. Arif Rahman, Senior Case Officer, is recommended to own this case. The recommendation is based on abandoned property and land dispute specialty, and a manageable active workload of 7 cases.",
    sources: [
      { label: "Ministry Internal Action Memo", documentId: "doc-06" },
      { label: "Case Timeline" },
    ],
  },
];

export const ROLE_LABELS: Record<Role, string> = {
  case_officer: "Case Officer",
  supervisor: "Supervisor",
  department_head: "Department Head",
  ministry_leadership: "Ministry Leadership",
};

export const DOCUMENT_TYPE_LABELS: Record<DemoDocument["type"], string> = {
  representation: "Representation",
  record: "Record",
  inspection: "Inspection",
  filing: "Filing",
  court_order: "Court order",
  internal_memo: "Internal memo",
};

export function getDocumentById(id: string) {
  return REQUIRED_DOCUMENTS.find((d) => d.id === id);
}

export function getDocumentByFilename(filename: string) {
  return REQUIRED_DOCUMENTS.find(
    (d) => d.filename.toLowerCase() === filename.toLowerCase()
  );
}
