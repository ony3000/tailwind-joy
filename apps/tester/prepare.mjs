import { readFile, readdir, writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { compile } from "tailwindcss";
import { bundleReference } from "./reference.mjs";

// The same fixtures are compiled twice. No Joy styles or JS are loaded in
// the page under test. The reference stays free of the app's Preflight.
export default async function prepare() {
  const files = (await readdir("src/cases"))
    .filter((n) => n.endsWith(".tsx"))
    .sort();
  const entry = (original) => ({
    resolveDir: process.cwd(),
    loader: "tsx",
    contents: `
      import { mount } from "./src/render";
      ${files.map((file, i) => `import * as suite${i} from "./src/cases/${file}";`).join("\n")}
      ${original ? 'import { CssVarsProvider } from "@mui/joy/styles";' : ""}
      mount({${files.map((_, i) => "...suite" + i).join(",")}} ${original ? ", CssVarsProvider" : ""});
    `,
  });
  const [reference, candidate, tailwind, styles] = await Promise.all([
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
    readFile(new URL(import.meta.resolve("tailwindcss/index.css")), "utf8"),
    readFile(new URL(import.meta.resolve("tailwind-joy/styles.css")), "utf8"),
  ]);
  const compiler = await compile(tailwind + "\n" + styles);
  await Promise.all([
    writeFile(".cache/joy.js", reference.outputFiles[0].contents),
    writeFile(".cache/tj.js", candidate.outputFiles[0].contents),
    writeFile(
      ".cache/consumer.css",
      compiler.build(["rounded-none", "font-bold", "px-[37px]", "bg-red-500"]),
    ),
  ]);
}
