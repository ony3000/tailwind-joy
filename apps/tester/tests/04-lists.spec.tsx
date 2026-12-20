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
