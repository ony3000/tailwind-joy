import { test, expect } from "@playwright/test";
import { demoPath, languages, prefix, topics } from "../src/catalog";

for (const lang of languages) {
  const ko = lang === "ko";
  test.describe(lang, () => {
    if (ko)
      test.use({ viewport: { width: 320, height: 720 }, colorScheme: "dark" });
    for (const {
      components: [name],
    } of topics) {
      test(name, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (msg) => {
          if (msg.type() === "error") errors.push(msg.text());
        });
        // Isolate clipboard writes across parallel tests.
        await page.addInitScript(() => {
          Object.defineProperty(navigator.clipboard, "writeText", {
            value: async (text: string) =>
              (document.body.dataset.copied = text),
          });
        });
        await page.goto(prefix(lang) + demoPath(name));
        const panel = page.locator(".playground");
        await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
        await expect(panel.locator(".preview > :first-child")).toBeVisible();
        await expect(panel.locator(".preview")).not.toHaveText(
          ko ? "불러오는 중…" : "Loading…",
        );
        const show = panel.getByRole("button", {
          name: ko ? "코드 보기" : "Show code",
        });
        await show.click();
        const code = panel.locator("pre");
        await expect(code).toContainText("export default function Example()");
        await expect(code.locator(".token").first()).toBeVisible();
        const initial = await code.textContent();
        const select = panel.locator(".controls select").first();
        await select.selectOption({ index: 1 });
        await expect(code).not.toHaveText(initial!);
        const copy = panel.getByRole("button", {
          name: ko ? "복사" : "Copy",
          exact: true,
        });
        await copy.click();
        await expect(
          panel.getByText(ko ? "복사됨" : "Copied", { exact: true }),
        ).toBeVisible();
        const clipboard = await page.evaluate(
          () => document.body.dataset.copied,
        );
        expect(clipboard?.trim()).toEqual((await code.textContent())?.trim());
        if (name === "Snackbar") expect(clipboard).toContain("createPortal(");
        const reset = panel.getByRole("button", {
          name: ko ? "예제 초기화" : "Reset example",
        });
        const layout = async () => {
          const overflow = await panel
            .locator(".preview")
            .evaluate((el) =>
              Math.max(
                el.scrollWidth - el.clientWidth,
                document.documentElement.scrollWidth -
                  document.documentElement.clientWidth,
              ),
            );
          expect(overflow).toBeLessThanOrEqual(1);
        };
        await layout();
        await reset.click();
        await expect(code).toHaveText(initial!);
        await layout();

        // Vary one setting at a time, including the checkbox controls.
        const fields = await panel.locator(".controls select").all();
        for (const [index, field] of fields.entries()) {
          const count = await field.locator("option").count();
          for (let option = index === 0 ? 2 : 1; option < count; option++) {
            await field.selectOption({ index: option });
            await expect(code).not.toHaveText(initial!);
            await layout();
          }
          await field.selectOption({ index: 0 });
          await expect(code).toHaveText(initial!);
        }
        for (const toggle of await panel.locator(".controls input").all()) {
          await toggle.click();
          await expect(code).not.toHaveText(initial!);
          await layout();
          await reset.click();
          await expect(code).toHaveText(initial!);
        }
        expect(errors).toEqual([]);
      });
    }
  });
}
