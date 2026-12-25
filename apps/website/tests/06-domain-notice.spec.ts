import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const vercel = "https://tailwind-joy.vercel.app";
const pages = "https://tailwind-joy.pages.dev";
const select = "/docs/apis/select/";
const notice = (page: Page) => page.locator("header #domain-notice");

test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

// Exercise real hostnames and origin-scoped storage against the local preview.
test.beforeEach(async ({ context, request, baseURL }) => {
  await context.route("https://**/*", async (route) => {
    const { pathname, search } = new URL(route.request().url());
    const response = await request.get(baseURL + pathname + search);
    await route.fulfill({ response });
  });
});

test.afterEach(async ({ context }) => {
  // Finish any outstanding preview requests before Playwright disposes them.
  await context.unrouteAll({ behavior: "wait" });
});

async function layout(page: Page) {
  return page.evaluate(() => {
    const rect = (selector: string) =>
      document.querySelector(selector)!.getBoundingClientRect();
    return {
      header: rect("header").bottom,
      brand: rect("header .brand").top,
      content: rect("main").top + scrollY,
      menu: rect(".sl-menu-button").top,
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    };
  });
}

test("only the production Vercel host reserves banner space", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto(select);
  const original = await layout(page);
  expect(original.overflow).toBe(0);
  for (const host of [
    pages,
    "https://dev.tailwind-joy.pages.dev",
    "https://tailwind-joy-git-dev.vercel.app",
  ]) {
    await page.goto(host + select);
    await expect(notice(page)).toBeHidden();
    await expect(
      page.getByRole("link", { name: "tailwind-joy.pages.dev" }),
    ).toHaveCount(0);
    expect(await layout(page)).toEqual(original);
  }

  await page.goto(vercel + select);
  const banner = notice(page);
  await expect(banner).toBeVisible();
  const height = await banner.evaluate(
    (el) => el.getBoundingClientRect().height,
  );
  expect(await layout(page)).toEqual({
    ...original,
    header: original.header + height,
    content: original.content + height,
  });
  await banner.getByRole("button").click();
  expect(await layout(page)).toEqual(original);
});

for (const ko of [false, true]) {
  test(
    (ko ? "Korean" : "English") + " notice follows the current prop and query",
    async ({ page }) => {
      if (ko) {
        await page.setViewportSize({ width: 320, height: 720 });
        await page.emulateMedia({ colorScheme: "dark" });
      }
      const path = (ko ? "/ko" : "") + select + "?ref=bookmark&tag=a%20b&tag=c";
      const anchor = "#onListboxOpenChange";
      await page.goto(vercel + path + anchor);
      const banner = notice(page);
      const link = banner.getByRole("link", { name: "tailwind-joy.pages.dev" });
      await expect(banner).toHaveText(
        ko
          ? "문서 사이트 주소가 tailwind-joy.pages.dev로 변경될 예정입니다."
          : "The documentation site is moving to tailwind-joy.pages.dev.",
      );
      await expect(banner.getByRole("button")).toHaveAccessibleName(
        ko ? "주소 변경 안내 닫기" : "Dismiss site move notice",
      );
      await expect(link).toHaveAttribute("href", pages + path + anchor);
      await expect(page.locator(anchor)).toBeInViewport();
      const top = await page
        .locator(anchor)
        .evaluate((el) => el.getBoundingClientRect().top);
      expect(top).toBeGreaterThanOrEqual((await layout(page)).header);
      const { violations } = await new AxeBuilder({ page })
        .include("#domain-notice")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(violations).toEqual([]);
      await page.locator('.prop-index a[href="#onChange"]').click();
      await expect(link).toHaveAttribute("href", pages + path + "#onChange");
      await page.goBack();
      await expect(link).toHaveAttribute("href", pages + path + anchor);
      await link.click();
      await expect(page).toHaveURL(pages + path + anchor);
      await expect(notice(page)).toBeHidden();
      await expect(page.locator(anchor)).toBeInViewport();
    },
  );
}

test("dismissal survives reload and navigation in just this tab", async ({
  page,
  context,
}) => {
  await page.goto(vercel);
  await expect(notice(page)).toBeVisible();
  await page.goto(vercel + "/ko" + select + "#onListboxOpenChange");
  await notice(page).getByRole("button").press("Enter");
  await expect(notice(page)).toBeHidden();
  await expect(page.locator("#onListboxOpenChange")).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(vercel + "/");
  await expect(notice(page)).toBeHidden();
  await page.goForward();
  await page.reload();
  await expect(notice(page)).toBeHidden();
  await page
    .locator("header starlight-lang-select select")
    .selectOption({ label: "English" });
  await expect(page).toHaveURL(vercel + select + "#onListboxOpenChange");
  await expect(notice(page)).toBeHidden();
  await page.locator("header .brand").click();
  await expect(page).toHaveURL(vercel + "/");
  await expect(notice(page)).toBeHidden();

  const tab = await context.newPage();
  await tab.goto(vercel);
  await expect(notice(tab)).toBeVisible();
  await expect(tab.locator("astro-island[ssr]")).toHaveCount(0);
});

