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
  "Content",
  ["Sheet", "AspectRatio", "Link", "Breadcrumbs"],
  async ({ page, both, compare }) => {
    await expect(
      page.getByRole("navigation").getByRole("listitem"),
    ).toHaveCount(3);
    await expect(page.getByText("Picture")).toHaveCSS("height", "120px");
    await expect(page.locator("section")).toHaveText("Plain");
    await both((p) => p.keyboard.press("Tab"));
    await compare("focus");
    await both((p) => p.getByRole("link", { name: "Home" }).click());
    await compare("navigate");
    expect(page.url()).toMatch(/#home$/);
  },
);

parity(
  "Avatars",
  ["AvatarGroup", "Avatar", "Badge"],
  async ({ page, both, compare }) => {
    await expect(page.getByText("99+")).toHaveCount(1);
    await both((p) => p.getByAltText("Taylor").click());
    await both((p) => p.getByText("T", { exact: true }).nth(1).waitFor());
    await compare("fallback");
    await expect(page.getByText("2", { exact: true })).toBeVisible();
  },
);
parity(
  "Loading",
  ["Skeleton", "LinearProgress"],
  async ({ page, both, compare }) => {
    await expect(page.getByText("Revealed")).toBeHidden();
    await both((p) => p.getByRole("button", { name: "Load" }).click());
    await compare("loaded");
    await expect(page.getByRole("progressbar").nth(1)).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
    await expect(page.getByText("Revealed")).toBeVisible();
  },
);
parity("Tables", ["Table"], async ({ page, both, compare }) => {
  await both((p) => p.getByText("Quantity 1").hover());
  await compare("hover");
  const header = page.getByRole("columnheader").first();
  const panel = (await page.getByTestId("scroll").boundingBox())!;
  await both((p) =>
    p.getByTestId("scroll").evaluate((el) => {
      el.scrollTop = 100;
    }),
  );
  await compare("scroll");
  expect((await header.boundingBox())!.y).toBe(panel.y);
  const foot = (await page.getByText("Total").boundingBox())!;
  expect(foot.y + foot.height).toBe(panel.y + panel.height);
  await expect(header).toHaveCSS("position", "sticky");
});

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
