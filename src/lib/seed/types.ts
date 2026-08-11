export type AppRole =
  | "case_officer"
  | "senior_case_officer"
  | "supervisor"
  | "legal_officer"
  | "department_head"
  | "ministry_leadership"
  | "digitisation_officer"
  | "auditor"
  | "court_coordinator"
  | "system_admin"
  | "readonly_reviewer";

export type CaseStatus =
  | "under_review"
  | "assigned"
  | "awaiting_information"
  | "awaiting_approval"
  | "court_action_due"
  | "on_hold"
  | "escalated"
  | "closed";

export type CaseStage =
  | "registered"
  | "initial_review"
  | "assigned"
  | "awaiting_information"
  | "legal_review"
  | "awaiting_approval"
  | "court_action"
  | "resolution"
  | "closed";

export type Priority = "critical" | "high" | "medium" | "low";
export type RiskLevel = "high" | "moderate" | "low";

export type CaseType =
  | "land_dispute"
  | "abandoned_property"
  | "litigation"
  | "procurement_dispute"
  | "contractor_claim"
  | "administrative"
  | "project_dispute"
  | "audit"
  | "disciplinary"
  | "inter_agency";

export type PartyType =
  | "individual"
  | "corporate"
  | "government"
  | "contractor"
  | "developer"
  | "association"
  | "multiple";

export type FlagType =
  | "deadline_approaching"
  | "deadline_overdue"
  | "legal_opinion_missing"
  | "document_missing"
  | "conflicting_information"
  | "officer_action_overdue"
  | "court_hearing_approaching"
  | "no_activity_30"
  | "duplicate_suspected"
  | "related_case"
  | "high_workload_owner"
  | "supervisor_review_required"
  | "external_response_pending"
  | "sensitive_document"
  | "data_quality_issue"
  | "unusual_activity";

export interface Organisation {
  id: string;
  name: string;
  shortCode: string;
  activeCases: number;
  overdue: number;
  highRisk: number;
  avgAgeDays: number;
  resolutionRate: number;
}

export interface Department {
  id: string;
  name: string;
  organisationId: string;
}

export interface Officer {
  id: string;
  name: string;
  designation: string;
  role: AppRole;
  organisationId: string;
  departmentId: string;
  activeCases: number;
  highRiskCases: number;
  overdueTasks: number;
  upcomingHearings: number;
  capacity: "low" | "moderate" | "high";
  avgResponseDays: number;
  email: string;
}

export interface CaseFlag {
  type: FlagType;
  severity: "critical" | "high" | "medium" | "low";
  label: string;
  explanation: string;
}

export interface CaseRecord {
  internalId: string;
  caseId: string;
  title: string;
  caseType: CaseType;
  caseSubtype: string;
  partyType: PartyType;
  primaryParty: string;
  organisationId: string;
  organisationName: string;
  departmentId: string;
  departmentName: string;
  ownerId: string;
  ownerName: string;
  supervisorId: string;
  supervisorName: string;
  status: CaseStatus;
  stage: CaseStage;
  priority: Priority;
  risk: RiskLevel;
  openedDate: string;
  lastActivityDate: string;
  nextAction: string;
  nextActionDueDate: string;
  flags: CaseFlag[];
  documentCount: number;
  taskCount: number;
  courtReference?: string;
  ministryFileReference?: string;
  district: string;
  location: string;
  daysOpen: number;
  workflowProgress: number;
  approvalState: "none" | "pending" | "approved" | "returned";
  hearingDate?: string;
  sourceType: "manual" | "documents" | "migration" | "import";
  isDemoCase?: boolean;
}

export const ROLE_LABELS: Record<AppRole, string> = {
  case_officer: "Case Officer",
  senior_case_officer: "Senior Case Officer",
  supervisor: "Supervisor / Section Head",
  legal_officer: "Legal Officer",
  department_head: "Department Head",
  ministry_leadership: "Ministry Leadership",
  digitisation_officer: "Data Entry / Digitisation Officer",
  auditor: "Auditor / Compliance Officer",
  court_coordinator: "Court / Settlement Coordinator",
  system_admin: "System Administrator",
  readonly_reviewer: "Read-only Reviewer",
};

export const CASE_TYPE_LABELS: Record<CaseType, string> = {
  land_dispute: "Land Dispute",
  abandoned_property: "Abandoned Property",
  litigation: "Litigation",
  procurement_dispute: "Procurement Dispute",
  contractor_claim: "Contractor Claim",
  administrative: "Administrative",
  project_dispute: "Project Dispute",
  audit: "Audit",
  disciplinary: "Disciplinary",
  inter_agency: "Inter-agency",
};

export const PARTY_TYPE_LABELS: Record<PartyType, string> = {
  individual: "Individual",
  corporate: "Corporate Entity",
  government: "Government Organisation",
  contractor: "Contractor",
  developer: "Developer",
  association: "Association",
  multiple: "Multiple Parties",
};

export const STATUS_LABELS: Record<CaseStatus, string> = {
  under_review: "Under Review",
  assigned: "Assigned",
  awaiting_information: "Awaiting Information",
  awaiting_approval: "Awaiting Approval",
  court_action_due: "Court Action Due",
  on_hold: "On Hold",
  escalated: "Escalated",
  closed: "Closed",
};

