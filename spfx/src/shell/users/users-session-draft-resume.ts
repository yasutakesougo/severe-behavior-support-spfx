/**
 * FIELD-STAFF-MULTI-USER-UX-POLISH-1 Unit 6 — per-user session-local ProcedureRecord draft resume.
 * Does not persist, mutate 未記録, change 5-state semantics, or enable LIVE WRITE.
 */

import { createEmptyProcedureRecordDraft } from "../procedure/procedure-record-draft";
import type {
  ProcedureBindingContext,
  ProcedureRecordDraft,
  ProcedureRecordFormSaveSnapshot,
} from "../procedure/procedure-types";
import type { ShellSaveState } from "../ux/save-state";

export type UsersSessionDraftByUserId = Readonly<Record<string, ProcedureRecordFormSaveSnapshot>>;

export const USERS_SESSION_DRAFT_RESUME_EMPTY: UsersSessionDraftByUserId = {};

export function procedureBindingContextsMatch(
  left: ProcedureBindingContext,
  right: ProcedureBindingContext,
): boolean {
  return (
    left.organizationId === right.organizationId &&
    left.siteId === right.siteId &&
    left.userId === right.userId &&
    left.planId === right.planId &&
    left.planVersion === right.planVersion &&
    left.procedureId === right.procedureId &&
    left.procedureVersion === right.procedureVersion &&
    (left.occurrenceId ?? "") === (right.occurrenceId ?? "")
  );
}

/**
 * Display-site gate for session draft remember/resume.
 * Concrete site must match; unselected refuses restore (fail-closed).
 * Omit displaySiteId to skip this gate.
 */
export function draftContextMatchesDisplaySite(
  context: ProcedureBindingContext,
  displaySiteId: string | undefined,
): boolean {
  if (displaySiteId === undefined) {
    return true;
  }
  if (displaySiteId === "unselected") {
    return false;
  }
  return context.siteId === displaySiteId;
}

export function isResumeWorthyDraft(draft: ProcedureRecordDraft): boolean {
  const empty = createEmptyProcedureRecordDraft();
  return (
    draft.result !== undefined ||
    draft.note.trim().length > 0 ||
    draft.performedAtLocal !== empty.performedAtLocal
  );
}

export function isResumeWorthySnapshot(snapshot: ProcedureRecordFormSaveSnapshot): boolean {
  if (snapshot.saveState !== "unsaved") {
    return true;
  }
  return isResumeWorthyDraft(snapshot.draft);
}

export function rememberUserSessionDraft(
  prev: UsersSessionDraftByUserId,
  userId: string | undefined,
  snapshot: ProcedureRecordFormSaveSnapshot,
  displaySiteId?: string,
): UsersSessionDraftByUserId {
  if (!userId) {
    return prev;
  }
  if (snapshot.context.userId !== userId) {
    return prev;
  }
  if (!draftContextMatchesDisplaySite(snapshot.context, displaySiteId)) {
    return prev;
  }
  const existing = prev[userId];
  if (existing && !procedureBindingContextsMatch(existing.context, snapshot.context)) {
    return prev;
  }
  if (!isResumeWorthySnapshot(snapshot)) {
    if (existing === undefined) {
      return prev;
    }
    const next = { ...prev };
    delete next[userId];
    return next;
  }
  if (
    existing &&
    existing.saveState === snapshot.saveState &&
    existing.draft.result === snapshot.draft.result &&
    existing.draft.performedAtLocal === snapshot.draft.performedAtLocal &&
    existing.draft.note === snapshot.draft.note &&
    procedureBindingContextsMatch(existing.context, snapshot.context)
  ) {
    return prev;
  }
  return { ...prev, [userId]: snapshot };
}

export function forgetUserSessionDraft(
  prev: UsersSessionDraftByUserId,
  userId: string | undefined,
): UsersSessionDraftByUserId {
  if (!userId || prev[userId] === undefined) {
    return prev;
  }
  const next = { ...prev };
  delete next[userId];
  return next;
}

export function discardAllUserSessionDrafts(): UsersSessionDraftByUserId {
  return USERS_SESSION_DRAFT_RESUME_EMPTY;
}

export function snapshotForUser(
  byUserId: UsersSessionDraftByUserId,
  userId: string | undefined,
): ProcedureRecordFormSaveSnapshot | undefined {
  if (!userId) {
    return undefined;
  }
  return byUserId[userId];
}

export type ProcedureRecordResume = Readonly<{
  resumed: boolean;
  draft: ProcedureRecordDraft;
  saveState: ShellSaveState;
}>;

export function resolveProcedureRecordResume(input: {
  authorized: boolean;
  snapshot: ProcedureRecordFormSaveSnapshot | undefined;
  currentContext: ProcedureBindingContext;
  /** Active display-only site selection; refuses restore when mismatched. */
  displaySiteId?: string;
}): ProcedureRecordResume {
  const empty: ProcedureRecordResume = {
    resumed: false,
    draft: createEmptyProcedureRecordDraft(),
    saveState: "unsaved",
  };
  if (!input.authorized || !input.snapshot) {
    return empty;
  }
  if (!draftContextMatchesDisplaySite(input.currentContext, input.displaySiteId)) {
    return empty;
  }
  if (!draftContextMatchesDisplaySite(input.snapshot.context, input.displaySiteId)) {
    return empty;
  }
  if (!procedureBindingContextsMatch(input.snapshot.context, input.currentContext)) {
    return empty;
  }
  if (!isResumeWorthySnapshot(input.snapshot)) {
    return empty;
  }
  return {
    resumed: true,
    draft: input.snapshot.draft,
    saveState: input.snapshot.saveState,
  };
}
