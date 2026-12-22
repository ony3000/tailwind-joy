import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of [
  "/",
  "/ko/",
  "/docs/getting-started/installation/",
  "/docs/getting-started/migration-from-joy-ui/",
  "/ko/docs/getting-started/migration-from-joy-ui/",
  "/ko/docs/apis/select/",
  "/docs/components/checkbox/",
  "/ko/docs/components/modal/",
  "/docs/components/toggle-button-group/",
  "/docs/components/select/",
  "/docs/components/list/",
  "/docs/components/sheet/",
  "/docs/components/table/",
  "/ko/docs/getting-started/slots/",
  "/ko/docs/apis/autocomplete/",
]) {
  test("accessibility " + path, async ({ page }) => {
    if (path.startsWith("/ko/")) {
      await page.setViewportSize({ width: 320, height: 720 });
      await page.emulateMedia({ colorScheme: "dark" });
    }
    await page.goto(path);
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    if (path.includes("/components/")) {
      await expect(
        page.locator(".preview > :not([role=status])").first(),
      ).toBeVisible();
    }
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const issues = result.violations.map((violation) => ({
      rule: violation.id,
      targets: violation.nodes.slice(0, 4).map((node) => node.target),
    }));
    expect(issues).toEqual([]);
  });
}
