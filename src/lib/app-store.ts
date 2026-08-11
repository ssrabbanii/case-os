"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CANONICAL_CASE,
  OFFICERS as DEMO_OFFICERS,
  type ActivityEvent,
  type DemoStage,
} from "./demo-data";
import { DEMO_USER, type AppRole, type CaseRecord } from "./seed/types";
import { getSeedBundle } from "./seed/generator";
import type { Locale } from "./i18n/dictionaries";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "success" | "info" | "warning";
}

export interface ReviewEdits {
  caseCategory: string;
  discrepancyNote: string;
  department: string;
}

export interface OnboardingState {
  step: number;
  role: AppRole | null;
  organisationId: string | null;
  department: string | null;
  caseAreas: string[];
  responsibilities: string[];
  visibility: string | null;
  notifications: string[];
  dashboardPriorities: string[];
  language: "bn" | "en" | "both" | null;
}

export interface NotificationItem {
  id: string;
  category:
    | "action"
    | "deadline"
    | "assignment"
    | "approval"
    | "update"
    | "ai"
    | "system";
  title: string;
  body: string;
  time: string;
  read: boolean;
  href?: string;
}

export interface SavedView {
  id: string;
  name: string;
  filters: Record<string, string>;
}

interface AppState {
  hydrated: boolean;
  // Auth
  isAuthenticated: boolean;
  onboardingCompleted: boolean;
  currentUserName: string;
  currentUserEmail: string;
  currentRole: AppRole;
  locale: Locale;
  // Onboarding draft
  onboarding: OnboardingState;
  // Demo case pipeline (preserved)
  stage: DemoStage;
  uploadedDocIds: string[];
  demoCaseCreated: boolean;
  demoCaseStatus:
    | "draft"
    | "under_review"
    | "awaiting_approval"
    | "approved"
    | "closed";
  ownerId: string | null;
  ownerName: string | null;
  reviewEdits: ReviewEdits;
  activity: ActivityEvent[];
  nextAction:
    | "assign_owner"
    | "prepare_court_response"
    | "awaiting_supervisor"
    | "approved"
    | "none";
  responseSubmitted: boolean;
  supervisorApproved: boolean;
  insightVisible: boolean;
  // Portfolio impact
  portfolioDelta: {
    activeCases: number;
    highRisk: number;
    needsAction: number;
    arifCases: number;
  };
  // UI chrome
  toast: ToastMessage | null;
  sourceDrawerDocId: string | null;
  pdfPreview: { path: string; title: string; filename?: string } | null;
  assignmentOpen: boolean;
  demoMenuOpen: boolean;
  notifications: NotificationItem[];
  savedViews: SavedView[];
  sidebarCollapsed: boolean;
  // New case modal
  newCaseModalOpen: boolean;

