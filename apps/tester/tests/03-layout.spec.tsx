import { expect } from "@playwright/test";
import { parity } from "./compare";

parity(
  "Layout",
  ["Box", "Container", "Stack", "Grid"],
  async ({ page, both, compare }) => {
    await expect(page.locator("section > article")).toHaveAttribute(
      "aria-label",
      "Layout",
    );
    await both((p) => p.getByText("First").click());
    await compare("event");
    for (const width of [599, 600, 899, 900, 1199, 1200, 1535, 1536]) {
      await both((p) => p.setViewportSize({ width, height: 540 }));
      await compare(String(width));
      await expect(page.getByTestId("stack")).toHaveCSS(
        "flex-direction",
        width >= 900 ? "row" : "column",
      );
      await expect(page.getByTestId("stack").locator("span").last()).toHaveCSS(
        width >= 900 ? "margin-left" : "margin-top",
        "16px",
      );
    }
  },
);

parity(
  "ResponsiveValues",
  ["Grid", "Stack", "Container"],
  async ({ both, compare }) => {
    for (const width of [420, 599, 600, 899, 900, 1199, 1200, 1536]) {
      await both((p) => p.setViewportSize({ width, height: 650 }));
      await compare("breakpoint-" + width);
    }
  },
);
