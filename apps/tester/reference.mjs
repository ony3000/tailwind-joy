import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";
import {
  hasReference,
  projects,
  revision,
  source,
} from "./reference-source.mjs";

function requireReference() {
  if (!hasReference()) {
    throw new Error(
      `Joy UI reference ${revision} is missing or invalid. Run pnpm install --frozen-lockfile with lifecycle scripts enabled.`,
    );
  }
}

// Keep the reference and its styling engine isolated from the package build.
export async function bundleReference(options) {
  requireReference();
  const alias = Object.fromEntries(
    projects.map((name) => [
      "@mui/" + name,
      resolve(source, "mui-" + name, name === "types" ? "." : "src"),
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
  requireReference();
  const barrel = readFileSync(resolve(source, "mui-joy/src/index.ts"), "utf8");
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