  setHydrated: (v: boolean) => void;
  login: (email?: string) => void;
  logout: () => void;
  completeOnboarding: () => void;
  setOnboarding: (patch: Partial<OnboardingState>) => void;
  setCurrentRole: (role: AppRole) => void;
  setLocale: (locale: Locale) => void;
  setStage: (stage: DemoStage) => void;
  addUploadedDoc: (id: string) => void;
  removeUploadedDoc: (id: string) => void;
  seedDocuments: (ids: string[]) => void;
  setReviewEdits: (edits: Partial<ReviewEdits>) => void;
  createDemoCase: () => void;
  assignOwner: (officerId: string) => void;
  submitResponse: () => void;
  requestApproval: () => void;
  approveAsSupervisor: () => void;
  returnForRevision: () => void;
  setInsightVisible: (v: boolean) => void;
  showToast: (toast: Omit<ToastMessage, "id">) => void;
  clearToast: () => void;
  openSourceDrawer: (docId: string | null) => void;
  openPdfPreview: (doc: { path: string; title: string; filename?: string }) => void;
  closePdfPreview: () => void;
  setAssignmentOpen: (v: boolean) => void;
  setDemoMenuOpen: (v: boolean) => void;
  setNewCaseModalOpen: (v: boolean) => void;
  setSidebarCollapsed: (v: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addSavedView: (view: SavedView) => void;
  resetDemo: () => void;
  resetNewCaseFlow: () => void;
  seedDefaultState: () => void;
}

const initialReviewEdits: ReviewEdits = {
  caseCategory: CANONICAL_CASE.caseType,
  discrepancyNote: "Needs review",
  department: "Land Administration / Legal",
};

const defaultOnboarding: OnboardingState = {
  step: 1,
  role: "senior_case_officer",
  organisationId: DEMO_USER.organisationId,
  department: DEMO_USER.departmentName,
  caseAreas: ["Land disputes", "Abandoned property", "Court cases"],
  responsibilities: ["Manage cases", "Review cases", "Prepare reports"],
  visibility: "My cases",
  notifications: ["Hearings", "Deadlines", "Overdue actions", "Assignments", "AI risk alerts"],
  dashboardPriorities: [
    "Upcoming deadlines",
    "Cases requiring action",
    "High-risk cases",
    "Approvals",
  ],
  language: "en",
};

function nowLabel() {
  return new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const defaultNotifications: NotificationItem[] = [
  {
    id: "n1",
    category: "deadline",
    title: "Legal opinion overdue",
    body: "MHPW-LND-2026-00412 requires legal opinion follow-up.",
    time: "12 min ago",
    read: false,
    href: "/app/caseq?view=overdue",
  },
  {
    id: "n2",
    category: "assignment",
    title: "New case assigned to you",
    body: "COS-2026-00182 was assigned for land dispute review.",
    time: "1 hour ago",
    read: false,
    href: "/app/caseq?view=my",
  },
  {
    id: "n3",
    category: "approval",
    title: "Supervisor approval requested",
    body: "PWD-CON-2026-00821 is waiting for section head review.",
    time: "2 hours ago",
    read: false,
    href: "/app/caseq?view=approvals",
  },
  {
    id: "n4",
    category: "ai",
    title: "Related case detected",
    body: "CaseOS linked a Mirpur abandoned property record to an open matter.",
    time: "Yesterday",
    read: true,
    href: "/app/intelligence",
  },
  {
    id: "n5",
    category: "action",
    title: "Written statement due in 3 days",
    body: "Prepare court response for upcoming settlement hearing.",
    time: "Yesterday",
    read: true,
  },
];

const initialState = {
  hydrated: false,
  isAuthenticated: false,
  onboardingCompleted: false,
  currentUserName: DEMO_USER.name,
  currentUserEmail: DEMO_USER.email,
  currentRole: DEMO_USER.role as AppRole,
  locale: "en" as Locale,
  onboarding: { ...defaultOnboarding },
  stage: "welcome" as DemoStage,
  uploadedDocIds: [] as string[],
  demoCaseCreated: false,
  demoCaseStatus: "draft" as AppState["demoCaseStatus"],
  ownerId: null as string | null,
  ownerName: null as string | null,
  reviewEdits: { ...initialReviewEdits },
  activity: [] as ActivityEvent[],
  nextAction: "none" as AppState["nextAction"],
  responseSubmitted: false,
  supervisorApproved: false,
  insightVisible: false,
  portfolioDelta: {
    activeCases: 0,
    highRisk: 0,
    needsAction: 0,
    arifCases: 0,
  },
  toast: null as ToastMessage | null,
  sourceDrawerDocId: null as string | null,
  pdfPreview: null as AppState["pdfPreview"],
  assignmentOpen: false,
  demoMenuOpen: false,
  notifications: defaultNotifications,
  savedViews: [
    { id: "all", name: "All Cases", filters: {} },
    { id: "my", name: "My Cases", filters: { owner: DEMO_USER.id } },
    { id: "action", name: "Needs Action", filters: { needsAction: "1" } },
    { id: "highrisk", name: "High Risk", filters: { risk: "high" } },
    { id: "overdue", name: "Overdue", filters: { flag: "deadline_overdue" } },
    { id: "court", name: "Court This Week", filters: { courtWeek: "1" } },
    { id: "approvals", name: "Awaiting Approval", filters: { status: "awaiting_approval" } },
    { id: "unassigned", name: "Unassigned", filters: { unassigned: "1" } },
  ] as SavedView[],
  sidebarCollapsed: false,
  newCaseModalOpen: false,
};

export const DEMO_CASE_ID = "COS-2026-00317";
export const DEMO_CASE_HREF = `/app/cases/${DEMO_CASE_ID}`;

export function buildDemoCaseRecord(state: {
  ownerId: string | null;
  ownerName: string | null;
  demoCaseStatus: AppState["demoCaseStatus"];
}): CaseRecord {
  return {
    internalId: "demo-case-317",
    caseId: DEMO_CASE_ID,
    title: CANONICAL_CASE.title,
    caseType: "abandoned_property",
    caseSubtype: "Abandoned Property / Land Dispute",
    partyType: "corporate",
    primaryParty: CANONICAL_CASE.applicant,
    organisationId: DEMO_USER.organisationId,
    organisationName: DEMO_USER.organisationName,
    departmentId: DEMO_USER.departmentId,
    departmentName: DEMO_USER.departmentName,
    ownerId: state.ownerId ?? "",
    ownerName: state.ownerName ?? "Unassigned",
    supervisorId: "officer-1",
    supervisorName: "Nasrin Akter",
    status:
      state.demoCaseStatus === "awaiting_approval"
        ? "awaiting_approval"
        : state.demoCaseStatus === "approved"
          ? "assigned"
          : "under_review",
    stage: "legal_review",
    priority: "high",
    risk: "high",
    openedDate: "11 Aug 2026",
    lastActivityDate: "11 Aug 2026",
    nextAction:
      state.demoCaseStatus === "awaiting_approval"
        ? "Supervisor approval"
        : state.demoCaseStatus === "approved"
          ? "Prepare for hearing"
          : state.ownerId
            ? "Prepare court response"
            : "Assign case owner",
    nextActionDueDate: CANONICAL_CASE.writtenStatementDue,
    flags: [
      {
        type: "deadline_overdue",
        severity: "critical",
        label: "Legal Opinion Overdue",
        explanation: "Internal legal opinion was due on 8 August 2026.",
      },
      {
        type: "court_hearing_approaching",
        severity: "high",
        label: "Court Deadline Approaching",
        explanation: "Written statement due 14 August 2026; hearing 18 August 2026.",
      },
      {
        type: "conflicting_information",
        severity: "high",
        label: "Land Measurement Conflict",
        explanation: "Claimed 10.00 katha vs official/inspection 9.85 katha.",
      },
    ],
    documentCount: 6,
    taskCount: 7,
    courtReference: "Settlement Case No. 317/2026",
    ministryFileReference: CANONICAL_CASE.ministryFile,
    district: "Dhaka",
    location: CANONICAL_CASE.property,
    daysOpen: 1,
    workflowProgress: 55,
    approvalState:
      state.demoCaseStatus === "awaiting_approval"
        ? "pending"
        : state.demoCaseStatus === "approved"
          ? "approved"
          : "none",
    hearingDate: "18 Aug 2026",
    sourceType: "documents",
    isDemoCase: true,
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setHydrated: (v) => set({ hydrated: v }),

      login: (email) =>
        set({
          isAuthenticated: true,
          currentUserEmail: email || DEMO_USER.email,
          currentUserName: DEMO_USER.name,
          currentRole: get().onboarding.role || DEMO_USER.role,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
        }),

      completeOnboarding: () =>
        set((s) => ({
          onboardingCompleted: true,
          currentRole: s.onboarding.role || DEMO_USER.role,
          isAuthenticated: true,
          locale:
            s.onboarding.language === "bn"
              ? ("bn" as const)
              : s.onboarding.language === "en"
                ? ("en" as const)
                : s.locale,
        })),

      setOnboarding: (patch) =>
        set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),

      setCurrentRole: (role) => {
        const labels: Record<string, string> = {
          case_officer: "Case Officer",
          senior_case_officer: "Senior Case Officer",
          supervisor: "Supervisor",
          legal_officer: "Legal Officer",
          department_head: "Department Head",
          ministry_leadership: "Ministry Leadership",
          system_admin: "System Administrator",
          digitisation_officer: "Digitisation Officer",
          auditor: "Auditor",
          court_coordinator: "Court Coordinator",
          readonly_reviewer: "Read-only Reviewer",
        };
        set({
          currentRole: role,
          toast: {
            id: `toast-role-${Date.now()}`,
            title: "Role switched",
            description: `Dashboard and permissions now reflect ${labels[role] || role}.`,
            tone: "info",
          },
        });
      },

      setLocale: (locale) =>
        set({
          locale,
          toast: {
            id: `toast-lang-${Date.now()}`,
            title: locale === "bn" ? "ভাষা পরিবর্তিত হয়েছে" : "Language switched",
            description:
              locale === "bn"
                ? "ইন্টারফেস এখন বাংলায়।"
                : "Interface is now in English.",
            tone: "info",
          },
        }),

      setStage: (stage) => set({ stage }),

      addUploadedDoc: (id) =>
        set((s) =>
          s.uploadedDocIds.includes(id)
            ? s
            : { uploadedDocIds: [...s.uploadedDocIds, id] }
        ),

      removeUploadedDoc: (id) =>
        set((s) => ({
          uploadedDocIds: s.uploadedDocIds.filter((d) => d !== id),
        })),

      seedDocuments: (ids) => set({ uploadedDocIds: ids, stage: "upload" }),

      setReviewEdits: (edits) =>
        set((s) => ({ reviewEdits: { ...s.reviewEdits, ...edits } })),

      createDemoCase: () =>
        set({
          demoCaseCreated: true,
          demoCaseStatus: "under_review",
          stage: "case_created",
          nextAction: "assign_owner",
          insightVisible: false,
          portfolioDelta: {
            activeCases: 1,
            highRisk: 1,
            needsAction: 1,
            arifCases: 0,
          },
          activity: [
            {
              id: "act-create",
              timestamp: nowLabel(),
              title: "Case created",
              description: `${CANONICAL_CASE.title} created from six uploaded documents.`,
              actor: "CaseOS",
            },
            {
              id: "act-upload",
              timestamp: nowLabel(),
              title: "Documents uploaded",
              description: "Six case documents processed and linked.",
              actor: DEMO_USER.name,
            },
            {
              id: "act-review",
              timestamp: nowLabel(),
              title: "Extraction review completed",
              description: "Key fields confirmed before case creation.",
              actor: DEMO_USER.name,
            },
          ],
          notifications: [
            {
              id: `n-demo-${Date.now()}`,
              category: "update",
              title: "New case entered CaseOS",
              body: `${DEMO_CASE_ID} is now part of the active Ministry portfolio.`,
              time: "Just now",
              read: false,
              href: DEMO_CASE_HREF,
            },
            ...get().notifications,
          ],
          toast: {
            id: `toast-${Date.now()}`,
            title: "Case created",
            description: "Active cases updated: 1,284 → 1,285",
            tone: "success",
          },
        }),

      assignOwner: (officerId) => {
        const officer =
          DEMO_OFFICERS.find((o) => o.id === officerId) ||
          getSeedBundle().officers.find((o) => o.id === officerId);
        if (!officer) return;
        const isArif = officer.id === DEMO_USER.id || officer.name.includes("Arif");
        set((s) => ({
          ownerId: officer.id,
          ownerName: officer.name,
          stage: "assigned",
          nextAction: "prepare_court_response",
          portfolioDelta: {
            ...s.portfolioDelta,
            arifCases: isArif ? 1 : s.portfolioDelta.arifCases,
          },
          activity: [
            {
              id: `act-assign-${Date.now()}`,
              timestamp: nowLabel(),
              title: "Case owner assigned",
              description: `${officer.name} assigned as case owner.`,
              actor: DEMO_USER.name,
            },
            ...s.activity,
          ],
          toast: {
            id: `toast-${Date.now()}`,
            title: "Owner assigned",
            description: isArif
              ? "Arif Rahman cases updated: 18 → 19"
              : `${officer.name} is now responsible.`,
            tone: "success",
          },
          assignmentOpen: false,
        }));
      },

      submitResponse: () =>
        set((s) => ({
          responseSubmitted: true,
          demoCaseStatus: "awaiting_approval",
          stage: "task_submitted",
          nextAction: "awaiting_supervisor",
          activity: [
            {
              id: `act-response-${Date.now()}`,
              timestamp: nowLabel(),
              title: "Court response submitted",
              description: "Legal response package added. Supervisor approval requested.",
              actor: s.ownerName ?? DEMO_USER.name,
            },
            ...s.activity,
          ],
          notifications: [
            {
              id: `n-appr-${Date.now()}`,
              category: "approval",
              title: "Supervisor approval requested",
              body: `${DEMO_CASE_ID} awaits supervisory review.`,
              time: "Just now",
              read: false,
              href: DEMO_CASE_HREF,
            },
            ...s.notifications,
          ],
          toast: {
            id: `toast-${Date.now()}`,
            title: "Next step updated",
            description: "Supervisor approval required.",
            tone: "info",
          },
        })),

      requestApproval: () => get().submitResponse(),

      approveAsSupervisor: () =>
        set((s) => ({
          supervisorApproved: true,
          demoCaseStatus: "approved",
          stage: "supervisor_approved",
          nextAction: "approved",
          activity: [
            {
              id: `act-approve-${Date.now()}`,
              timestamp: nowLabel(),
              title: "Supervisor approved",
              description:
                "Court response approved. Case cleared for hearing preparation.",
              actor: "Supervisor",
            },
            ...s.activity,
          ],
          toast: {
            id: `toast-${Date.now()}`,
            title: "Approved",
            description: "The response has been approved.",
            tone: "success",
          },
        })),

      returnForRevision: () =>
        set((s) => ({
          responseSubmitted: false,
          demoCaseStatus: "under_review",
          stage: "assigned",
          nextAction: "prepare_court_response",
          activity: [
            {
              id: `act-return-${Date.now()}`,
              timestamp: nowLabel(),
              title: "Returned for revision",
              description: "Supervisor requested revisions before approval.",
              actor: "Supervisor",
            },
            ...s.activity,
          ],
          toast: {
            id: `toast-${Date.now()}`,
            title: "Returned for revision",
            description: "Case officer notified to update the response.",
            tone: "warning",
          },
        })),

      setInsightVisible: (v) => set({ insightVisible: v }),
      showToast: (toast) =>
        set({ toast: { ...toast, id: `toast-${Date.now()}` } }),
      clearToast: () => set({ toast: null }),
      openSourceDrawer: (docId) => set({ sourceDrawerDocId: docId }),
      openPdfPreview: (doc) => set({ pdfPreview: doc }),
      closePdfPreview: () => set({ pdfPreview: null }),
      setAssignmentOpen: (v) => set({ assignmentOpen: v }),
      setDemoMenuOpen: (v) => set({ demoMenuOpen: v }),
      setNewCaseModalOpen: (v) => set({ newCaseModalOpen: v }),
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      markAllNotificationsRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),
      addSavedView: (view) =>
        set((s) => ({ savedViews: [...s.savedViews, view] })),

      resetDemo: () =>
        set({
          ...initialState,
          hydrated: true,
          reviewEdits: { ...initialReviewEdits },
          onboarding: { ...defaultOnboarding },
          notifications: defaultNotifications,
        }),

      resetNewCaseFlow: () =>
        set({
          stage: "welcome",
          uploadedDocIds: [],
          demoCaseCreated: false,
          demoCaseStatus: "draft",
          ownerId: null,
          ownerName: null,
          reviewEdits: { ...initialReviewEdits },
          activity: [],
          nextAction: "none",
          responseSubmitted: false,
          supervisorApproved: false,
          insightVisible: false,
          portfolioDelta: {
            activeCases: 0,
            highRisk: 0,
            needsAction: 0,
            arifCases: 0,
          },
        }),

      seedDefaultState: () =>
        set({
          hydrated: true,
          isAuthenticated: true,
          onboardingCompleted: true,
          currentRole: "senior_case_officer",
          currentUserName: DEMO_USER.name,
          currentUserEmail: DEMO_USER.email,
        }),
    }),
    {
      name: "caseos-app-state-v2",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        onboardingCompleted: state.onboardingCompleted,
        currentUserName: state.currentUserName,
        currentUserEmail: state.currentUserEmail,
        currentRole: state.currentRole,
        locale: state.locale,
        onboarding: state.onboarding,
        stage: state.stage,
        uploadedDocIds: state.uploadedDocIds,
        demoCaseCreated: state.demoCaseCreated,
        demoCaseStatus: state.demoCaseStatus,
        ownerId: state.ownerId,
        ownerName: state.ownerName,
        reviewEdits: state.reviewEdits,
        activity: state.activity,
        nextAction: state.nextAction,
        responseSubmitted: state.responseSubmitted,
        supervisorApproved: state.supervisorApproved,
        portfolioDelta: state.portfolioDelta,
        notifications: state.notifications,
        savedViews: state.savedViews,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);

/** Live portfolio metrics including demo case delta */
export function usePortfolioMetrics() {
  const delta = useAppStore((s) => s.portfolioDelta);
  const seed = getSeedBundle().metrics;
  return {
    activeCases: seed.totalActive + delta.activeCases,
    highRisk: seed.highRisk + delta.highRisk,
    needsAction: seed.needsAction + delta.needsAction,
    highPriority: seed.highPriority,
    overdue: seed.overdue,
    hearingsThisWeek: seed.hearingsThisWeek,
    awaitingApproval: seed.awaitingApproval,
    arifCases: 18 + delta.arifCases,
    totalHistorical: seed.totalHistorical,
  };
}

export function useAllCases(): CaseRecord[] {
  const demoCaseCreated = useAppStore((s) => s.demoCaseCreated);
  const ownerId = useAppStore((s) => s.ownerId);
  const ownerName = useAppStore((s) => s.ownerName);
  const demoCaseStatus = useAppStore((s) => s.demoCaseStatus);
  const seedCases = getSeedBundle().cases;
  if (!demoCaseCreated) return seedCases;
  return [
    buildDemoCaseRecord({ ownerId, ownerName, demoCaseStatus }),
    ...seedCases,
  ];
}
