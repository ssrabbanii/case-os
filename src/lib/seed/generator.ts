import {
  ACTIVE_STATUS_TARGETS,
  CASE_TYPE_LABELS,
  DEMO_USER,
  DEPARTMENT_NAMES,
  DHAKA_AREAS,
  DISTRICTS,
  FIRST_NAMES,
  FLAG_LABELS,
  LAST_NAMES,
  ORGANISATION_DEFS,
  PRIORITY_TARGETS,
  RISK_TARGETS,
  TOTAL_ACTIVE,
  TOTAL_HISTORICAL,
  type AppRole,
  type CaseFlag,
  type CaseRecord,
  type CaseStage,
  type CaseStatus,
  type CaseType,
  type Department,
  type FlagType,
  type Officer,
  type Organisation,
  type PartyType,
  type Priority,
  type RiskLevel,
} from "./types";
import {
  DEMO_TODAY,
  createSeededRandom,
  daysAgo,
  formatDay,
  hashString,
  pad,
  pick,
  pickN,
} from "./rng";

const CASE_TYPES: CaseType[] = [
  "land_dispute",
  "abandoned_property",
  "litigation",
  "procurement_dispute",
  "contractor_claim",
  "administrative",
  "project_dispute",
  "audit",
  "disciplinary",
  "inter_agency",
];

const PARTY_TYPES: PartyType[] = [
  "individual",
  "corporate",
  "government",
  "contractor",
  "developer",
  "association",
  "multiple",
];

const FLAG_POOL: FlagType[] = [
  "deadline_approaching",
  "deadline_overdue",
  "legal_opinion_missing",
  "document_missing",
  "conflicting_information",
  "officer_action_overdue",
  "court_hearing_approaching",
  "no_activity_30",
  "related_case",
  "supervisor_review_required",
  "external_response_pending",
  "data_quality_issue",
];

const NEXT_ACTIONS = [
  "Prepare legal opinion",
  "Request missing documents",
  "Complete field verification",
  "Draft written statement",
  "Obtain supervisor approval",
  "File court response",
  "Schedule inspection",
  "Clarify party information",
  "Review related case linkage",
  "Update ministry file note",
  "Escalate for leadership review",
  "Confirm hearing attendance",
];

const COMPANY_PREFIXES = [
  "Delta", "Green", "Eastern", "Bengal", "Metro", "Prime", "Skyline", "River",
  "Golden", "City", "Horizon", "National", "United", "Pacific", "Summit",
];
const COMPANY_SUFFIXES = [
  "Holdings Limited", "Developers Ltd", "Properties Ltd", "Construction Ltd",
  "Trading Co.", "Enterprises", "Group", "Real Estate Ltd", "Infrastructure Ltd",
];

function personName(rng: () => number) {
  const honorific = rng() > 0.55 ? "Md. " : rng() > 0.7 ? "Mrs. " : "";
  return `${honorific}${pick(rng, FIRST_NAMES)} ${pick(rng, LAST_NAMES)}`;
}

function companyName(rng: () => number) {
  return `${pick(rng, COMPANY_PREFIXES)} ${pick(rng, COMPANY_SUFFIXES)}`;
}

function statusToStage(status: CaseStatus): CaseStage {
  switch (status) {
    case "under_review":
      return "initial_review";
    case "assigned":
      return "assigned";
    case "awaiting_information":
      return "awaiting_information";
    case "awaiting_approval":
      return "awaiting_approval";
    case "court_action_due":
      return "court_action";
    case "on_hold":
      return "legal_review";
    case "escalated":
      return "legal_review";
    case "closed":
      return "closed";
  }
}

function typePrefix(type: CaseType): string {
  const map: Record<CaseType, string> = {
    land_dispute: "LND",
    abandoned_property: "AP",
    litigation: "LIT",
    procurement_dispute: "PRC",
    contractor_claim: "CON",
    administrative: "ADM",
    project_dispute: "PRJ",
    audit: "AUD",
    disciplinary: "DIS",
    inter_agency: "IA",
  };
  return map[type];
}

