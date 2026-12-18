/**
 * Display-only site selector lock while a procedure mutation surface is open.
 * Presentation guard only — not membership / authorization truth.
 */

export function isShellSiteSelectionLocked(input: {
  interactionPaused: boolean;
  procedureRecordFormOpen: boolean;
  procedureCorrectionOpen: boolean;
  procedureCancellationOpen: boolean;
}): boolean {
  return (
    input.interactionPaused ||
    input.procedureRecordFormOpen ||
    input.procedureCorrectionOpen ||
    input.procedureCancellationOpen
  );
}
