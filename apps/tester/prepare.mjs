import { readFile, readdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";
import { compile } from "@tailwindcss/node";
import { bundleReference } from "./reference.mjs";

// The same fixtures are compiled twice. No Joy styles or JS are loaded in
// the page under test. The reference starts without the app's Preflight.
export default async function prepare() {
  execFileSync(
    "pnpm",
    [
      "exec",
      "tailwind-joy",
      "sync",
      "--input",
      "joy-theme.css",
      "--out-dir",
      ".cache/joy-theme",
    ],
    { stdio: "inherit" },
  );
  const files = (await readdir("src/cases"))
    .filter((n) => n.endsWith(".tsx"))
    .sort();
  const entry = (original) => ({
    resolveDir: process.cwd(),
    loader: "tsx",
    contents: `
      import { mount } from "./src/render";
      ${files.map((file, i) => `import * as suite${i} from "./src/cases/${file}";`).join("\n")}
      ${original ? 'import { CssVarsProvider } from "@mui/joy/styles";' : 'import { BreakpointProvider } from "./.cache/joy-theme/tailwind-joy.js";'}
      mount({${files.map((_, i) => "...suite" + i).join(",")}}, ${original ? "CssVarsProvider" : "undefined, BreakpointProvider"});
    `,
  });
  const [reference, candidate, styles] = await Promise.all([
    bundleReference({ stdin: entry(true) }),
    build({
      bundle: true,
      jsx: "automatic",
      write: false,
      stdin: entry(false),
      define: {
        "process.env.NODE_ENV": process.env.TJ_DEV
          ? '"development"'
          : '"production"',
      },
    }),
    readFile("joy-theme.css", "utf8"),
  ]);
  const compiler = await compile(styles, {
    base: process.cwd(),
    onDependency() {},
  });
  await Promise.all([
    writeFile(".cache/joy.js", reference.outputFiles[0].contents),
    writeFile(".cache/tj.js", candidate.outputFiles[0].contents),
    writeFile(
      ".cache/consumer.css",
      compiler.build(["rounded-none", "font-bold", "px-[37px]", "bg-red-500"]),
    ),
  ]);
}
