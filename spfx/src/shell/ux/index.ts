export {
  DASHBOARD_UX_OVERVIEW_FIXTURE,
  DASHBOARD_UX_SLICE,
  OverviewDashboard,
  overviewCopyIsFailClosed,
  DASHBOARD_OVERVIEW_PRESENTATION_NOTE,
  type OverviewDashboardProps,
  type ShellOverviewPresentation,
} from "../dashboard";
export {
  DEMO_UX_SLICE,
  DEMO_UX_USERS_FIXTURE,
  DEMO_UX_3_SLICE,
  DEMO_UX_8_SLICE,
  DEMO_UX_13_SLICE,
  DEMO_UX_USER_DETAIL_C_FIXTURE,
  DEMO_UX_USER_DETAIL_FIXTURE,
  DEMO_UX_4_SLICE,
  DEMO_UX_SUPPORT_PLAN_FIXTURE,
  PLANNING_PC_DEMO_1_SLICE,
  SUPPORT_PLAN_REVIEW_NEW_VERSION_DEMO_1_SLICE,
  SUPPORT_PLAN_MANAGEMENT_LIST_DEMO_1_SLICE,
  SUPPORT_PLAN_MANAGEMENT_LIST_FIXTURE,
  UsersList,
  UserDetail,
  SupportPlan,
  SupportPlanManagementList,
  usersCopyIsFailClosed,
  supportPlanCopyIsFailClosed,
  collectSyntheticDetailPreviewUserIds,
  isSyntheticDetailPreviewEnabled,
  DEMO_USERS_PRESENTATION_NOTE,
  DEMO_USERS_FILTER_NOTE,
  DEMO_USERS_DETAIL_DISABLED_NOTE,
  DEMO_SUPPORT_PLAN_PRESENTATION_NOTE,
  filterUserRowsByStatusChip,
  formatUsersFilterSummaryLabel,
  USERS_FILTER_CHIP_LABELS,
  FIELD_STAFF_MULTI_USER_UX_POLISH_1_SLICE,
  FIELD_STAFF_PHASE8_MULTI_USER_SCALE_EVIDENCE_1_SLICE,
  FIELD_STAFF_PHASE8_MULTI_USER_SCALE_FIXTURE,
  FIELD_STAFF_PHASE8_ROSTER_CONTEXT_PRESERVING_DISCLOSURE_1_SLICE,
  inspectScaleContextSafety,
  isUsersRosterDisclosureExpanded,
  toggleUsersRosterDisclosure,
  usersRosterDisclosureId,
  overlayForUserSessionSaveState,
  rememberUserSessionSaveState,
  type ShellUsersPresentation,
  type ShellUserDetailPresentation,
  type ShellSupportPlanPresentation,
  type UsersListProps,
  type UserDetailProps,
  type SupportPlanProps,
  type UsersFilterChipLabel,
  type UsersSessionSaveStateByUserId,
  type ScaleContextSafetyReport,
  type UsersRosterDisclosureState,
} from "../users";
export {
  DEMO_UX_7_SLICE,
  SHELL_STATUS_LABEL_DUE_SOON,
  SHELL_STATUS_LABEL_NEEDS_REVIEW,
  SHELL_STATUS_LABEL_UNRECORDED,
  SHELL_STATUS_LABELS_DEPRECATED_PRIMARY,
  isDeprecatedPrimaryStatusLabel,
} from "./status-labels";
export {
  DEMO_KPI_FAMILY_A_NOTE,
  DEMO_KPI_FAMILY_R_NOTE,
  DEMO_KPI_FAMILY_R_USERS_NOTE,
  DEMO_UX_10_SLICE,
  buildAttentionSummaryFromItems,
  countAttentionByDueState,
  countAttentionByReviewStatus,
  countRowsWithBadgeId,
  formatAttentionSummaryCountLabel,
} from "./kpi-review-count";
export { DEMO_USERS_FILTER_HINT_CONSOLIDATED, DEMO_UX_11_SLICE } from "./demo-note-consolidation";
export type { OverviewActionNavigationTarget } from "../dashboard";
export {
  DailyRecords,
  DEMO_UX_5_SLICE,
  DEMO_UX_9_SLICE,
  DEMO_UX_DAILY_RECORD_FIXTURE,
  dailyRecordCopyIsFailClosed,
  DEMO_DAILY_RECORD_PRESENTATION_NOTE,
  DEMO_DAILY_RECORD_MUTATION_DISABLED_NOTE,
  seedLocalDraftForIncompleteItem,
  type DailyRecordsProps,
  type ShellDailyRecordPresentation,
  type ShellDailyRecordIncompleteItem,
  type ShellDailyRecordRecentItem,
} from "../records";
export {
  ReviewDueState,
  DEMO_UX_6_SLICE,
  DEMO_UX_REVIEW_DUE_FIXTURE,
  DEMO_UX_REVIEW_DUE_SUBSEQUENT_FIXTURE,
  reviewDueCopyIsFailClosed,
  DEMO_REVIEW_DUE_PRESENTATION_NOTE,
  DEMO_REVIEW_DUE_MUTATION_DISABLED_NOTE,
  DEMO_REVIEW_DUE_CALCULATION_DISABLED_NOTE,
  type ReviewDueStateProps,
  type ShellReviewDueStatePresentation,
  type ShellReviewDueAttentionItem,
} from "../review";
export {
  SBS_BORDER_WIDTH,
  SBS_COLOR,
  SBS_FOCUS,
  SBS_FONT_SIZE,
  SBS_RADIUS,
  SBS_RAW_BORDER_WIDTH,
  SBS_RAW_COLOR,
  SBS_RAW_FOCUS,
  SBS_RAW_FONT_SIZE,
  SBS_RAW_RADIUS,
  SBS_RAW_SPACE,
  SBS_SAVE_STATE_PRESENTATION_TOKEN_MAP,
  SBS_SPACE,
  SBS_TOKEN_CATEGORIES,
  SBS_TOKEN_SLICE,
  resolveRawColor,
  type SbsRawColorKey,
  type SbsSemanticColorToken,
  type SbsTokenCategory,
} from "../tokens";
export {
  EmptyNotice,
  SBS_PRIMITIVE_DISPOSITIONS,
  SBS_PRIMITIVE_REGISTRY,
  SBS_PRIMITIVE_SLICE,
  SectionLabelStrip,
  SingleSelectListbox,
  StatusBadge,
  type EmptyNoticeProps,
  type SbsPrimitiveDisposition,
  type SectionLabelItem,
  type SectionLabelStripProps,
  type SingleSelectListboxProps,
  type SingleSelectOption,
  type StatusBadgeProps,
  type StatusBadgeShape,
} from "../primitives";
export {
  SBS_A11Y_GATE_SLICE,
  SBS_A11Y_RULE_CATALOG,
  SBS_A11Y_RULE_COVERAGE,
  SBS_A11Y_RULE_SEVERITIES,
  type SbsA11yRule,
  type SbsA11yRuleCoverage,
  type SbsA11yRuleSeverity,
} from "../a11y";
export {
  FIELD_STAFF_DEFAULT_TASK_DESTINATION,
  FIELD_STAFF_HOME_DESTINATION,
  FIELD_STAFF_TASK_GLOBAL_ITEMS,
  contextHintForFieldStaffGlobal,
  fieldStaffTaskGlobalItem,
  locationHeadingForFieldStaffDestination,
  resolveFieldStaffGlobalDestination,
  resolveFieldStaffTaskSelection,
  shellAdapterForFieldStaffDestination,
  applyFieldStaffSessionEvent,
  fieldStaffDayBoardClearVisible,
  initialFieldStaffTaskViewState,
  FIELD_STAFF_EMPTY_SESSION_CONTEXT,
  type FieldStaffSessionContext,
  type FieldStaffSessionEvent,
  type FieldStaffTaskDestinationId,
  type FieldStaffTaskGlobalId,
  type FieldStaffTaskGlobalItem,
  type FieldStaffTaskResolution,
  type FieldStaffTaskViewState,
} from "./field-staff-task-navigation";
export {
  PLANNER_DEFAULT_CYCLE,
  PLANNER_DEFAULT_TASK_DESTINATION,
  PLANNER_FORBIDDEN_DESTINATIONS,
  PLANNER_HOME_DESTINATION,
  PLANNER_SYNTHETIC_RECORD_IDS,
  PLANNER_TASK_GLOBAL_ITEMS,
  applyPlannerSessionEvent,
  contextHintForPlannerDestination,
  initialPlannerTaskViewState,
  locationHeadingForPlannerDestination,
  plannerRecordCreateCtaAuthorized,
  plannerTaskGlobalItem,
  primaryActionDestinationForPlannerCycle,
  resolvePlannerGlobalDestination,
  shellAdapterForPlannerDestination,
  type PlannerCyclePosition,
  type PlannerSessionEvent,
  type PlannerTaskDestinationId,
  type PlannerTaskGlobalId,
  type PlannerTaskGlobalItem,
  type PlannerTaskViewState,
} from "./planner-task-navigation";
export { AppShellChrome, type AppShellChromeProps } from "./AppShellChrome";
export { CurrentSiteLabel, type CurrentSiteLabelProps } from "./CurrentSiteLabel";
export { DemoBanner, type DemoBannerProps } from "./DemoBanner";
export {
  DemoPresentationRoleEntry,
  type DemoPresentationRoleEntryProps,
} from "./DemoPresentationRoleEntry";
export {
  ADMIN_DEMO_UX_POLISH_1_SLICE,
  DEMO_LIVE_WRITE_HOLD_SAVE_NOTE,
  DEMO_UNRECORDED_AFTER_HOLD_SAVE_NOTE,
  demoHoldCopyAvoidsSuccessClaim,
  demoHoldSaveStatusNote,
} from "./demo-save-hold-copy";
export { shouldClearNextVersionConceptHighlight } from "./next-version-highlight";
export {
  destinationCopyIsFailClosed,
  headingForShellDestination,
  isShellPrimaryNavigationId,
  labelForShellDestination,
  SHELL_DEFAULT_DESTINATION,
  SHELL_DESTINATION_DISCONNECTED_BODY,
  SHELL_DESTINATION_DISCONNECTED_NOTE,
  SHELL_DESTINATION_IDS,
} from "./destination";
export { DestinationPlaceholder, type DestinationPlaceholderProps } from "./DestinationPlaceholder";
export { ErrorInquiryDisplay, type ErrorInquiryDisplayProps } from "./ErrorInquiryDisplay";
export {
  formatShellErrorInquiryText,
  hasShellErrorInquiry,
  type ShellErrorInquiryPresentation,
} from "./error-inquiry";
export {
  SHELL_UX_DEFAULT_FIXTURE,
  SHELL_UX_PARTIAL_RETRIEVAL_FIXTURE,
  SHELL_UX_SLICE,
  type ShellSiteLabelFixture,
  type ShellUxFixture,
} from "./fixture";
export {
  SHELL_PARTIAL_RETRIEVAL_WARNING,
  hasPartialRetrievalFailure,
  type ShellPartialRetrievalPresentation,
  type ShellRetrievalItem,
} from "./partial-retrieval";
export { PartialRetrievalPanel, type PartialRetrievalPanelProps } from "./PartialRetrievalPanel";
export {
  isShellPrimaryNavigationEnabled,
  SHELL_PRIMARY_NAV_ITEMS,
  type ShellPrimaryNavigationId,
} from "./primary-navigation";
export {
  isAdminAuditPresentationRole,
  isPlanningPcPresentationRole,
  isPlannerSupportPlanManagementListRole,
  isShellPresentationRole,
  kpiSectionHeadingForRole,
  overviewSectionOrderForRole,
  parseShellPresentationRole,
  SHELL_DEFAULT_PRESENTATION_ROLE,
  SHELL_PRESENTATION_ROLE_ENTRY_DIRECTIONS,
  SHELL_PRESENTATION_ROLE_ENTRY_LABELS,
  SHELL_PRESENTATION_ROLE_HINTS,
  SHELL_PRESENTATION_ROLES,
  supportPlanBlockOrderForRole,
  userDetailSectionOrderForRole,
  userDetailStripLabelsForRole,
  type OverviewSectionKey,
  type ShellPresentationRole,
  type SupportPlanBlockKey,
  type UserDetailSectionKey,
} from "./presentation-role";
export { DEMO_UX_12_SLICE, type ShellSaveStateEmphasis } from "./save-badge-hierarchy";
export {
  DEMO_UX_14_SLICE,
  SAVING_INTERACTION_PAUSE_NOTE,
  isSavingInteractionPaused,
  isSavingProgressActive,
} from "./saving-progress-observability";
export {
  SHELL_SAVE_STATES,
  SHELL_SAVE_STATE_DESCRIPTIONS,
  SHELL_SAVE_STATE_LABELS,
  ariaLiveForShellSaveState,
  descriptionForShellSaveState,
  emphasisForShellSaveState,
  isSaveStateDescriptionVisible,
  isShellSaveState,
  labelForShellSaveState,
  type ShellSaveState,
  type ShellSaveStateLive,
} from "./save-state";
export { SaveStateBadge, type SaveStateBadgeProps } from "./SaveStateBadge";
export { SaveStatePresentation, type SaveStatePresentationProps } from "./SaveStatePresentation";
export {
  SHELL_VIEW_MODES,
  isPartialRetrievalViewMode,
  isShellViewMode,
  isUnauthenticatedViewMode,
  type ShellViewMode,
} from "./shell-view-mode";
export {
  SHELL_SITE_IDS,
  SHELL_SITE_OPTIONS,
  SHELL_SITE_SELECTION_UNSELECTED,
  isShellSiteId,
  isShellSiteSelection,
  isSiteUnselected,
  labelForShellSiteSelection,
  siteOptionForId,
  type ShellSiteId,
  type ShellSiteOption,
  type ShellSiteSelection,
} from "./site-selection";
export { SiteSelector, type SiteSelectorProps } from "./SiteSelector";
export {
  isShellSiteSelectionLocked,
  PROCEDURE_SURFACE_NAV_LOCK_NOTE,
  RECORD_START_CONTEXT_MISMATCH_NOTE,
} from "./site-selection-lock";
export { SiteUnselectedStop } from "./SiteUnselectedStop";
export { StatusPanel, type StatusPanelProps } from "./StatusPanel";
export {
  SHELL_UNAUTHENTICATED_BODY,
  SHELL_UNAUTHENTICATED_TITLE,
  unauthenticatedCopyExcludesSensitiveTokens,
} from "./unauthenticated";
export { UnauthenticatedPanel } from "./UnauthenticatedPanel";
