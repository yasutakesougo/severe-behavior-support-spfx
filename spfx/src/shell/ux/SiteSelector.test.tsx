import * as React from "react";
import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { SHELL_SITE_OPTIONS } from "./site-selection";
import { SiteSelector } from "./SiteSelector";

describe("SiteSelector display lock", () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it("disables radios and ignores changes when locked", () => {
    const onSelectionChange = jest.fn();
    act(() => {
      ReactDOM.render(
        <SiteSelector
          selection="SITE-ISG"
          options={SHELL_SITE_OPTIONS}
          onSelectionChange={onSelectionChange}
          disabled
        />,
        container,
      );
    });
    const root = container.querySelector('[data-shell-ux="site-selector"]');
    expect(root?.getAttribute("data-shell-ux-site-selector-locked")).toBe("true");
    const hom = container.querySelector<HTMLInputElement>(
      '[data-shell-ux="site-option-SITE-HOM"]',
    );
    expect(hom?.disabled).toBe(true);
    act(() => {
      hom?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      hom?.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(onSelectionChange).not.toHaveBeenCalled();
  });
});
