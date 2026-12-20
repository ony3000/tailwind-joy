import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  renameSync,
  mkdtempSync,
  readFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";

export const revision = "f26f8aa4381493c58d296e5ce997343b064985a7";
const projects = [
  "joy",
  "base",
  "utils",
  "system",
  "private-theming",
  "styled-engine",
  "types",
];
const source = resolve(".cache", revision);

function prepareReference() {
  if (existsSync(source)) return;
  const repo = resolve(process.env.MATERIAL_UI_DIR ?? "../../../material-ui");
  const packages = projects.map((name) => "packages/mui-" + name);
  let archive;
  try {
    archive = execFileSync(
      "git",
      ["-C", repo, "archive", revision, ...packages],
      {
        maxBuffer: 32 * 1024 * 1024,
      },
    );
  } catch (cause) {
    throw new Error(
      `Set MATERIAL_UI_DIR to a material-ui checkout containing ${revision}. Tried ${repo}`,
      { cause },
    );
  }
  mkdirSync(".cache", { recursive: true });
  const temp = mkdtempSync(resolve(".cache", "reference-"));
  execFileSync("tar", ["-xf", "-", "-C", temp], { input: archive });
  renameSync(temp, source);
}

// The reference checkout stays read-only. Do not resolve its workspace links
// against installed copies or let its styling engine enter the package build.
export async function bundleReference(options) {
  prepareReference();
  const alias = Object.fromEntries(
    projects.map((name) => [
      "@mui/" + name,
      resolve(source, "packages/mui-" + name, name === "types" ? "." : "src"),
    ]),
  );
  alias["tailwind-joy"] = alias["tailwind-joy/components"] = alias["@mui/joy"];
  return build({
    // The historical checkout uses regular imports for type-only modules.
    tsconfigRaw: { compilerOptions: { verbatimModuleSyntax: false } },
    bundle: true,
    write: false,
    jsx: "automatic",
    loader: { ".js": "jsx" },
    alias,
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.MUI_VERSION": '"7.0.0-rc.0"',
      "process.env.MUI_MAJOR_VERSION": '"7"',
      "process.env.MUI_MINOR_VERSION": '"0"',
      "process.env.MUI_PATCH_VERSION": '"0"',
      "process.env.MUI_PRERELEASE": '"rc.0"',
    },
    ...options,
  });
}

export function referenceNames() {
  prepareReference();
  const barrel = readFileSync(
    resolve(source, "packages/mui-joy/src/index.ts"),
    "utf8",
  );
  const excluded = new Set([
    "CssBaseline",
    "ScopedCssBaseline",
    "GlobalStyles",
    "TextField",
  ]);
  const names = Array.from(
    barrel.matchAll(/default as ([A-Z]\w+)/g),
    (m) => m[1],
  )
    .filter((name) => !excluded.has(name))
    .sort();
  if (new Set(names).size !== 79)
    throw new Error("Unexpected Joy component inventory");
  return names;
}
