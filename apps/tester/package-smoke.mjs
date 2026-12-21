import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtemp,
  cp,
  readFile,
  readdir,
  writeFile,
  rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium, expect } from "@playwright/test";
import { build } from "esbuild";
import { referenceNames } from "./reference.mjs";
import { verifyBreakpoints } from "./breakpoints.mjs";

const app = await mkdtemp(join(tmpdir(), "tailwind-joy-consumer-"));
const names = referenceNames();
const pkg = resolve("../../packages/tailwind-joy");
const file = (name) => join(app, name);
const run = (...args) =>
  execFileSync("pnpm", args, { cwd: app, stdio: "inherit" });

try {
  const { devDependencies: versions } = JSON.parse(
    await readFile("package.json", "utf8"),
  );
  execFileSync("pnpm", ["pack", "--pack-destination", app], { cwd: pkg });
  const archive = (await readdir(app)).find((name) => name.endsWith(".tgz"));
  assert(archive, "No package tarball found");
  await cp("consumer", app, { recursive: true });
  const dependencies = Object.fromEntries(
    [
      "react",
      "react-dom",
      "@types/node",
      "@types/react",
      "@types/react-dom",
      "tailwindcss",
      "typescript",
    ].map((name) => [name, versions[name]]),
  );
  dependencies["@tailwindcss/cli"] = versions.tailwindcss;
  dependencies["tailwind-joy"] = "file:" + archive;
  await writeFile(
    file("package.json"),
    JSON.stringify({ private: true, type: "module", dependencies }),
  );
  run(
    "install",
    "--prefer-offline",
    "--ignore-scripts",
    "--no-frozen-lockfile",
  );
  const installed = file("node_modules/tailwind-joy");
  const metadata = JSON.parse(
    await readFile(join(installed, "package.json"), "utf8"),
  );
  assert.deepEqual(Object.keys(metadata.exports).sort(), [
    ".",
    "./base.css",
    "./breakpoints",
    "./components",
    "./styles.css",
  ]);
  assert.doesNotMatch(
    JSON.stringify(metadata.dependencies),
    /@emotion|@mui\/(?:joy|base|system|styled-engine)|styled-components/,
  );
  const css = await readFile(join(installed, "dist/styles.css"), "utf8");
  assert.doesNotMatch(
    css,
    /@apply|@font-face|@import|preflight|font-family:\s*(?!\s*inherit\b)[^\s]/i,
  );
  const entries = await readdir(installed, { recursive: true });
  assert(!entries.some((n) => /\.(?:woff2?|ttf|otf|tsx)$|^src\//.test(n)));
  for (const asset of [
    "LICENSE",
    "NOTICE.md",
    "dist/index.js",
    "dist/index.d.ts",
    "dist/styles.css",
    "dist/base.css",
    "dist/cli/index.js",
    "dist/breakpoints.js",
    "dist/breakpoints.d.ts",
  ])
    assert(entries.includes(asset), asset);

  const types = names.map((n) => n + "Props").join(", ");
  await writeFile(
    file("all-props.ts"),
    `export type {${types}} from 'tailwind-joy';\nexport type {${names.map((n) => n + "Props as Legacy" + n + "Props").join(", ")}} from 'tailwind-joy/components';`,
  );
  await buildApp();
  const browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setContent(await readFile(file("server.html"), "utf8"));
    await expect(
      page.getByRole("checkbox", { name: "Disabled" }),
    ).toBeDisabled();
    await expect(page.getByText("Terms")).toBeVisible();
    const button = await page
      .getByRole("button", { name: "Save" })
      .elementHandle();
    await page.addStyleTag({ path: file("styles.css") });
    await page.addScriptTag({ path: file("client.js") });
    await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
    assert(
      await button.evaluate((el) => el.isConnected),
      "React replaced server markup during hydration",
    );
    const input = page.getByRole("textbox", { name: /Contact/ });
    await expect(input).toHaveValue("Sample");
    await expect(input).toHaveAttribute("required", "");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription(
      "Missing contact information",
    );
    await expect(input).toHaveCSS("font-weight", "700");
    await page.getByRole("tab", { name: "Details" }).click();
    await expect(page.getByRole("tabpanel")).toHaveText("Second");
    const save = page.getByRole("button", { name: "Save" });
    const label = page.getByText("Terms");
    await expect(save).toHaveCSS("border-radius", "0px");
    await expect(save).toHaveCSS("padding-left", "37px");
    await expect(save).toHaveCSS("font-family", '"Courier New", monospace');
    await expect(save).toHaveCSS("background-color", "rgb(115, 70, 204)");
    await expect(page.getByTestId("square")).toHaveCSS(
      "background-color",
      "rgb(115, 70, 204)",
    );
    await expect(label).toHaveCSS("font-weight", "700");
    await expect(
      page.getByRole("checkbox", { name: "Disabled" }),
    ).toBeDisabled();
    await expect(page.getByRole("link", { name: "Continue" })).toHaveAttribute(
      "href",
      "#next",
    );
    await page.getByRole("checkbox", { name: "Terms" }).click();
    await expect(label).toHaveCSS("font-weight", "400");
    await expect(
      page.getByRole("checkbox", { name: "Terms" }),
    ).not.toBeChecked();
    const before = await label.evaluate((el) => getComputedStyle(el).color);
    await page
      .locator("html")
      .evaluate((el) => (el.dataset.joyColorScheme = "dark"));
    await expect(label).not.toHaveCSS("color", before);
    await expect(save).toHaveCSS("background-color", "rgb(115, 70, 204)");
    await page.locator("html").evaluate((el) => {
      delete el.dataset.joyColorScheme;
      el.classList.add("dark");
    });
    await expect(label).not.toHaveCSS("color", before);
    for (const [width, direction] of [
      [767, "column"],
      [768, "row"],
      [1535, "row"],
      [1536, "row-reverse"],
    ]) {
      await page.setViewportSize({ width, height: 600 });
      await expect(page.locator("#default-stack")).toHaveCSS(
        "flex-direction",
        direction,
      );
    }
    assert.deepEqual(errors, []);
    await page.close();
    await verifyBreakpoints({ app, browser, run, buildApp });
    console.log(
      "Verified",
      names.length,
      "packed exports, declarations, SSR, hydration, React context, Tailwind utilities and theme overrides.",
    );
  } finally {
    await browser.close();
  }
} finally {
  await rm(app, { recursive: true, force: true });
}

async function buildApp() {
  run("exec", "tsc", "--project", "tsconfig.json");
  await build({
    absWorkingDir: app,
    entryPoints: ["server.tsx"],
    platform: "node",
    format: "esm",
    packages: "external",
    bundle: true,
    jsx: "automatic",
    outfile: "server.mjs",
  });
  execFileSync(process.execPath, ["server.mjs", JSON.stringify(names)], {
    cwd: app,
    stdio: "inherit",
  });

  run("exec", "tailwindcss", "-i", "app.css", "-o", "styles.css", "--minify");
  const bundle = await build({
    absWorkingDir: app,
    entryPoints: ["client.tsx"],
    outfile: "client.js",
    bundle: true,
    minify: true,
    jsx: "automatic",
    metafile: true,
  });
  assert.doesNotMatch(
    Object.keys(bundle.metafile.inputs).join("\n"),
    /@emotion|@mui\/(?:joy|base|system|styled-engine)|styled-components/,
  );
}
