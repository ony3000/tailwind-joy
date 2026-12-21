import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { languages, prefix } from "../src/catalog";

for (const lang of languages) {
  const ko = lang === "ko";
  const base = prefix(lang);

  test(lang + " homepage, guide and child lookup", async ({ page }) => {
    if (ko) await page.setViewportSize({ width: 320, height: 730 });
    await page.goto(base + "/");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    const stage = page.locator(".stage");
    await stage.getByText("soft", { exact: true }).click();
    await expect(stage.locator(".stage-code")).toContainText('variant="soft"');
    await stage.getByRole("button").click();
    await expect(stage.getByRole("button")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page
      .locator("header starlight-theme-select select")
      .selectOption("dark");
    await expect(page.locator("html")).toHaveAttribute(
      "data-joy-color-scheme",
      "dark",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(page.viewportSize()!.width);
    await page.locator(".preferences").getByRole("switch").click();
    await expect(
      page.locator(".preferences").getByRole("combobox"),
    ).toBeDisabled();
    await page.locator(".calls a").first().click();
    await expect(page).toHaveURL(base + "/docs/getting-started/installation/");
    await expect(page.locator("main")).toContainText("pnpm add tailwind-joy");
    await expect(page.locator("main")).not.toContainText("0.7.0");
    const sample = page.locator(".guide-example");
    await sample.getByRole("checkbox").check();
    await expect(sample.getByRole("button")).toBeEnabled();
    await page.locator("header .brand").click();
    await page.locator(".calls a").last().click();
    await expect(page).toHaveURL(base + "/docs/components/");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    await expect(page.locator(".directory-entry")).toHaveCount(41);
    await page.locator(".directory input").fill("FormHelperText");
    await expect(page.locator(".directory-entry")).toHaveCount(1);
    await page.locator(".directory-entry").click();
    await expect(page).toHaveURL(base + "/docs/components/form-control/");
    await page.locator("main a[href$='/apis/form-helper-text/']").click();
    await expect(page).toHaveURL(base + "/docs/apis/form-helper-text/");
    await page.reload();
    await expect(page.locator("main h1")).toHaveText("FormHelperText API");
    await page.goto(base + "/docs/apis/");
    await expect(page.locator(".directory-entry")).toHaveCount(79);
  });

  test(lang + " full-text search stays in this language", async ({ page }) => {
    await page.goto(base + "/");
    await page.locator("header [data-open-modal]").click();
    const dialog = page.locator("site-search dialog");
    const input = dialog.locator("input").first();
    const queries = [
      ["Checkbox", "/docs/components/checkbox/"],
      ...(ko ? [["체크박스", "/docs/apis/checkbox/"]] : []),
      [ko ? "다크 모드" : "dark mode", "/docs/getting-started/theming/"],
      ["iconClass", "/docs/getting-started/migration/"],
      ["onListboxOpenChange", "/docs/apis/select/#onListboxOpenChange"],
    ];
    for (const [query, target] of queries) {
      await input.fill(query);
      const result = dialog.locator('a[href="' + base + target + '"]').first();
      await expect(result, query).toBeVisible();
      const links = await dialog
        .locator("a")
        .evaluateAll((items) => items.map((a) => a.getAttribute("href")));
      for (const link of links)
        expect(link?.startsWith("/ko/"), query).toBe(ko);
    }
    await dialog.locator('a[href$="#onListboxOpenChange"]').first().click();
    await expect(page).toHaveURL(
      base + "/docs/apis/select/#onListboxOpenChange",
    );
    await expect(page.locator("#onListboxOpenChange")).toBeInViewport();
    await page
      .locator("header starlight-lang-select select")
      .selectOption({ label: ko ? "English" : "한국어" });
    await expect(page).toHaveURL(
      (ko ? "" : "/ko") + "/docs/apis/select/#onListboxOpenChange",
    );
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      ko ? "en" : "ko",
    );
  });
}

test("switch languages at a prop on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const target = "/docs/apis/select/#onListboxOpenChange";
  await page.goto("/ko" + target);
  const language = page.locator("header starlight-lang-select select");
  await expect(language).toBeVisible();
  await language.selectOption({ label: "English" });
  await expect(page).toHaveURL(target);
  await expect(page.locator("#onListboxOpenChange")).toBeInViewport();
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page.getByRole("link", { name: "All examples" }).click();
  await expect(page).toHaveURL("/docs/components/");
});

test("old sitemap paths and retired icon helpers", async ({
  page,
  request,
}) => {
  const legacy = readFileSync("tests/legacy-urls.txt", "utf8")
    .trim()
    .split("\n");
  for (const path of legacy) {
    if (/icon-(adapter|class)$/.test(path)) {
      await page.goto(path);
      await expect(page).toHaveURL("/docs/getting-started/migration/#icons");
      await expect(page.locator("main")).toContainText("iconClass");
    } else {
      const response = await request.get(path);
      expect(response.ok(), path).toBe(true);
      expect(new URL(response.url()).pathname.replace(/\/$/, "")).toBe(path);
    }
  }
});
