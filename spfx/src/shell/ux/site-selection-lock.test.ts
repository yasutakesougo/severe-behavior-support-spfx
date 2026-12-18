import { isShellSiteSelectionLocked } from "./site-selection-lock";

describe("shell display-site selection lock", () => {
  it("locks while the procedure record form or saving pause is active", () => {
    expect(
      isShellSiteSelectionLocked({
        interactionPaused: false,
        procedureRecordFormOpen: false,
        procedureCorrectionOpen: false,
        procedureCancellationOpen: false,
      }),
    ).toBe(false);
    expect(
      isShellSiteSelectionLocked({
        interactionPaused: false,
        procedureRecordFormOpen: true,
        procedureCorrectionOpen: false,
        procedureCancellationOpen: false,
      }),
    ).toBe(true);
    expect(
      isShellSiteSelectionLocked({
        interactionPaused: true,
        procedureRecordFormOpen: false,
        procedureCorrectionOpen: false,
        procedureCancellationOpen: false,
      }),
    ).toBe(true);
  });

  it("locks correction and cancellation surfaces the same way", () => {
    expect(
      isShellSiteSelectionLocked({
        interactionPaused: false,
        procedureRecordFormOpen: false,
        procedureCorrectionOpen: true,
        procedureCancellationOpen: false,
      }),
    ).toBe(true);
    expect(
      isShellSiteSelectionLocked({
        interactionPaused: false,
        procedureRecordFormOpen: false,
        procedureCorrectionOpen: false,
        procedureCancellationOpen: true,
      }),
    ).toBe(true);
  });
});