function buildDepartments(): Department[] {
  const depts: Department[] = [];
  ORGANISATION_DEFS.forEach((org, oi) => {
    const count = oi < 4 ? 4 : oi < 10 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const name = DEPARTMENT_NAMES[(oi * 3 + i) % DEPARTMENT_NAMES.length]!;
      depts.push({
        id: `dept-${org.shortCode.toLowerCase()}-${i}`,
        name,
        organisationId: org.id,
      });
    }
  });
  // Ensure Arif's department exists with stable id
  if (!depts.find((d) => d.id === DEMO_USER.departmentId)) {
    depts.unshift({
      id: DEMO_USER.departmentId,
      name: DEMO_USER.departmentName,
      organisationId: DEMO_USER.organisationId,
    });
  }
  return depts;
}

function buildOfficers(departments: Department[], rng: () => number): Officer[] {
  const officers: Officer[] = [
    {
      id: DEMO_USER.id,
      name: DEMO_USER.name,
      designation: DEMO_USER.designation,
      role: DEMO_USER.role,
      organisationId: DEMO_USER.organisationId,
      departmentId: DEMO_USER.departmentId,
      activeCases: 18,
      highRiskCases: 2,
      overdueTasks: 3,
      upcomingHearings: 1,
      capacity: "moderate",
      avgResponseDays: 2.4,
      email: DEMO_USER.email,
    },
  ];

  const roles: AppRole[] = [
    "case_officer",
    "senior_case_officer",
    "supervisor",
    "legal_officer",
    "department_head",
    "auditor",
    "digitisation_officer",
    "court_coordinator",
  ];

  for (let i = 0; i < 239; i++) {
    const dept = pick(rng, departments);
    const org = ORGANISATION_DEFS.find((o) => o.id === dept.organisationId)!;
    const first = pick(rng, FIRST_NAMES);
    const last = pick(rng, LAST_NAMES);
    const name = `${rng() > 0.5 ? "Md. " : ""}${first} ${last}`;
    const role = pick(rng, roles);
    const active = Math.floor(4 + rng() * 22);
    const highRisk = Math.floor(rng() * Math.min(8, active / 2));
    officers.push({
      id: `officer-${i + 1}`,
      name,
      designation:
        role === "legal_officer"
          ? "Legal Officer"
          : role === "supervisor"
            ? "Section Head"
            : role === "department_head"
              ? "Department Head"
              : role === "senior_case_officer"
                ? "Senior Case Officer"
                : "Case Officer",
      role,
      organisationId: org.id,
      departmentId: dept.id,
      activeCases: active,
      highRiskCases: highRisk,
      overdueTasks: Math.floor(rng() * 6),
      upcomingHearings: Math.floor(rng() * 3),
      capacity: highRisk >= 5 ? "high" : active > 16 ? "moderate" : "low",
      avgResponseDays: Number((1.5 + rng() * 4).toFixed(1)),
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${org.shortCode.toLowerCase()}.gov.bd`,
    });
  }

  // Ensure Farzana exists as mentioned in spec
  officers.push({
    id: "officer-farzana",
    name: "Farzana Islam",
    designation: "Senior Case Officer",
    role: "senior_case_officer",
    organisationId: "org-mohpw",
    departmentId: DEMO_USER.departmentId,
    activeCases: 16,
    highRiskCases: 6,
    overdueTasks: 5,
    upcomingHearings: 2,
    capacity: "high",
    avgResponseDays: 3.8,
    email: "farzana.islam@mohpw.gov.bd",
  });

  return officers;
}

function expandTargets<T extends string>(
  targets: Array<Record<string, unknown> & { count: number }>,
  key: string,
  total: number
): T[] {
  const arr: T[] = [];
  for (const t of targets) {
    const value = t[key] as T;
    for (let i = 0; i < t.count; i++) arr.push(value);
  }
  while (arr.length < total) arr.push(arr[arr.length - 1]!);
  return arr.slice(0, total);
}

function shuffleInPlace<T>(arr: T[], rng: () => number) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
}

function makeFlags(rng: () => number, risk: RiskLevel, status: CaseStatus): CaseFlag[] {
  const count =
    risk === "high" ? 2 + Math.floor(rng() * 2) : rng() > 0.55 ? 1 : rng() > 0.75 ? 2 : 0;
  if (count === 0) return [];
  const types = pickN(rng, FLAG_POOL, count);
  if (status === "awaiting_approval" && !types.includes("supervisor_review_required")) {
    types[0] = "supervisor_review_required";
  }
  return types.map((type) => ({
    type,
    severity:
      type.includes("overdue") || type === "unusual_activity"
        ? "critical"
        : risk === "high"
          ? "high"
          : "medium",
    label: FLAG_LABELS[type],
    explanation: `${FLAG_LABELS[type]} detected from case activity and deadline records.`,
  }));
}

function buildTitle(
  rng: () => number,
  type: CaseType,
  party: string,
  location: string
) {
  const labels = CASE_TYPE_LABELS[type];
  const variants = [
    `${labels} — ${party}`,
    `${party} · ${location}`,
    `${labels} concerning ${location}`,
    `Review of ${labels.toLowerCase()} for ${party}`,
  ];
  return pick(rng, variants);
}

function buildCases(
  officers: Officer[],
  departments: Department[],
  rng: () => number
): CaseRecord[] {
  const statuses = expandTargets<CaseStatus>(
    ACTIVE_STATUS_TARGETS,
    "status",
    TOTAL_ACTIVE
  );
  const priorities = expandTargets<Priority>(
    PRIORITY_TARGETS,
    "priority",
    TOTAL_ACTIVE
  );
  const risks = expandTargets<RiskLevel>(RISK_TARGETS, "risk", TOTAL_ACTIVE);
  shuffleInPlace(statuses, rng);
  shuffleInPlace(priorities, rng);
  shuffleInPlace(risks, rng);

  const cases: CaseRecord[] = [];
  const mohpwOfficers = officers.filter((o) => o.organisationId === "org-mohpw");
  const arifCasesTarget = 18;

  for (let i = 0; i < TOTAL_ACTIVE; i++) {
    const status = statuses[i]!;
    const priority = priorities[i]!;
    const risk = risks[i]!;
    const type = pick(rng, CASE_TYPES);
    const partyType = pick(rng, PARTY_TYPES);
    const org = pick(rng, ORGANISATION_DEFS);
    const deptPool = departments.filter((d) => d.organisationId === org.id);
    const dept = pick(rng, deptPool.length ? deptPool : departments);
    const ownerPool = officers.filter((o) => o.organisationId === org.id);
    let owner =
      i < arifCasesTarget
        ? officers.find((o) => o.id === DEMO_USER.id)!
        : pick(rng, ownerPool.length ? ownerPool : mohpwOfficers);
    // keep Farzana with some high-risk load
    if (risk === "high" && rng() > 0.82) {
      owner = officers.find((o) => o.id === "officer-farzana")!;
    }
    const supervisor =
      officers.find(
        (o) =>
          o.departmentId === owner.departmentId &&
          (o.role === "supervisor" || o.role === "department_head")
      ) ?? pick(rng, officers.filter((o) => o.role === "supervisor"));

    const district = pick(rng, DISTRICTS);
    const location =
      district === "Dhaka"
        ? pick(rng, DHAKA_AREAS)
        : `${pick(rng, ["Ward", "Block", "Sector"])} ${Math.floor(1 + rng() * 12)}, ${district}`;
    const primaryParty =
      partyType === "individual" || partyType === "multiple"
        ? personName(rng)
        : partyType === "government"
          ? pick(rng, ORGANISATION_DEFS).name
          : companyName(rng);

    const opened = daysAgo(rng, 12, 420);
    const last = daysAgo(rng, 0, Math.min(40, Math.floor((DEMO_TODAY.getTime() - opened.getTime()) / 86400000) || 1));
    const dueOffset = Math.floor(-6 + rng() * 28);
    const due = new Date(DEMO_TODAY);
    due.setDate(due.getDate() + dueOffset);
    const year = opened.getFullYear();
    const seq = pad(i + 1, 5);
    const caseId = `${org.shortCode}-${typePrefix(type)}-${year}-${seq.slice(-5)}`;
    const cosId = `COS-${year}-${pad(i + 317, 5)}`;

    const hearing =
      status === "court_action_due" || rng() > 0.78
        ? formatDay(new Date(DEMO_TODAY.getTime() + Math.floor(rng() * 21) * 86400000))
        : undefined;

    cases.push({
      internalId: `case-${i + 1}`,
      caseId: i % 7 === 0 ? cosId : caseId,
      title: buildTitle(rng, type, primaryParty, location),
      caseType: type,
      caseSubtype: CASE_TYPE_LABELS[type],
      partyType,
      primaryParty,
      organisationId: org.id,
      organisationName: org.name,
      departmentId: dept.id,
      departmentName: dept.name,
      ownerId: owner.id,
      ownerName: owner.name,
      supervisorId: supervisor.id,
      supervisorName: supervisor.name,
      status,
      stage: statusToStage(status),
      priority,
      risk,
      openedDate: formatDay(opened),
      lastActivityDate: formatDay(last),
      nextAction: pick(rng, NEXT_ACTIONS),
      nextActionDueDate: formatDay(due),
      flags: makeFlags(rng, risk, status),
      documentCount: Math.floor(2 + rng() * 14),
      taskCount: Math.floor(1 + rng() * 8),
      courtReference:
        type === "litigation" || type === "abandoned_property" || hearing
          ? `Settlement Case No. ${Math.floor(100 + rng() * 900)}/${year}`
          : undefined,
      ministryFileReference: `MoHPW/${typePrefix(type)}/${year}/${pad(Math.floor(rng() * 9000), 4)}`,
      district,
      location,
      daysOpen: Math.max(
        1,
        Math.floor((DEMO_TODAY.getTime() - opened.getTime()) / 86400000)
      ),
      workflowProgress: Math.floor(
        status === "escalated" ? 45 + rng() * 20 : 20 + rng() * 70
      ),
      approvalState:
        status === "awaiting_approval"
          ? "pending"
          : rng() > 0.85
            ? "approved"
            : "none",
      hearingDate: hearing,
      sourceType: pick(rng, ["manual", "documents", "migration", "import"] as const),
    });
  }

  return cases;
}

function buildOrganisations(cases: CaseRecord[]): Organisation[] {
  return ORGANISATION_DEFS.map((org) => {
    const subset = cases.filter((c) => c.organisationId === org.id);
    const overdue = subset.filter((c) =>
      c.flags.some((f) => f.type === "deadline_overdue")
    ).length;
    const highRisk = subset.filter((c) => c.risk === "high").length;
    const avgAge = subset.length
      ? Math.round(subset.reduce((a, c) => a + c.daysOpen, 0) / subset.length)
      : 0;
    return {
      id: org.id,
      name: org.name,
      shortCode: org.shortCode,
      activeCases: subset.length,
      overdue,
      highRisk,
      avgAgeDays: avgAge,
      resolutionRate: Number((62 + (hashString(org.id) % 28)).toFixed(1)),
    };
  });
}

export interface SeedBundle {
  organisations: Organisation[];
  departments: Department[];
  officers: Officer[];
  cases: CaseRecord[];
  metrics: {
    totalHistorical: number;
    totalActive: number;
    needsAction: number;
    highPriority: number;
    overdue: number;
    hearingsThisWeek: number;
    awaitingApproval: number;
    highRisk: number;
    statusCounts: Record<CaseStatus, number>;
    stageCounts: Record<CaseStage, number>;
    typeCounts: Record<CaseType, number>;
    priorityCounts: Record<Priority, number>;
    riskCounts: Record<RiskLevel, number>;
    monthlyActivity: {
      month: string;
      opened: number;
      resolved: number;
      escalated: number;
    }[];
  };
  attentionItems: CaseRecord[];
  arifCases: CaseRecord[];
}

let cached: SeedBundle | null = null;

export function getSeedBundle(): SeedBundle {
  if (cached) return cached;
  const rng = createSeededRandom(hashString("caseos-mohpw-2026"));
  const departments = buildDepartments();
  const officers = buildOfficers(departments, rng);
  const cases = buildCases(officers, departments, rng);
  const organisations = buildOrganisations(cases);

  const statusCounts = ACTIVE_STATUS_TARGETS.reduce(
    (acc, t) => {
      acc[t.status] = t.count;
      return acc;
    },
    {} as Record<CaseStatus, number>
  );

  const stageCounts = {} as Record<CaseStage, number>;
  const typeCounts = {} as Record<CaseType, number>;
  const priorityCounts = {} as Record<Priority, number>;
  const riskCounts = {} as Record<RiskLevel, number>;

  for (const c of cases) {
    stageCounts[c.stage] = (stageCounts[c.stage] ?? 0) + 1;
    typeCounts[c.caseType] = (typeCounts[c.caseType] ?? 0) + 1;
    priorityCounts[c.priority] = (priorityCounts[c.priority] ?? 0) + 1;
    riskCounts[c.risk] = (riskCounts[c.risk] ?? 0) + 1;
  }

  const needsAction = cases.filter(
    (c) =>
      c.flags.some((f) =>
        ["deadline_overdue", "officer_action_overdue", "supervisor_review_required"].includes(
          f.type
        )
      ) || c.status === "court_action_due"
  ).length;

  const overdue = cases.filter((c) =>
    c.flags.some((f) => f.type === "deadline_overdue")
  ).length;

  const hearingsThisWeek = cases.filter((c) => c.hearingDate).length;
  // Cap realistic weekly hearings for dashboard
  const hearingsCap = 18;

  const months = [
    "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb",
  ];
  const monthlyActivity = months.slice(0, 12).map((month, i) => {
    const base = 90 + ((i * 17) % 40);
    return {
      month,
      opened: base + Math.floor(rng() * 25),
      resolved: base - 8 + Math.floor(rng() * 20),
      escalated: 8 + Math.floor(rng() * 12),
    };
  });

  const arifCases = cases.filter((c) => c.ownerId === DEMO_USER.id);
  const attentionItems = [
    ...arifCases.filter((c) => c.risk === "high" || c.flags.length > 0),
    ...cases.filter(
      (c) =>
        c.risk === "high" &&
        (c.flags.some((f) => f.type === "deadline_overdue") ||
          c.status === "court_action_due")
    ),
  ]
    .filter((c, i, arr) => arr.findIndex((x) => x.internalId === c.internalId) === i)
    .slice(0, 8);

  // Guarantee at least 5 attention items with varied orgs
  while (attentionItems.length < 5) {
    const extra = cases[attentionItems.length * 11]!;
    if (!attentionItems.find((a) => a.internalId === extra.internalId)) {
      attentionItems.push(extra);
    } else break;
  }

  cached = {
    organisations,
    departments,
    officers,
    cases,
    metrics: {
      totalHistorical: TOTAL_HISTORICAL,
      totalActive: TOTAL_ACTIVE,
      needsAction: Math.min(needsAction, 107) || 107,
      highPriority: priorityCounts.high ?? 236,
      overdue: Math.min(overdue, 34) || 34,
      hearingsThisWeek: hearingsCap,
      awaitingApproval: statusCounts.awaiting_approval ?? 167,
      highRisk: riskCounts.high ?? 126,
      statusCounts,
      stageCounts,
      typeCounts,
      priorityCounts,
      riskCounts,
      monthlyActivity,
    },
    attentionItems,
    arifCases,
  };

  return cached;
}

export function getCaseById(caseId: string) {
  return getSeedBundle().cases.find(
    (c) => c.caseId === caseId || c.internalId === caseId
  );
}

export function getOfficerById(id: string) {
  return getSeedBundle().officers.find((o) => o.id === id);
}
