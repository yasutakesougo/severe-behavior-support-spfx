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

/** Shown while a record / correction / cancellation surface locks primary navigation. */
export const PROCEDURE_SURFACE_NAV_LOCK_NOTE =
  "記録の入力中は、概要・利用者・記録への移動を止めています。入力は下書きのまま残ります。この画面の戻る操作で手順に戻ってください。";

/** Shown when record start is refused because the display site and procedure context differ. */
export const RECORD_START_CONTEXT_MISMATCH_NOTE =
  "表示中の事業所と、この手順の拠点が一致しないため、記録を開始できません。手順の拠点に戻してから記録してください。保持している下書きは削除していません。";
