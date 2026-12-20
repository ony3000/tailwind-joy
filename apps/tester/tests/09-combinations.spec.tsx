import { expect } from "@playwright/test";
import { parity } from "./compare";

parity(
  "Palette",
  [
    "Button",
    "IconButton",
    "Checkbox",
    "Radio",
    "Switch",
    "Chip",
    "Avatar",
    "Badge",
    "Alert",
  ],
  async ({ both, compare, page }) => {
    await both((p) =>
      p.getByRole("button", { name: "primary", exact: true }).first().click(),
    );
    await compare("hover");
    await both((p) => p.getByText("Toggle").click());
    await compare("disabled");
    expect(await page.evaluate(() => window.events)).toEqual([["press", 0]]);
  },
);
parity(
  "FieldVariants",
  ["Input", "Textarea", "Select", "CircularProgress", "LinearProgress"],
  async ({ both, compare }) => {
    await both((p) => p.getByRole("textbox").first().focus());
    await compare("focus-input");
    await both((p) => p.getByRole("textbox").nth(1).focus());
    await compare("focus-textarea");
  },
);
parity(
  "Inversions",
  ["Sheet", "Typography", "Button", "Link", "Chip", "Checkbox"],
  async ({ both, compare }) => {
    await both((p) => p.getByText("Back").first().hover());
    await compare("hover");
  },
);
parity(
  "NestedLayout",
  ["Grid", "Stack", "Skeleton", "AspectRatio"],
  async ({ both, compare }) => {
    for (const width of [500, 610, 910, 1220]) {
      await both((p) => p.setViewportSize({ width, height: 480 }));
      await compare(String(width));
    }
  },
);
parity(
  "SlotRefs",
  ["Checkbox", "Button", "Input", "Slider", "ButtonGroup", "ToggleButtonGroup"],
  async ({ both, page, compare }) => {
    await expect(page.locator("em")).toHaveText("*");
    await expect(page.getByTestId("native")).toHaveValue("Value");
    await both((p) => p.getByRole("checkbox").click());
    await both((p) => p.getByText("Inspect").click());
    await compare("refs");
    await expect(page.getByRole("checkbox")).toBeFocused();
    expect(await page.evaluate(() => window.events)).toContainEqual([
      "SPAN",
      "Accept",
      true,
    ]);
    await both((p) => p.getByText("Focus", { exact: true }).click());
    await compare("focus");
    await both((p) => p.getByText("Two").click());
    await compare("prevent");
    expect(await page.evaluate(() => window.events)).not.toContainEqual(["b"]);
  },
);

parity(
  "TextColors",
  ["Typography", "Link", "SvgIcon"],
  async ({ both, compare }) => {
    await both((p) => p.getByRole("link", { name: "Action" }).hover());
    await compare("hover");
    await both((p) => p.keyboard.press("Tab"));
    await compare("focus");
  },
);
