import { expect } from "@playwright/test";
import { parity } from "./compare";

parity(
  "TabSets",
  ["Tabs", "TabList", "Tab", "TabPanel"],
  async ({ both, page, compare }) => {
    const last = page.getByRole("tab", { name: "Stats" });
    const first = page.getByRole("tab", { name: "Overview" });
    await expect(page.getByText("Visitors")).toBeHidden();
    await expect(page.getByRole("tablist", { name: "Files" })).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
    await both((p) => p.keyboard.press("Tab"));
    await both((p) => p.keyboard.press("ArrowRight"));
    await compare("disabled-focus");
    await expect(page.getByRole("tab", { name: "History" })).toBeFocused();
    await both((p) => p.keyboard.press("ArrowRight"));
    await expect(last).toBeFocused();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await compare("arrow");
    await both((p) => p.keyboard.press("Space"));
    await compare("space");
    const panel = page.getByRole("tabpanel", { name: "Stats" });
    await expect(panel).toHaveText("Visitors");
    await expect(last).toHaveAttribute(
      "aria-controls",
      (await panel.getAttribute("id"))!,
    );
    await expect(page.getByText("Summary")).toHaveCount(0);
    await both((p) => p.getByRole("tab", { name: "Draft" }).focus());
    await both((p) => p.keyboard.press("ArrowDown"));
    await expect(page.getByText("Final")).toBeVisible();
    await compare("follows-focus");
    await both((p) => p.getByRole("tab", { name: "Schedule" }).click());
    await compare("top");
    expect(await page.evaluate(() => window.events)).toEqual([["tab", "last"]]);
  },
);
parity(
  "Steps",
  ["Stepper", "Step", "StepIndicator", "StepButton"],
  async ({ page, both, compare }) => {
    await expect(page.locator("ol > li[data-first-child]")).toHaveCount(3);
    await expect(page.locator("ol > li[data-last-child]")).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Details" })).toHaveAttribute(
      "type",
      "button",
    );
    await both((p) => p.keyboard.press("Tab"));
    await compare("focus");
    await both((p) => p.keyboard.press("Enter"));
    await compare("active");
    await both((p) => p.getByRole("button", { name: "Review" }).click());
    await compare("clicked");
    expect(await page.evaluate(() => window.events)).toEqual([
      ["step", 0],
      ["step", 1],
    ]);
  },
);
