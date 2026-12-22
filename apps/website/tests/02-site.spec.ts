import { test, expect, type Locator } from "@playwright/test";
import { readFileSync } from "node:fs";
import { languages, prefix } from "../src/catalog";

const joyGuide = "/docs/getting-started/migration-from-joy-ui/";
const releaseGuide = "/docs/getting-started/migration/";
const joyTitles = { en: "Migration from Joy UI", ko: "Joy UI에서 이전" };
const releaseTitles = { en: "Migration from 0.7.0", ko: "0.7.0에서 이전" };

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

  test(
    lang + " migration links distinguish Joy UI from Tailwind Joy 0.7.0",
    async ({ page }) => {
      if (ko) await page.setViewportSize({ width: 320, height: 720 });
      const joyLink = (scope: Locator) =>
        scope.getByRole("link", { name: joyTitles[lang], exact: true });
      const releaseLink = (scope: Locator) =>
        scope.getByRole("link", { name: releaseTitles[lang], exact: true });
      const other = ko ? "en" : "ko";
      const switchLanguage = async (guide: string, title: string) => {
        await page
          .locator("header starlight-lang-select select")
          .selectOption({ label: ko ? "English" : "한국어" });
        await expect(page).toHaveURL(prefix(other) + guide);
        await expect(page.locator("main h1")).toHaveText(title);
      };
      const content = page.locator("main .sl-markdown-content");
      const home = page.locator(".home-links");
      await page.goto(base + "/");
      await expect(releaseLink(home)).toHaveAttribute(
        "href",
        base + releaseGuide,
      );
      await joyLink(home).click();
      await expect(page).toHaveURL(base + joyGuide);
      await expect(page.locator("main h1")).toHaveText(joyTitles[lang]);
      await expect(
        content.getByRole("heading", {
          name: ko ? "일괄 이전" : "Migrate all at once",
        }),
      ).toBeVisible();
      await expect(
        content.getByRole("heading", {
          name: ko ? "단계적 이전" : "Migrate in stages",
        }),
      ).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(page.viewportSize()!.width);

      await releaseLink(content).click();
      await expect(page).toHaveURL(base + releaseGuide);
      await expect(page.locator("main h1")).toHaveText(releaseTitles[lang]);
      await expect(joyLink(content)).toHaveAttribute("href", base + joyGuide);
      await switchLanguage(releaseGuide, releaseTitles[other]);

      await page.goto(base + "/docs/getting-started/overview/");
      await expect(joyLink(content)).toHaveAttribute("href", base + joyGuide);
      await expect(releaseLink(content)).toHaveAttribute(
        "href",
        base + releaseGuide,
      );

      const sidebar = page.locator("nav.sidebar");
      if (ko) await sidebar.locator(".sl-menu-button").click();
      await expect(releaseLink(sidebar)).toHaveAttribute(
        "href",
        base + releaseGuide,
      );
      await joyLink(sidebar).click();
      await expect(page).toHaveURL(base + joyGuide);
      await switchLanguage(joyGuide, joyTitles[other]);
    },
  );

  test(lang + " full-text search stays in this language", async ({ page }) => {
    await page.goto(base + "/");
    await page.locator("header [data-open-modal]").click();
    const dialog = page.locator("site-search dialog");
    const input = dialog.locator("input").first();
    const queries = [
      ["Checkbox", "/docs/components/checkbox/"],
      ...(ko ? [["체크박스", "/docs/apis/checkbox/"]] : []),
      [releaseTitles[lang], releaseGuide],
      [ko ? "다크 모드" : "dark mode", "/docs/getting-started/theming/"],
      [joyTitles[lang], joyGuide],
      ["iconClass", releaseGuide],
      ["onListboxOpenChange", "/docs/apis/select/#onListboxOpenChange"],
    ];
    for (const [query, target] of queries) {
      await input.fill(query);
      const result = dialog.locator('a[href="' + base + target + '"]').first();
      await expect(result, query).toBeVisible();
      if (query === joyTitles[lang] || query === releaseTitles[lang])
        await expect(result).toContainText(query);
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
