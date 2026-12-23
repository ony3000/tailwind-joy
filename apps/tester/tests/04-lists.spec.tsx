import { expect } from "@playwright/test";
import { parity } from "./compare";

parity(
  "Lists",
  [
    "List",
    "ListSubheader",
    "ListItem",
    "ListItemButton",
    "ListItemContent",
    "ListItemDecorator",
    "ListDivider",
  ],
  async ({ page, both, compare }) => {
    await expect(page.locator("ul ul")).toHaveAttribute(
      "aria-labelledby",
      "title",
    );
    await expect(page.locator("ol > li")).toHaveCount(2);
    await expect(page.getByText("Old")).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await expect(page.getByRole("separator").last()).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
    await both((p) => p.keyboard.press("Tab"));
    await compare("keyboard");
    await both((p) => p.keyboard.press("Enter"));
    await compare("selected");
    await both((p) => p.getByText("Saved").hover());
    await compare("hover");
    expect(await page.evaluate(() => window.events)).toEqual([["choose"]]);
  },
);
parity(
  "Accordions",
  ["AccordionGroup", "Accordion", "AccordionSummary", "AccordionDetails"],
  async ({ page, both, compare }) => {
    await expect(page.getByRole("button", { name: "Disabled" })).toBeDisabled();
    await expect(page.locator("#one-details a")).toHaveAttribute(
      "tabindex",
      "-1",
    );
    await both((p) => p.keyboard.press("Tab"));
    await compare("focus");
    await both((p) => p.keyboard.press("Space"));
    await expect(page.getByRole("button", { name: "First" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await compare("expanded");
    await both((p) => p.keyboard.press("Tab"));
    await expect(page.getByText("Read more")).toBeFocused();
    await compare("focus-link");
    await both((p) => p.getByRole("button", { name: "Second" }).click());
    await compare("collapsed");
    expect(await page.evaluate(() => window.events)).toEqual([
      ["one", true],
      ["two", false],
    ]);
  },
);
