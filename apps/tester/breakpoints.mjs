import assert from "node:assert/strict";
import { cp, readFile } from "node:fs/promises";
import { join } from "node:path";
import { expect } from "@playwright/test";
import { verifyCli, verifyCompletions } from "./breakpoint-cli.mjs";

export async function verifyBreakpoints({ app, browser, run, buildApp }) {
  // Replace only the fixture in the temporary installation. The declarations,
  // CLI and both React entries must resolve from the packed package.
  await cp("consumer/custom", app, { recursive: true });
  run("exec", "tailwind-joy", "sync", "--input", "app.css");
  await buildApp();
  verifyCompletions(app);

  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.setContent(await readFile(join(app, "server.html"), "utf8"));
  await page.addStyleTag({ path: join(app, "styles.css") });
  const at = (selector) => page.locator(selector);
  const child = await at("#child").elementHandle();
  const slots = JSON.stringify([
    [8, null, null, 10, null, null, null],
    [1, null, 3, null, null, null, null],
  ]);
  await expect(at("#child")).toHaveAttribute("data-slots", slots);
  const merged = JSON.stringify([
    [8, null, null, 10, null, null, null],
    [1, null, null, 2, 3, null, null],
  ]);
  await expect(at("#app output")).toHaveText(merged);
  await page.addScriptTag({ path: join(app, "client.js") });
  await expect(at("html")).toHaveAttribute("data-hydrated", "true");
  await expect(at("#other output")).toHaveText(
    JSON.stringify([
      [8, null, 10, null, null, null],
      [1, null, 2, 3, null, null],
    ]),
  );
  await expect(at("#app output")).toHaveText(merged);
  assert(await child.evaluate((node) => node.isConnected));
  await expect(at("#child")).toHaveAttribute("data-slots", slots);

  // Compare the real Tailwind utility with props before, at and after each
  // changed threshold. Old md and deleted xl must not leave rules behind.
  for (const width of [
    639, 640, 703, 704, 768, 895, 896, 1024, 1280, 1536, 1919, 1920, 2100,
  ]) {
    await page.setViewportSize({ width, height: 700 });
    const sm = width >= 640,
      tablet = width >= 704,
      md = width >= 896,
      wide = width >= 1920;
    const direction = wide ? "row-reverse" : md ? "row" : "column";
    await expect(at("#utility")).toHaveCSS("flex-direction", direction);
    await expect(at("#stack")).toHaveCSS("flex-direction", direction);
    await expect(at("#stack span + span")).toHaveCSS(
      "margin",
      wide
        ? "0px 24px 0px 0px"
        : md
          ? "0px 0px 0px 24px"
          : tablet
            ? "16px 0px 0px"
            : "8px 0px 0px",
    );
    await expect(at("#mixed span + span")).toHaveCSS(
      "margin",
      md ? "24px 0px 0px" : tablet ? "8px 0px 0px" : "0px 0px 0px 8px",
    );
    await expect(at("#gap")).toHaveCSS("gap", sm ? "16px" : "8px");
    await expect(at("#buttons")).toHaveCSS(
      "gap",
      wide ? "8px" : tablet ? "16px" : "0px",
    );
    await expect(at("#toggle")).toHaveCSS(
      "gap",
      md ? "24px" : sm ? "8px" : "0px",
    );
    await expect(at("#skeleton")).toHaveCSS(
      "width",
      wide ? "220px" : tablet ? "160px" : "120px",
    );
    await expect(at("#skeleton")).toHaveCSS(
      "height",
      md ? "20px" : tablet ? "16px" : sm ? "12px" : "8px",
    );
    const fixed =
      [640, 704, 896, 1024, 1536, 1920]
        .filter((value) => value <= width)
        .at(-1) ?? width;
    await expect(at("#fixed")).toHaveCSS("width", fixed + "px");
    await expect(at("#fixed")).toHaveCSS("padding-left", sm ? "24px" : "16px");
    await expect(at("#limited")).toHaveCSS(
      "width",
      Math.min(fixed, 704) + "px",
    );
    await expect(at("#wide")).toHaveCSS("width", Math.min(width, 1920) + "px");
    await expect(at("#parent")).toHaveCSS(
      "flex-direction",
      wide ? "row-reverse" : "row",
    );
    await expect(at("#parent")).toHaveCSS("row-gap", md ? "16px" : "8px");
    const columnGap = wide ? 24 : tablet ? 16 : 0;
    for (const id of ["#child", "#grandchild"]) {
      await expect(at(id)).toHaveCSS("column-gap", columnGap + "px");
      await expect(at(id)).toHaveCSS("row-gap", tablet ? "24px" : "8px");
    }
    const childWidth = wide ? 388 : 800;
    await expect(at("#child")).toHaveCSS("width", childWidth + "px");
    const column = (childWidth + columnGap) / (md ? 10 : 8);
    const actual = await at("#grandchild").boundingBox();
    expect(actual.width).toBeCloseTo(column * 4 - columnGap, 1);
    await expect(at("#grandchild")).toHaveCSS(
      "margin-left",
      tablet && !md ? "102px" : "0px",
    );
    await expect(at("#history")).toHaveCSS("flex-shrink", "0");
    await expect(at("#history")).toHaveCSS(
      "flex-grow",
      tablet && !md ? "1" : "0",
    );
    await expect(at("#history")).toHaveCSS(
      "max-width",
      tablet ? "100%" : "none",
    );
  }
  await expect(at("#dialog")).toHaveCSS("min-width", "704px");
  await expect(at("#dialog")).toHaveCSS("max-width", "896px");
  await expect(at("#raw")).toHaveCSS("min-width", "280px");
  await expect(at("#raw")).toHaveCSS("max-width", "640px");

  // No named zero, sm or lg after a full reset.
  await cp("consumer/reset", app, { recursive: true });
  run("exec", "tailwind-joy", "sync", "--input", "app.css");
  await buildApp();
  await page.goto("about:blank");
  await page.setContent(await readFile(join(app, "server.html"), "utf8"));
  await page.addStyleTag({ path: join(app, "styles.css") });
  await page.addScriptTag({ path: join(app, "client.js") });
  await expect(at("html")).toHaveAttribute("data-hydrated", "true");
  for (const [width, array, object] of [
    [479, "row", "column"],
    [480, "column", "row"],
    [703, "column", "row"],
    [704, "row-reverse", "column-reverse"],
  ]) {
    await page.setViewportSize({ width, height: 600 });
    await expect(at("#array")).toHaveCSS("flex-direction", array);
    await expect(at("#object")).toHaveCSS("flex-direction", object);
  }
  await page.setViewportSize({ width: 1700, height: 600 });
  await expect(at("#fluid")).toHaveCSS("padding-left", "16px");
  await expect(at("#fluid")).toHaveCSS("max-width", "none");
  await expect(at("#desktop")).toHaveCSS("max-width", "1440px");
  assert.deepEqual(errors, []);
  await page.close();
  await verifyCli(app);
  console.log(
    "Verified seven responsive components across default and custom breakpoints.",
  );
}
