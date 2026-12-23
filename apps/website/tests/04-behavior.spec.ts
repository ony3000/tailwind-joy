import { expect, test, type Page } from "@playwright/test";

// Exercise scroll locking and modal overflow with real browser scrollbars.
test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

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

test.describe("fixed navigation during scroll lock", () => {
  for (const slug of ["modal", "drawer"]) {
    test(slug, async ({ page }) => {
      const launch = (await example(page, slug)).getByRole("button");
      const controls = page.locator(
        "header .lookup, header .mode, header .lang, .sl-menu-button:visible",
      );
      const positions = () =>
        controls.evaluateAll((els) =>
          els.map((el) => {
            const { left, right } = el.getBoundingClientRect();
            return [left, right];
          }),
        );
      const pageLayout = () =>
        page.evaluate(() => ({
          scrollY,
          padding: [
            ...document.querySelectorAll<HTMLElement>(
              "body, .page > header, .page > nav.sidebar",
            ),
          ].map((el) => el.style.paddingRight),
        }));
      for (const [width, scrollbar] of [
        [1366, 15],
        [1920, 17],
        [1366, 0],
        [390, 15],
        [390, 0],
      ]) {
        await page.setViewportSize({ width, height: 700 });
        const style = await page.addStyleTag({
          content: scrollbar
            ? `html::-webkit-scrollbar { width: ${scrollbar}px; }`
            : "html { scrollbar-width: none; }",
        });
        await expect
          .poll(() =>
            page.evaluate(
              () => innerWidth - document.documentElement.clientWidth,
            ),
          )
          .toBe(scrollbar);
        await page.evaluate(() =>
          window.scrollTo({ top: 100, behavior: "instant" }),
        );
        const before = await positions();
        const layout = await pageLayout();
        expect(before).toHaveLength(width < 800 ? 4 : 3);
        for (let i = 0; i < 2; i++) {
          await launch.click();
          await expect(page.getByRole("dialog")).toBeVisible();
          await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
          expect(await positions()).toEqual(before);
          await page.keyboard.press("Escape");
          // Wait for the drawer backdrop to finish its exit before clicking again.
          await expect(page.locator(".tj-Modal-root")).toBeHidden();
          await expect(launch).toBeFocused();
          await expect(page.locator("body")).not.toHaveCSS(
            "overflow",
            "hidden",
          );
          expect(await positions()).toEqual(before);
          expect(await pageLayout()).toEqual(layout);
        }
        await style.evaluate((el) => el.parentNode?.removeChild(el));
      }
    });
  }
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

test("modal overflow fits the viewport and centers short content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 700 });
  const launch = (await example(page, "modal")).getByRole("button");
  const dialog = page.getByRole("dialog", { name: "Reading list" });
  const overflow = page.locator(".tj-ModalOverflow-root");
  await launch.click();
  await overflow.evaluate((el) => (el.scrollTop = el.scrollHeight));
  await expect(overflow).toBeInViewport({ ratio: 1 });
  const bottom = await dialog.evaluate(
    (el) => el.getBoundingClientRect().bottom,
  );
  const padding = await overflow.evaluate((el) =>
    parseFloat(getComputedStyle(el).paddingBottom),
  );
  expect(page.viewportSize()!.height - bottom).toBeCloseTo(padding, 0);
  const done = dialog.getByRole("button", { name: "Done" });
  await expect(done).toBeInViewport({ ratio: 1 });
  await done.click();
  await expect(launch).toBeFocused();

  await page.locator(".controls").getByLabel("longContent").uncheck();
  await launch.click();
  const box = await dialog.boundingBox();
  expect(box!.y + box!.height / 2).toBeCloseTo(
    page.viewportSize()!.height / 2,
    0,
  );
  await page.keyboard.press("Escape");
  await expect(launch).toBeFocused();
});

for (const theme of ["light", "dark"]) {
  test(`snackbar stays above navigation in ${theme} mode`, async ({ page }) => {
    const preview = await example(page, "snackbar");
    await page
      .locator("header starlight-theme-select select")
      .selectOption(theme);
    const controls = page.locator(".controls");
    const notification = page.getByText("Draft saved");
    for (const vertical of ["top", "bottom"]) {
      await controls.getByLabel("vertical").selectOption(vertical);
      for (const horizontal of ["left", "center", "right"]) {
        await controls.getByLabel("horizontal").selectOption(horizontal);
        await preview.getByRole("button").click();
        await expect(notification).toBeVisible();
        const placement = await notification.evaluate(async (el) => {
          await Promise.all(el.getAnimations().map((a) => a.finished));
          const { left, right, top, bottom } = el.getBoundingClientRect();
          const gap = document.documentElement.clientWidth - right;
          // Hit-test both the header and the part overlapping the sidebar.
          const aboveNavigation = [top + 8, bottom - 4].every((y) =>
            el.contains(document.elementFromPoint(left + 16, y)),
          );
          return {
            vertical: top < innerHeight - bottom ? "top" : "bottom",
            horizontal:
              Math.abs(left - gap) < 1
                ? "center"
                : left < gap
                  ? "left"
                  : "right",
            aboveNavigation,
          };
        });
        expect(placement).toEqual({
          vertical,
          horizontal,
          aboveNavigation: true,
        });
        await notification.getByRole("button", { name: "Dismiss" }).click();
        await expect(notification).toHaveClass(/tj-exiting/);
        await expect(notification).toHaveCount(0);
      }
    }
  });
}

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
  await page.setViewportSize({ width: 320, height: 720 });
  const snack = await example(page, "snackbar");
  const controls = page.locator(".controls");
  await controls.getByLabel("vertical").selectOption("top");
  await controls.getByLabel("horizontal").selectOption("left");
  await controls.getByLabel("autoHideDuration").selectOption("2000");
  await snack.getByRole("button").click();
  await expect(page.getByText("Draft saved")).toBeInViewport({ ratio: 1 });
  await expect(page.getByText("Draft saved")).toBeHidden();
});
