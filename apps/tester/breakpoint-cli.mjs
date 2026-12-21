import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, writeFile, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import { expect } from "@playwright/test";
import ts from "typescript";

// Type acceptance alone cannot tell whether string props retain completions.
export function verifyCompletions(app) {
  const file = join(app, "editor.tsx");
  const source = [
    'import { Stack, ModalDialog } from "tailwind-joy";',
    'import { Container } from "tailwind-joy/components";',
    '<Stack direction={{ "": "row" }} />;',
    '<Container maxWidth="" />;',
    '<ModalDialog minWidth="" maxWidth="" />;',
  ].join("\n");
  const service = ts.createLanguageService({
    ...ts.sys,
    getCurrentDirectory: () => app,
    getScriptFileNames: () => [file, join(app, "generated/tailwind-joy.d.ts")],
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getCompilationSettings: () => ({
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.NodeNext,
      target: ts.ScriptTarget.ES2022,
      strict: true,
    }),
    getScriptVersion: () => "1",
    getScriptSnapshot(path) {
      const text = path === file ? source : ts.sys.readFile(path);
      if (text !== undefined) return ts.ScriptSnapshot.fromString(text);
    },
  });
  try {
    for (const match of source.matchAll(/""/g)) {
      const completions = service.getCompletionsAtPosition(
        file,
        match.index + 1,
        {},
      );
      assert.deepEqual(completions?.entries.map((e) => e.name).sort(), [
        "2xl",
        "3xl",
        "lg",
        "md",
        "sm",
        "tablet",
        "xs",
      ]);
    }
  } finally {
    service.dispose();
  }
}

export async function verifyCli(app) {
  const input = join(app, "app.css");
  const theme = join(app, "theme.css");
  const output = (ext) => join(app, "generated/tailwind-joy." + ext);
  const cli = [
    "node_modules/tailwind-joy/bin/tailwind-joy.js",
    "sync",
    "-i",
    "app.css",
  ];
  const run = (...args) =>
    execFileSync(process.execPath, [...cli, ...args], {
      cwd: app,
      stdio: "pipe",
    });
  const existing = join(app, "tailwind-joy.js");
  await writeFile(existing, "// App code");
  assert.throws(() => run("--out-dir", "."), /Refusing to overwrite/);
  assert.equal(await readFile(existing, "utf8"), "// App code");
  await assert.rejects(stat(join(app, "tailwind-joy.css")), { code: "ENOENT" });
  const modified = () =>
    Promise.all(
      ["css", "js", "d.ts"].map(
        async (ext) => (await stat(output(ext))).mtimeMs,
      ),
    );
  const before = await modified();
  run();
  assert.deepEqual(await modified(), before);
  for (const [value, reason] of [
    ["900px", /Mixed breakpoint units/],
    ["48rem", /Duplicate breakpoint widths/],
    ["var(--size)", /sortable CSS length/],
    ["0", /Duplicate breakpoint widths/],
    ["-5rem", /sortable CSS length/],
  ]) {
    await writeFile(theme, "@theme { --breakpoint-example: " + value + "; }");
    assert.throws(run, reason);
    assert.deepEqual(await modified(), before);
  }

  await writeFile(theme, "@theme { --breakpoint-*: initial; }");
  run();
  assert.match(await readFile(output("d.ts"), "utf8"), /keys: never;/);
  // With no named breakpoint, arrays still have a base entry. Record<never, T>
  // alone would allow arbitrary keys because it evaluates to an empty object.
  await writeFile(
    join(app, "empty.tsx"),
    `
    import { Stack, Container } from "tailwind-joy";
    import { Grid } from "tailwind-joy/components";
    <Stack direction={["row"]} />;
    // @ts-expect-error No keys remain.
    <Stack direction={{ xs: "row" }} />;
    // @ts-expect-error No keys remain.
    <Grid columns={{ typo: 3 }} />;
    // @ts-expect-error No keys remain.
    <Container maxWidth="lg" />;
  `,
  );
  execFileSync(
    process.execPath,
    [
      "node_modules/typescript/bin/tsc",
      "--noEmit",
      "--strict",
      "--target",
      "ES2022",
      "--module",
      "NodeNext",
      "--jsx",
      "react-jsx",
      "empty.tsx",
      "generated/tailwind-joy.d.ts",
    ],
    { cwd: app, stdio: "inherit" },
  );

  const watcher = spawn(process.execPath, [...cli, "--watch"], { cwd: app });
  let log = "";
  watcher.stdout.on("data", (data) => (log += data));
  watcher.stderr.on("data", (data) => (log += data));
  try {
    await expect.poll(() => log).toContain("Generated");
    await writeFile(theme, "@theme { --breakpoint-tablet: 48rem; }");
    await expect.poll(() => log).toContain("Duplicate breakpoint widths");
    assert.match(await readFile(output("d.ts"), "utf8"), /keys: never;/);
    await writeFile(theme, '@import "./new.css";');
    await expect.poll(() => log).toContain("new.css");
    const added = join(app, "new.css");
    await writeFile(
      added,
      `
      @theme {
        --color-tailwind-joy-prefix-probe: 1;
        --breakpoint-3xl: 120rem /* wide screens */;
      }
      :root { --breakpoint-ordinary: 66rem; }
    `,
    );
    await expect
      .poll(() => readFile(output("d.ts"), "utf8"))
      .toContain('"3xl"');
    assert.doesNotMatch(await readFile(output("d.ts"), "utf8"), /ordinary/);
    log = "";
    await unlink(added);
    await expect.poll(() => log).toContain("ENOENT");
    await writeFile(added, "@theme { --breakpoint-tablet: 44rem; }");
    await expect
      .poll(() => readFile(output("js"), "utf8"))
      .toContain('"tablet"');
    await writeFile(
      input,
      '@import "tailwindcss" prefix(tw); @theme { --breakpoint-wide: 100rem; }',
    );
    await expect
      .poll(() => readFile(output("d.ts"), "utf8"))
      .toContain('"wide"');
    assert.doesNotMatch(await readFile(output("js"), "utf8"), /tablet|3xl/);
  } finally {
    if (watcher.exitCode === null && watcher.signalCode === null) {
      const exit = once(watcher, "exit");
      watcher.kill();
      await exit;
    }
  }
  console.log(
    "Verified CSS imports, validation, resets, watch recovery and editor completions.",
  );
}