export const STAGE_LABELS: Record<CaseStage, string> = {
  registered: "Registered",
  initial_review: "Initial Review",
  assigned: "Assigned",
  awaiting_information: "Awaiting Information",
  legal_review: "Legal Review",
  awaiting_approval: "Awaiting Approval",
  court_action: "Court Action",
  resolution: "Resolution",
  closed: "Closed",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const RISK_LABELS: Record<RiskLevel, string> = {
  high: "High Risk",
  moderate: "Moderate Risk",
  low: "Low Risk",
};

export const FLAG_LABELS: Record<FlagType, string> = {
  deadline_approaching: "Deadline Approaching",
  deadline_overdue: "Deadline Overdue",
  legal_opinion_missing: "Legal Opinion Missing",
  document_missing: "Document Missing",
  conflicting_information: "Conflicting Information",
  officer_action_overdue: "Officer Action Overdue",
  court_hearing_approaching: "Court Hearing Approaching",
  no_activity_30: "No Activity 30+ Days",
  duplicate_suspected: "Duplicate Case Suspected",
  related_case: "Related Case Identified",
  high_workload_owner: "High Workload Owner",
  supervisor_review_required: "Supervisor Review Required",
  external_response_pending: "External Response Pending",
  sensitive_document: "Sensitive Document",
  data_quality_issue: "Data Quality Issue",
  unusual_activity: "Unusual Activity",
};

export const ORGANISATION_DEFS = [
  { id: "org-mohpw", name: "Ministry of Housing and Public Works", shortCode: "MHPW" },
  { id: "org-pwd", name: "Public Works Department", shortCode: "PWD" },
  { id: "org-udd", name: "Urban Development Directorate", shortCode: "UDD" },
  { id: "org-hbri", name: "Housing and Building Research Institute", shortCode: "HBRI" },
  { id: "org-doa", name: "Department of Architecture", shortCode: "DoA" },
  { id: "org-dia", name: "Directorate of Internal Audit", shortCode: "DIA" },
  { id: "org-dga", name: "Directorate of Government Accommodation", shortCode: "DGA" },
  { id: "org-nha", name: "National Housing Authority", shortCode: "NHA" },
  { id: "org-rajuk", name: "Rajdhani Unnayan Kartripakkha", shortCode: "RAJUK" },
  { id: "org-kda", name: "Khulna Development Authority", shortCode: "KDA" },
  { id: "org-rda", name: "Rajshahi Development Authority", shortCode: "RDA" },
  { id: "org-coxda", name: "Cox's Bazar Development Authority", shortCode: "CoxDA" },
  { id: "org-cda", name: "Chattogram Development Authority", shortCode: "CDA" },
  { id: "org-gda", name: "Gazipur Development Authority", shortCode: "GDA" },
  { id: "org-court1", name: "1st Court of Settlement", shortCode: "COS1" },
  { id: "org-court2", name: "2nd Court of Settlement", shortCode: "COS2" },
] as const;

export const DEPARTMENT_NAMES = [
  "Land Administration",
  "Legal Affairs",
  "Procurement",
  "Estate Management",
  "Projects",
  "Audit",
  "Administration",
  "Settlement Matters",
  "Contracts",
  "Planning",
  "Housing",
  "Field Operations",
] as const;

export const FIRST_NAMES = [
  "Arif", "Farzana", "Nasrin", "Karim", "Rafi", "Sadia", "Imran", "Tahmina",
  "Hasan", "Nusrat", "Rakib", "Mehnaz", "Sabbir", "Lamia", "Tanvir", "Sumaiya",
  "Jahid", "Ruma", "Ashik", "Faria", "Shafiq", "Anika", "Mahbub", "Orpa",
  "Nayeem", "Shirin", "Adnan", "Maliha", "Yousuf", "Rifat", "Sajid", "Nabila",
] as const;

export const LAST_NAMES = [
  "Rahman", "Islam", "Ahmed", "Hossain", "Khan", "Akter", "Chowdhury", "Hasan",
  "Karim", "Sultana", "Uddin", "Begum", "Mahmud", "Alam", "Siddique", "Parvin",
] as const;

export const DISTRICTS = [
  "Dhaka", "Chattogram", "Khulna", "Rajshahi", "Gazipur", "Narayanganj",
  "Sylhet", "Barishal", "Rangpur", "Mymensingh", "Cox's Bazar", "Cumilla",
] as const;

export const DHAKA_AREAS = [
  "Mirpur Housing Estate", "Mohakhali DOHS", "Gulshan", "Banani", "Dhanmondi",
  "Uttara Sector 7", "Tejgaon Industrial Area", "Motijheel", "Wari", "Bashundhara",
  "Farmgate", "Lalmatia", "Kalabagan", "Paltan", "Rampura",
] as const;

export const DEMO_USER = {
  id: "officer-arif",
  name: "Md. Arif Rahman",
  firstName: "Arif",
  email: "arif.rahman@mohpw.gov.bd",
  designation: "Senior Case Officer",
  role: "senior_case_officer" as AppRole,
  organisationId: "org-mohpw",
  organisationName: "Ministry of Housing and Public Works",
  departmentId: "dept-mohpw-land",
  departmentName: "Land / Abandoned Property",
  phone: "+880 1711-482019",
};

export const ACTIVE_STATUS_TARGETS: { status: CaseStatus; count: number }[] = [
  { status: "under_review", count: 394 },
  { status: "assigned", count: 286 },
  { status: "awaiting_information", count: 221 },
  { status: "awaiting_approval", count: 167 },
  { status: "court_action_due", count: 96 },
  { status: "on_hold", count: 72 },
  { status: "escalated", count: 48 },
];

export const PRIORITY_TARGETS: { priority: Priority; count: number }[] = [
  { priority: "critical", count: 54 },
  { priority: "high", count: 236 },
  { priority: "medium", count: 694 },
  { priority: "low", count: 300 },
];

export const RISK_TARGETS: { risk: RiskLevel; count: number }[] = [
  { risk: "high", count: 126 },
  { risk: "moderate", count: 418 },
  { risk: "low", count: 740 },
];

export const TOTAL_HISTORICAL = 15000;
export const TOTAL_ACTIVE = 1284;
