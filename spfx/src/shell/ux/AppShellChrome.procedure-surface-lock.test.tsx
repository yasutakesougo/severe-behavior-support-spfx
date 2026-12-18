import * as React from "react";
import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { AppShellChrome } from "./AppShellChrome";
import { SHELL_UX_DEFAULT_FIXTURE, SHELL_UX_PARTIAL_RETRIEVAL_FIXTURE } from "./fixture";
import {
  PROCEDURE_SURFACE_NAV_LOCK_NOTE,
  RECORD_START_CONTEXT_MISMATCH_NOTE,
} from "./site-selection-lock";

const NOTE = "合成メモ保持";
const EDITED_TIME = "2026-08-13T16:40";

describe("AppShellChrome procedure surface lock", () => {
  let container: HTMLDivElement;

  beforeAll(() => {
    const g = globalThis as { TextEncoder?: { new (): unknown } };
    if (typeof g.TextEncoder === "undefined") {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const nodeUtil = require("util") as { TextEncoder: { new (): unknown } };
      g.TextEncoder = nodeUtil.TextEncoder;
    }
  });

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  function renderChrome(): void {
    act(() => {
      ReactDOM.render(
        <AppShellChrome
          demoMode={SHELL_UX_DEFAULT_FIXTURE.demoMode}
          siteSelection="SITE-ISG"
          saveState="unsaved"
          viewMode="ready"
          selectedDestination="users"
          correlationId={SHELL_UX_DEFAULT_FIXTURE.correlationId}
          errorCode={SHELL_UX_DEFAULT_FIXTURE.errorCode}
          userDisplayName="Synthetic lock"
          partialRetrieval={SHELL_UX_PARTIAL_RETRIEVAL_FIXTURE}
        />,
        container,
      );
    });
  }

  function click(selector: string): void {
    const el = container.querySelector(selector);
    if (!(el instanceof HTMLElement)) {
      throw new Error(`missing ${selector}`);
    }
    act(() => {
      el.click();
    });
  }

  function changeControl(selector: string, value: string): void {
    const el = container.querySelector(selector);
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
      throw new Error(`missing control ${selector}`);
    }
    const prototype =
      el instanceof HTMLTextAreaElement
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    act(() => {
      setter?.call(el, value);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  function openRecordForm(): void {
    click('[data-demo-ux-user-id="user-a"] [data-demo-ux="users-detail-button"]');
    click('[data-field-workflow="open-current-procedure"]');
    click('[data-field-workflow="record-procedure-cta"]');
  }

  function noteValue(): string {
    const note = container.querySelector('[data-field-workflow="procedure-record-note"]');
    return note instanceof HTMLTextAreaElement ? note.value : "";
  }

  function timeValue(): string {
    const time = container.querySelector('[data-field-workflow="performed-at-input"]');
    return time instanceof HTMLInputElement ? time.value : "";
  }

  it("locks site selection and primary navigation while the record form is open and keeps the draft on the back path", () => {
    renderChrome();
    openRecordForm();
    changeControl('[data-field-workflow="procedure-record-note"]', NOTE);
    changeControl('[data-field-workflow="performed-at-input"]', EDITED_TIME);

    expect(container.querySelector('[data-field-workflow="procedure-record-form"]')).not.toBeNull();
    expect(
      container
        .querySelector('[data-shell-ux="site-selector"]')
        ?.getAttribute("data-shell-ux-site-selector-locked"),
    ).toBe("true");
    expect(
      container
        .querySelector('[data-shell-ux="primary-navigation"]')
        ?.getAttribute("data-shell-ux-primary-navigation-locked"),
    ).toBe("true");
    expect(
      container.querySelector('[data-shell-ux="primary-navigation-lock-reason"]')?.textContent,
    ).toBe(PROCEDURE_SURFACE_NAV_LOCK_NOTE);
    expect(
      container.querySelector<HTMLButtonElement>('[data-shell-ux-nav="overview"]')?.disabled,
    ).toBe(true);
    expect(
      container.querySelector<HTMLButtonElement>('[data-field-workflow="procedure-record-back"]')
        ?.disabled,
    ).toBe(false);

    click('[data-shell-ux-nav="overview"]');
    click('[data-shell-ux="site-option-SITE-HOM"]');

    expect(container.querySelector('[data-field-workflow="procedure-record-form"]')).not.toBeNull();
    expect(noteValue()).toBe(NOTE);
    expect(timeValue()).toBe(EDITED_TIME);
    expect(container.querySelector('[data-shell-ux="current-site-label"]')?.textContent).toContain(
      "SITE-ISG",
    );

    click('[data-field-workflow="procedure-record-back"]');
    expect(container.querySelector('[data-field-workflow="procedure-record-form"]')).toBeNull();
    expect(container.querySelector('[data-field-workflow="current-procedure"]')).not.toBeNull();
    expect(
      container
        .querySelector('[data-shell-ux="primary-navigation"]')
        ?.getAttribute("data-shell-ux-primary-navigation-locked"),
    ).toBe("false");

    click('[data-field-workflow="record-procedure-cta"]');
    expect(noteValue()).toBe(NOTE);
    expect(timeValue()).toBe(EDITED_TIME);
  });

  it("drops the old form on an allowed site change, blocks record start on the other site, and keeps the original draft", () => {
    renderChrome();
    openRecordForm();
    changeControl('[data-field-workflow="procedure-record-note"]', NOTE);
    click('[data-field-workflow="procedure-record-back"]');
    click('[data-shell-ux="site-option-SITE-HOM"]');

    expect(container.querySelector('[data-field-workflow="procedure-record-form"]')).toBeNull();
    expect(container.querySelector('[data-field-workflow="current-procedure"]')).toBeNull();
    expect(container.querySelector('[data-shell-ux="current-site-label"]')?.textContent).toContain(
      "SITE-HOM",
    );

    openRecordForm();
    expect(container.querySelector('[data-field-workflow="procedure-record-form"]')).toBeNull();
    expect(container.querySelector('[data-shell-ux="record-start-blocked"]')?.textContent).toBe(
      RECORD_START_CONTEXT_MISMATCH_NOTE,
    );
    expect(container.querySelector('[data-field-workflow="current-procedure"]')).not.toBeNull();

    click('[data-field-workflow="current-procedure-back"]');
    expect(container.querySelector('[data-shell-ux="record-start-blocked"]')).toBeNull();
    expect(container.querySelector('[data-field-workflow="current-procedure"]')).toBeNull();
    click('[data-shell-ux="site-option-SITE-ISG"]');
    openRecordForm();
    expect(container.querySelector('[data-shell-ux="record-start-blocked"]')).toBeNull();
    expect(noteValue()).toBe(NOTE);
  });

  it("keeps a closed-form draft across primary navigation away from users", () => {
    renderChrome();
    openRecordForm();
    changeControl('[data-field-workflow="procedure-record-note"]', NOTE);
    click('[data-field-workflow="procedure-record-back"]');
    click('[data-shell-ux-nav="overview"]');
    expect(
      container
        .querySelector('[data-shell-ux="app-shell-chrome"]')
        ?.getAttribute("data-shell-ux-destination"),
    ).toBe("overview");
    click('[data-shell-ux-nav="users"]');
    openRecordForm();
    expect(noteValue()).toBe(NOTE);
  });

  it("locks the demo presentation role while the record form is open", () => {
    renderChrome();
    openRecordForm();
    const planner = container.querySelector<HTMLInputElement>(
      '[data-shell-ux-demo-role="PLANNER"]',
    );
    expect(
      container
        .querySelector('[data-shell-ux="demo-presentation-role-entry"]')
        ?.getAttribute("data-shell-ux-demo-role-locked"),
    ).toBe("true");
    expect(planner?.disabled).toBe(true);
    act(() => {
      planner?.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(
      container
        .querySelector('[data-shell-ux="app-shell-chrome"]')
        ?.getAttribute("data-shell-ux-presentation-role"),
    ).toBe("FIELD_STAFF");
  });
});
