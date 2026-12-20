import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { compile } from "tailwindcss";

const source = new URL("../src/styles/", import.meta.url);
const css = (file) => readFile(new URL(file, source), "utf8");
const files = (await readdir(source)).filter(
  (file) =>
    file.endsWith(".css") && !["theme.css", "variants.css"].includes(file),
);

// Keep all defaults below utility classes. Compile @apply without importing
// Tailwind's Preflight, scanning consumer code, or emitting unused utilities.
const compiler = await compile(`
  @layer theme, base, components, utilities;
  @layer theme { ${await css("theme.css")} }
  /* Preflight hides [hidden] with !important. AccordionDetails still needs
     its zero-height grid to animate closed and restore the previous tab order. */
  @layer base {
    .tj-AccordionDetails-root[hidden] { display: grid !important; }
  }
  @layer components {
    ${await css("variants.css")}
    ${(await Promise.all(files.sort().map(css))).join("\n")}
  }
`);
await mkdir(new URL("../dist/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../dist/styles.css", import.meta.url),
  compiler.build([]),
);
