"use client";

/**
 * Compatibility shim — preserved components still import useDemoStore.
 * Maps onto the expanded useAppStore and supports Zustand-style selectors.
 */
import {
  useAppStore,
  DEMO_CASE_HREF,
  type ReviewEdits,
  type ToastMessage,
} from "./app-store";
import type { DemoStage } from "./demo-data";
import type { AppRole } from "./seed/types";

type LegacyRole =
  | "case_officer"
  | "supervisor"
  | "department_head"
  | "ministry_leadership";

function toAppRole(role: LegacyRole | AppRole): AppRole {
  if (role === "case_officer") return "senior_case_officer";
  return role as AppRole;
}

function toLegacyRole(role: AppRole): LegacyRole {
  if (role === "senior_case_officer" || role === "case_officer")
    return "case_officer";
  if (role === "supervisor" || role === "legal_officer") return "supervisor";
  if (role === "department_head") return "department_head";
  if (role === "ministry_leadership" || role === "system_admin")
    return "ministry_leadership";
  return "case_officer";
}

export type { ReviewEdits, ToastMessage };

function buildLegacyApi() {
  const s = useAppStore.getState();
  return {
    hydrated: s.hydrated,
    role: toLegacyRole(s.currentRole) as LegacyRole,
    workspaceReady: s.onboardingCompleted,
    stage: s.stage,
    uploadedDocIds: s.uploadedDocIds,
    caseCreated: s.demoCaseCreated,
    caseStatus: s.demoCaseStatus,
    ownerId: s.ownerId,
    ownerName: s.ownerName,
    reviewEdits: s.reviewEdits,
    activity: s.activity,
    nextAction: s.nextAction,
    responseSubmitted: s.responseSubmitted,
    supervisorApproved: s.supervisorApproved,
    insightVisible: s.insightVisible,
    toast: s.toast,
    sourceDrawerDocId: s.sourceDrawerDocId,
    assignmentOpen: s.assignmentOpen,
    demoMenuOpen: s.demoMenuOpen,

    setHydrated: s.setHydrated,
    selectRole: (role: LegacyRole) => s.setCurrentRole(toAppRole(role)),
    setWorkspaceReady: (v: boolean) => {
      if (v) s.completeOnboarding();
    },
    setStage: (stage: DemoStage) => s.setStage(stage),
    addUploadedDoc: s.addUploadedDoc,
    removeUploadedDoc: s.removeUploadedDoc,
    seedDocuments: s.seedDocuments,
    setReviewEdits: s.setReviewEdits,
    createCase: s.createDemoCase,
    assignOwner: s.assignOwner,
    submitResponse: s.submitResponse,
    approveAsSupervisor: s.approveAsSupervisor,
    returnForRevision: s.returnForRevision,
    setInsightVisible: s.setInsightVisible,
    showToast: s.showToast,
    clearToast: s.clearToast,
    openSourceDrawer: s.openSourceDrawer,
    setAssignmentOpen: s.setAssignmentOpen,
    setDemoMenuOpen: s.setDemoMenuOpen,
    resetDemo: s.resetDemo,
    seedFullDemo: () => {
      s.seedDefaultState();
      s.seedDocuments([
        "doc-01",
        "doc-02",
        "doc-03",
        "doc-04",
        "doc-05",
        "doc-06",
      ]);
      s.createDemoCase();
      s.assignOwner("officer-arif");
    },
  };
}

type LegacyApi = ReturnType<typeof buildLegacyApi>;

export function useDemoStore(): LegacyApi;
export function useDemoStore<T>(selector: (state: LegacyApi) => T): T;
export function useDemoStore<T>(selector?: (state: LegacyApi) => T): T | LegacyApi {
  // Subscribe to full app store so selector re-runs on relevant changes
  useAppStore((s) => s);
  const api = buildLegacyApi();
  return selector ? selector(api) : api;
}

export function getCaseHref() {
  return DEMO_CASE_HREF;
}
