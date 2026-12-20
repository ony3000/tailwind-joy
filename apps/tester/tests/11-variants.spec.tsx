import { expect } from "@playwright/test";
import { parity } from "./compare";
parity(
  "ListVariants",
  [
    "List",
    "ListSubheader",
    "ListItem",
    "ListItemDecorator",
    "ListItemContent",
    "ListItemButton",
    "ListDivider",
  ],
  async ({ both, compare, page }) => {
    await both((p) => p.getByText("Open 0").hover());
    await compare("hover");
    await both((p) => p.getByText("Open 1").click());
    await compare("select");
    expect(await page.evaluate(() => window.events)).toEqual([["select", 1]]);
  },
);
parity(
  "AccordionVariants",
  ["AccordionGroup", "Accordion", "AccordionSummary", "AccordionDetails"],
  async ({ both, compare, page }) => {
    for (const name of ["Open 0", "Open 1", "Other 1", "Open 3"]) {
      await both((p) => p.getByText(name).click());
      await compare(name);
    }
    await expect(page.getByText("Details 3")).toBeVisible();
  },
);
parity(
  "TabVariants",
  ["Tab", "Tabs", "TabList", "TabPanel"],
  async ({ both, compare, page }) => {
    for (const n of [0, 1, 2, 3, 4]) {
      await both((p) => p.getByRole("tab", { name: "Next " + n }).click());
      await compare("tab-" + n);
      await expect(page.getByText("Result " + n)).toBeVisible();
    }
  },
);
parity("TableVariants", ["Table"], async ({ both, compare, page }) => {
  await expect(page.getByRole("table")).toHaveCount(7);
  for (const n of [0, 2, 6]) {
    await both((p) => p.getByText("Task " + n + "-1").hover());
    await compare("hover-" + n);
  }
});
parity(
  "Segments",
  [
    "ButtonGroup",
    "ToggleButtonGroup",
    "Button",
    "RadioGroup",
    "Radio",
    "IconButton",
  ],
  async ({ page, both, compare }) => {
    await both((p) => p.getByLabel("Evening 0").click());
    await compare("radio");
    await both((p) => p.getByLabel("Two 2").click());
    await compare("toggle");
    expect(await page.evaluate(() => window.events)).toEqual([["pick", "b"]]);
    for (const w of [500, 1000]) {
      await both((p) => p.setViewportSize({ width: w, height: 560 }));
      await compare("width-" + w);
    }
  },
);
parity(
  "CardVariants",
  [
    "Card",
    "CardContent",
    "CardOverflow",
    "CardActions",
    "Chip",
    "ChipDelete",
    "Avatar",
    "Badge",
    "Link",
  ],
  async ({ page, both, compare }) => {
    await both((p) =>
      p.getByRole("button", { name: "Delete" }).first().click(),
    );
    await compare("delete");
    await both((p) => p.getByRole("link", { name: /View 1/ }).hover());
    await compare("hover");
    expect(await page.evaluate(() => window.events)).toEqual([["delete", 0]]);
  },
);
