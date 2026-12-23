// Exercise the documented install path outside the workspace, with no source aliases.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium, expect, type Page } from "@playwright/test";
import { controls, initialValues } from "../src/playground/controls.ts";
import { template } from "../src/playground/template.ts";
import { exampleSource } from "../src/playground/source.ts";

const app = mkdtempSync(join(tmpdir(), "joy-guide-"));
const read = (path: string) => readFileSync(path, "utf8");
const write = (path: string, text: string) =>
  writeFileSync(join(app, path), text);
const run = (...args: string[]) =>
  execFileSync("pnpm", args, { cwd: app, stdio: "inherit" });
const guide = read("src/content/docs/docs/getting-started/installation.mdx");
function block(file: string, source = guide) {
  const fence = "```";
  const code = source.split(fence).find((block) => block.startsWith(file));
  if (!code) throw new Error("Missing guide example for " + file);
  return code.slice(code.indexOf("\n") + 1);
}
async function checkApp(verify: (page: Page) => Promise<void>) {
  run(
    "exec",
    "tsc",
    "--noEmit",
    "--strict",
    "--skipLibCheck",
    "--target",
    "esnext",
    "--moduleResolution",
    "bundler",
    "--module",
    "esnext",
    "--jsx",
    "react-jsx",
    "main.tsx",
  );
  run("exec", "vite", "build");
  const { preview } = await import(
    createRequire(join(app, "package.json")).resolve("vite")
  );
  const server = await preview({
    root: app,
    preview: { host: "127.0.0.1", port: 0 },
  });
  try {
    const browser = await chromium.launch({
      channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    });
    try {
      const page = await browser.newPage();
      page.setDefaultTimeout(5000);
      await page.goto(server.resolvedUrls.local[0]);
      await verify(page);
    } finally {
      await browser.close();
    }
  } finally {
    await server.close();
  }
}