test("closing still works if browser storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.goto(vercel + "/ko/");
  await notice(page).getByRole("button").click();
  await expect(notice(page)).toBeHidden();
});

test("the menu and table of contents follow a wrapping notice", async ({
  page,
}) => {
  const path = "/ko/docs/getting-started/usage/";
  await page.goto(vercel + path);
  const banner = notice(page);
  const desktop = await layout(page);
  await page.setViewportSize({ width: 320, height: 720 });
  const toc = page.locator("mobile-starlight-toc");
  const summary = toc.locator("summary");
  await expect(summary).toBeVisible();
  await expect
    .poll(async () => (await layout(page)).header)
    .toBeGreaterThan(desktop.header);
  const mobile = await layout(page);
  expect(mobile.overflow).toBe(0);
  const menu = page.locator(".sl-menu-button");
  const top = await banner.boundingBox();
  expect((await menu.boundingBox())!.y).toBeLessThan(top!.y);
  await menu.click();
  const pane = page.locator("#starlight__sidebar");
  await expect(pane).toBeVisible();
  // Opening the menu hides the page scrollbar and can reflow the notice.
  await expect
    .poll(
      async () => (await pane.boundingBox())!.y - (await layout(page)).header,
    )
    .toBe(0);
  await menu.click();
  await summary.click();
  const section = toc.locator('a[href="#속성과-상태"]');
  await section.click();
  await expect(banner.getByRole("link")).toHaveAttribute(
    "href",
    pages + path + "#" + encodeURIComponent("속성과-상태"),
  );
  await expect(section).toHaveAttribute("aria-current", "true");
  expect(await banner.boundingBox()).toEqual(top);
  const heading = page.locator("#속성과-상태");
  const overlaid = () =>
    heading.evaluate(
      (el) =>
        el.getBoundingClientRect().top <
        document
          .querySelector("mobile-starlight-toc summary")!
          .getBoundingClientRect().bottom,
    );
  expect(await overlaid()).toBe(false);
  await banner.getByRole("button").click();
  expect(await overlaid()).toBe(false);
  await expect(section).toHaveAttribute("aria-current", "true");
});

test("search excludes the notice and opens deep links below it", async ({
  page,
}) => {
  await page.goto(vercel);
  await page.locator("header [data-open-modal]").click();
  const dialog = page.locator("site-search dialog");
  const input = dialog.locator("input").first();
  await input.fill('"The documentation site is moving to"');
  await expect(dialog.locator(".pagefind-ui__message")).toContainText(
    /\b(no|0) results/i,
  );
  await expect(dialog.locator(".pagefind-ui__result")).toHaveCount(0);
  await input.fill("onListboxOpenChange");
  await dialog.locator('a[href$="#onListboxOpenChange"]').first().click();
  await expect(page).toHaveURL(vercel + select + "#onListboxOpenChange");
  await expect(notice(page)).toBeInViewport();
  await expect(page.locator("#onListboxOpenChange")).toBeInViewport();
});

test("the notice stays still during scroll lock and below notifications", async ({
  page,
}) => {
  for (const slug of ["modal", "drawer", "snackbar"]) {
    await page.goto(vercel + "/docs/components/" + slug + "/");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    await page.addStyleTag({
      content: "html::-webkit-scrollbar { width: 15px; }",
    });
    // Opening a modal hides the rest of the page from the accessibility tree.
    const link = notice(page).locator("a");
    await expect(link).toBeVisible();
    const before = await link.boundingBox();
    const launch = page.locator(".preview").getByRole("button");
    if (slug === "snackbar") {
      await page
        .locator(".controls")
        .getByLabel("vertical")
        .selectOption("top");
      await page
        .locator(".controls")
        .getByLabel("horizontal")
        .selectOption("center");
      await launch.click();
      await page.getByRole("button", { name: "Dismiss", exact: true }).click();
      await expect(page.getByText("Draft saved")).toBeHidden();
    } else {
      await launch.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      expect(await link.boundingBox()).toEqual(before);
      await page.keyboard.press("Escape");
      await expect(page.locator(".tj-Modal-root")).toBeHidden();
    }
    expect(await link.boundingBox()).toEqual(before);
  }
});
