import { readFile } from "node:fs/promises";
import { expect } from "@playwright/test";
import { parity } from "./compare";

const stylesheet = (name: string) =>
  readFile(new URL(import.meta.resolve(name)), "utf8");

parity(
  "Cards",
  ["Card", "CardCover", "CardContent", "CardOverflow", "CardActions"],
  async ({ page, both, compare }) => {
    await expect(page.locator("article > [data-first-child]")).toHaveText(
      "Preview",
    );
    await expect(page.locator("article > [data-last-child]")).toHaveText(
      "Free shipping",
    );
    await expect(page.locator('[style*="linear-gradient"]')).toHaveAttribute(
      "data-first-child",
      "",
    );
    const divider = await page.getByRole("separator").last().boundingBox();
    expect(divider!.height).toBeGreaterThan(divider!.width);
    await both((p) => p.getByRole("button", { name: "Buy" }).click());
    await compare("buy");
    expect(await page.evaluate(() => window.events)).toEqual([["buy"]]);
  },
);
parity(
  "Dialogs",
  [
    "Modal",
    "ModalDialog",
    "ModalClose",
    "DialogTitle",
    "DialogContent",
    "DialogActions",
  ],
  async ({ page, both, compare }) => {
    const show = () => both((p) => p.getByText("Show dialog").click());
    await show();
    await compare("opening");
    const dialog = page.getByRole("dialog", { name: "Settings" });
    await expect(dialog).toBeFocused();
    await expect(dialog).toHaveAccessibleDescription("Change your language");
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    await both((p) => p.keyboard.press("Tab"));
    await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
    await both((p) => p.keyboard.press("Shift+Tab"));
    await expect(page.getByRole("button", { name: "Undo" })).toBeFocused();
    await compare("trap");
    await both((p) => p.getByRole("combobox").click());
    await compare("options");
    await both((p) => p.getByRole("option", { name: "Korean" }).click());
    await compare("chosen");
    await both((p) => p.keyboard.press("Escape"));
    await compare("escape");
    await expect(page.getByText("Show dialog")).toBeFocused();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await show();
    await both((p) =>
      p.getByTestId("backdrop").click({ position: { x: 12, y: 10 } }),
    );
    await compare("backdrop");
    await show();
    await both((p) => p.getByRole("button", { name: "Close" }).click());
    await compare("close");
    expect(await page.evaluate(() => window.events)).toEqual([
      ["lang", "ko"],
      ["escapeKeyDown"],
      ["backdropClick"],
      ["closeClick"],
    ]);
  },
);
parity(
  "LongDialog",
  ["ModalOverflow", "ModalDialog"],
  async ({ reference, page, both, compare }) => {
    // Unlike most Joy components, ModalOverflow relies on the host's box sizing.
    const preflight = await stylesheet("tailwindcss/preflight.css");
    const reset = await reference.addStyleTag({
      content: `@layer base { ${preflight} }`,
    });
    await both((p) => p.getByText("Open overflow").click());
    await compare("overflow");
    await both((p) =>
      p.getByTestId("overflow").evaluate((el) => (el.scrollTop = 230)),
    );
    await compare("scroll");
    expect(
      await page.getByTestId("overflow").evaluate((el) => el.scrollTop),
    ).toBe(230);
    const scrollToEnd = async () => {
      await both((p) =>
        p
          .getByTestId("overflow")
          .evaluate((el) => (el.scrollTop = el.scrollHeight)),
      );
    };
    await scrollToEnd();
    await compare("end");
    await expect(page.getByTestId("overflow")).toBeInViewport({ ratio: 1 });
    await expect(page.getByText("Chapter 55")).toBeInViewport({ ratio: 1 });

    // Use only the published stylesheet, with no reset on either side.
    await reset.evaluate((el) => el.parentNode?.removeChild(el));
    await page.locator("#app-css").evaluate(
      (el, css) => {
        el.textContent = css;
      },
      await stylesheet("tailwind-joy/styles.css"),
    );
    await scrollToEnd();
    await compare("end-without-preflight");
    await expect(page.getByTestId("overflow")).toHaveCSS(
      "box-sizing",
      "content-box",
    );
    await both((p) =>
      p.getByTestId("overflow").click({ position: { x: 3, y: 5 } }),
    );
    await compare("close");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  },
);
parity("Drawers", ["Drawer"], async ({ page, both, compare }) => {
  await both((p) => p.getByText("Side").click());
  await compare("right");
  await expect(page.getByRole("dialog", { name: "Details" })).toBeFocused();
  await both((p) => p.keyboard.press("Escape"));
  await compare("closed");
  await both((p) => p.getByText("Bottom").click());
  await compare("bottom");
  await both((p) => p.getByRole("button", { name: "Dismiss" }).click());
  await compare("button");
  expect(await page.evaluate(() => window.events)).toEqual([
    ["escapeKeyDown"],
    ["closeClick"],
  ]);
});