try {
  execFileSync("pnpm", [
    "--filter",
    "tailwind-joy",
    "pack",
    "--pack-destination",
    app,
  ]);
  const archive = readdirSync(app).find((file) => file.endsWith(".tgz"));
  if (!archive) throw new Error("Missing package archive");
  const { dependencies, devDependencies } = JSON.parse(read("package.json"));
  write(
    "package.json",
    JSON.stringify({
      private: true,
      type: "module",
      dependencies: {
        "tailwind-joy": "file:" + archive,
        react: dependencies.react,
        "react-dom": dependencies["react-dom"],
        tailwindcss: dependencies.tailwindcss,
        "@tailwindcss/vite": dependencies["@tailwindcss/vite"],
        vite: "8.4.5",
        "@vitejs/plugin-react": "6.3.1",
        "@types/react": devDependencies["@types/react"],
        "@types/react-dom": devDependencies["@types/react-dom"],
        typescript: devDependencies.typescript,
      },
    }),
  );
  run(
    "install",
    "--prefer-offline",
    "--ignore-scripts",
    "--no-frozen-lockfile",
  );
  write(
    "index.html",
    '<div id="root"></div><script type="module" src="/main.tsx"></script>',
  );
  write("vite.config.ts", block('ts title="vite.config.ts"'));
  write("index.css", block('css title="src/index.css"'));
  write("First.tsx", read("src/guide/FirstEn.tsx"));
  write("FirstKo.tsx", read("src/guide/FirstKo.tsx"));
  const samples = {
    Button: { variant: "soft", size: "lg" },
    Checkbox: { color: "success", size: "lg" },
    Select: { multiple: true },
    Snackbar: { vertical: "top", horizontal: "left" },
  };
  for (const name of Object.keys(samples) as (keyof typeof samples)[]) {
    const source = read(`src/examples/${name}.tsx`);
    const options = controls[name];
    write(
      name + ".tsx",
      exampleSource(template(source, false, options), {
        ...initialValues(options),
        ...samples[name],
      }),
    );
  }
  write(
    "main.tsx",
    `
    import { createRoot } from "react-dom/client";
    import First from "./First";
    import FirstKo from "./FirstKo";
    import Button from "./Button";
    import Checkbox from "./Checkbox";
    import Select from "./Select";
    import Snackbar from "./Snackbar";
    import "./index.css";
    createRoot(document.getElementById("root")!).render(
      <><First /><FirstKo /><Button /><Checkbox /><Select /><Snackbar /></>
    );
  `,
  );
  await checkApp(async (page) => {
    for (const [label, button] of [
      ["I agree to the terms", "Reset agreement"],
      ["약관에 동의합니다", "동의 초기화"],
    ]) {
      const reset = page.getByRole("button", { name: button });
      await expect(reset).toBeDisabled();
      await page.getByRole("checkbox", { name: label }).check();
      await expect(reset).toBeEnabled();
      await expect(reset).toHaveCSS("border-radius", "12px");
      await reset.click();
      await expect(reset).toBeDisabled();
    }
    await page.getByRole("button", { name: "Add (0)" }).click();
    await expect(page.getByRole("button", { name: "Add (1)" })).toBeVisible();
    await expect(
      page.getByRole("checkbox", { name: "Send me updates" }),
    ).toBeChecked();
    const choices = page.getByRole("combobox");
    await choices.click();
    await page.getByRole("option", { name: "Monday" }).click();
    await page.getByRole("option", { name: "Wednesday" }).click();
    await expect(choices).toContainText("Monday, Wednesday");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();

    await page.getByRole("button", { name: "Show notification" }).click();
    const notice = page.getByText("Draft saved");
    await expect(notice).toBeVisible();
    assert(await notice.evaluate((el) => el.parentElement === document.body));
    await notice.getByRole("button", { name: "Dismiss" }).click();
    await expect(notice).toHaveCount(0);
    console.log(
      "Installed the archive and exercised both guides and four copied examples.",
    );
  });

  // Use the actual translated files, including the field labels and CSS.
  write(
    "main.tsx",
    `
    import { createRoot } from "react-dom/client";
    import WeeklySummary from "./WeeklySummary";
    import Delivery from "./Delivery";
    import "./index.css";
    createRoot(document.getElementById("root")!).render(
      <form><WeeklySummary /><Delivery /></form>
    );
  `,
  );
  for (const [locale, label, field, first, last] of [
    ["", "Weekly summary", "Delivery time", "Morning", "Evening"],
    ["ko/", "주간 요약", "발송 시간", "오전", "오후"],
  ]) {
    const migration = read(
      `src/content/docs/${locale}docs/getting-started/migration-from-joy-ui.md`,
    );
    write("index.css", block('css title="src/index.css"', migration));
    for (const name of ["WeeklySummary", "Delivery"]) {
      write(name + ".tsx", block(`tsx title="src/${name}.tsx"`, migration));
    }
    await checkApp(async (page) => {
      const checkbox = page.getByRole("checkbox", { name: label });
      const caption = page.getByText(label, { exact: true });
      await expect(caption.locator("..")).toHaveCSS("padding", "16px");
      await expect(caption).toHaveCSS("font-weight", "400");
      await checkbox.press("Space");
      await expect(checkbox).toBeChecked();
      await expect(caption).toHaveCSS("font-weight", "700");

      const control = page.getByRole("combobox", { name: field });
      await expect(control).toHaveText(first);
      await control.press("ArrowDown");
      await expect(page.getByRole("option", { name: last })).toBeVisible();
      await page.keyboard.press("End");
      await page.keyboard.press("Enter");
      await expect(control).toHaveText(last);
      await expect(control).toBeFocused();
      const submitted = await page
        .locator("form")
        .evaluate((form: HTMLFormElement) =>
          new FormData(form).get("delivery"),
        );
      assert.equal(submitted, "evening");
    });
  }
  console.log("Verified both Joy UI migration guides in the installed app.");

  const styling = (locale: string) =>
    read("src/content/docs/" + locale + "docs/getting-started/styling.md");
  function sharedExample(fence: string) {
    const code = block(fence, styling(""));
    assert.equal(block(fence, styling("ko/")), code);
    return code;
  }
  mkdirSync(join(app, "src"));
  write("src/index.css", sharedExample('css title="src/index.css"'));
  write("src/App.tsx", sharedExample('tsx title="src/App.tsx"'));
  const command = sharedExample("sh\npnpm exec tailwind-joy").trim().split(" ");
  assert.equal(command.shift(), "pnpm");
  run(...command);
  write(
    "main.tsx",
    `
    import { createRoot } from "react-dom/client";
    import App from "./src/App";
    import "./src/index.css";
    createRoot(document.getElementById("root")!).render(<App />);
  `,
  );
  await checkApp(async (page) => {
    const stack = page.getByRole("button", { name: "PDF" }).locator("..");
    await page.setViewportSize({ width: 1919, height: 720 });
    await expect(stack).toHaveCSS("flex-direction", "column");
    await page.setViewportSize({ width: 1920, height: 720 });
    await expect(stack).toHaveCSS("flex-direction", "row");
    console.log("Verified the 3xl breakpoint from both styling guides.");
  });
} finally {
  rmSync(app, { recursive: true, force: true });
}
