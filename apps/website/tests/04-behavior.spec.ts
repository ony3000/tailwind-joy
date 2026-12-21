import { expect, test, type Page } from "@playwright/test";

async function example(page: Page, slug: string) {
  await page.goto("/docs/components/" + slug + "/");
  await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
  const preview = page.locator(".preview");
  await expect(preview.locator("> :not([role=status])").first()).toBeVisible();
  return preview;
}

test("copy failure reveals the configured example for manual copying", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: async () => {
        throw new DOMException("Permission denied", "NotAllowedError");
      },
    });
  });
  await example(page, "checkbox");
  const panel = page.locator(".playground");
  await panel.getByLabel("size").selectOption("lg");
  await panel.getByLabel("color").selectOption("success");
  await panel.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(panel.getByRole("alert")).toContainText("Select and copy");
  await expect(panel.locator("pre")).toBeVisible();
  await expect(panel.locator("pre")).toContainText('color="success"');
  await expect(panel.locator("pre")).toContainText('size="lg"');
  await panel.getByRole("button", { name: "Reset example" }).click();
  await expect(panel.getByRole("alert")).toHaveCount(0);
});

test("responsive demos use the default Tailwind breakpoints", async ({
  page,
}) => {
  const stack = (await example(page, "stack")).locator(".tj-Stack-root");
  await page
    .locator(".controls")
    .getByLabel("spacing")
    .selectOption("responsive");
  for (const [width, gap] of [
    [767, 8],
    [768, 16],
    [1535, 16],
    [1536, 24],
  ]) {
    await page.setViewportSize({ width, height: 820 });
    await expect(stack).toHaveCSS("gap", gap + "px");
  }
  await page.getByRole("button", { name: "Show code" }).click();
  await expect(page.locator(".playground pre")).toContainText('"2xl": 3');
  const container = (await example(page, "container")).locator(
    ".tj-Container-root",
  );
  await expect(container).toHaveCSS("max-width", "444px");
  await page.locator(".controls").getByLabel("maxWidth").selectOption("2xl");
  await expect(container).toHaveCSS("max-width", "1536px");
});

test("keyboard selection, multiple and portal color scheme", async ({
  page,
}) => {
  const demo = await example(page, "select");
  const field = demo.getByRole("combobox");
  await page
    .locator("header starlight-theme-select select")
    .selectOption("dark");
  await field.focus();
  await page.keyboard.press("ArrowDown");
  const popup = page.getByRole("listbox");
  await expect(popup).toBeVisible();
  expect(await popup.evaluate((el) => el.closest("main") === null)).toBe(true);
  const color = () =>
    popup.evaluate((el) => getComputedStyle(el).backgroundColor);
  const dark = await color();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(field).toContainText("Wednesday");
  await expect(field).toBeFocused();
  await page
    .locator("header starlight-theme-select select")
    .selectOption("light");
  await page
    .locator(".controls")
    .getByRole("checkbox", { name: "multiple" })
    .check();
  await field.click();
  await expect(popup).toBeVisible();
  expect(await color()).not.toBe(dark);
  await page.getByRole("option", { name: "Monday" }).click();
  await page.getByRole("option", { name: "Thursday" }).click();
  await page.keyboard.press("Escape");
  await expect(field).toContainText("Monday, Thursday");
});

test("searchable suggestions, checkbox and radio keyboard states", async ({
  page,
}) => {
  const auto = await example(page, "autocomplete");
  const city = auto.getByRole("combobox");
  await city.fill("Se");
  await expect(page.getByRole("listbox").getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(city).toHaveValue("Seoul");
  const checkbox = (await example(page, "checkbox")).getByRole("checkbox");
  await checkbox.focus();
  await page.keyboard.press("Space");
  await expect(checkbox).not.toBeChecked();
  await page.locator(".controls select").nth(0).selectOption("lg");
  await page.locator(".controls select").nth(1).selectOption("success");
  await page.getByRole("button", { name: "Show code" }).click();
  const code = page.locator(".playground pre");
  await expect(code).toContainText('size="lg"');
  await expect(code).toContainText('color="success"');
  await expect(code).toContainText("defaultChecked={false}");
  await page
    .locator(".controls")
    .getByRole("checkbox", { name: "indeterminate" })
    .check();
  await expect(checkbox).toHaveAttribute("aria-checked", "mixed");
  await page
    .locator(".controls")
    .getByRole("checkbox", { name: "disabled" })
    .check();
  await expect(checkbox).toBeDisabled();
  const radios = await example(page, "radio");
  await radios.getByRole("radio", { name: "Free" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(radios.getByRole("radio", { name: "Pro" })).toBeChecked();
});

test("menu actions and tab activation", async ({ page }) => {
  const menu = await example(page, "menu");
  const trigger = menu.getByRole("button");
  await trigger.click();
  await expect(page.getByRole("menu")).toHaveCount(2);
  const popup = page
    .getByRole("menu")
    .and(page.locator(':not([aria-label="Views"])'));
  await popup.getByRole("menuitem", { name: "Map" }).click();
  await expect(trigger).toContainText("Map");
  await menu.getByRole("menuitem", { name: "Grid" }).click();
  await expect(trigger).toContainText("Grid");
  const tabs = await example(page, "tabs");
  await tabs.getByRole("tab", { name: "Today" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.getByRole("tab", { name: "Next" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(tabs.getByRole("tabpanel")).toHaveText("Share feedback");
});

test("modal scroll, dismissal and focus restoration", async ({ page }) => {
  const preview = await example(page, "modal");
  await page
    .locator("header starlight-theme-select select")
    .selectOption("dark");
  const launch = preview.getByRole("button");
  await launch.click();
  const modal = page.getByRole("dialog", { name: "Reading list" });
  await expect(modal).toBeVisible();
  expect(await modal.evaluate((el) => el.closest("main") === null)).toBe(true);
  await page.keyboard.press("Tab");
  expect(
    await modal.evaluate((el) => el.contains(document.activeElement)),
  ).toBe(true);
  await modal.getByText("Chapter 45").scrollIntoViewIfNeeded();
  await expect(modal.getByText("Chapter 45")).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
  await expect(launch).toBeFocused();
  await launch.click();
  await modal.getByRole("button", { name: "Close" }).click();
  await expect(launch).toBeFocused();
});

test("drawer, tooltip, alert and notification", async ({ page }) => {
  const drawer = await example(page, "drawer");
  await drawer.getByRole("button").click();
  await expect(page.getByText("New arrivals only")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer.getByRole("button")).toBeFocused();
  const tip = await example(page, "tooltip");
  await tip.getByRole("button").focus();
  await expect(page.getByRole("tooltip")).toContainText("Keep a local copy");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
  const alert = await example(page, "alert");
  await alert.getByRole("button", { name: "Dismiss" }).click();
  await alert.getByRole("button", { name: "Show alert" }).click();
  await expect(alert.getByRole("alert")).toContainText("Sync complete");
  const snack = await example(page, "snackbar");
  await page.locator(".controls select").nth(2).selectOption("2000");
  await snack.getByRole("button").click();
  await expect(page.getByText("Draft saved")).toBeVisible();
  await expect(page.getByText("Draft saved")).toBeHidden();
});
