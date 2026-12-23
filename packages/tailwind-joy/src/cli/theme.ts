import { compileAst } from "@tailwindcss/node";
import { randomUUID } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defaultBreakpoints } from "../internal/breakpointDefaults.js";
import type { Screen } from "./styles.js";

const baseCss = fileURLToPath(new URL("../base.css", import.meta.url));
// In-memory only. Avoid reserving a theme name in the consumer's CSS.
const marker = "tailwind-joy-" + randomUUID();

function declaration(property: string, value: string) {
  return { kind: "declaration" as const, property, value, important: false };
}

// Ask Tailwind to resolve the import graph, cascade, prefix and namespace
// resets. Only this in-memory build forces unused theme tokens to be emitted.
export async function readScreens(
  input: string,
  outputCss: string,
  dependencies: Set<string>,
) {
  const compiler = await compileAst(
    [
      {
        kind: "at-rule",
        name: "@theme",
        params: "default static",
        nodes: Object.entries(defaultBreakpoints).map(([key, value]) =>
          declaration("--breakpoint-" + key, value),
        ),
      },
      {
        kind: "at-rule",
        name: "@import",
        params: '"@tailwind-joy/input" theme(static)',
        nodes: [],
      },
      {
        kind: "at-rule",
        name: "@theme",
        params: "static",
        nodes: [declaration("--" + marker, "1")],
      },
    ],
    {
      base: dirname(input),
      onDependency(path) {
        if (path !== baseCss) dependencies.add(path);
      },
      async customCssResolver(id, base) {
        if (id === "@tailwind-joy/input") return input;
        const path = resolve(base, id);
        // The generated sheet doesn't exist yet on a clean checkout. Ignore
        // its responsive rules on subsequent runs, too.
        if (path === outputCss) return baseCss;
        if (id.startsWith(".") && id.endsWith(".css")) {
          dependencies.add(path);
          return path;
        }
      },
    },
  );

  const root = compiler
    .build([])
    .find((node) => node.kind === "rule" && node.selector === ":root, :host");
  if (root?.kind !== "rule")
    throw new Error("Tailwind did not emit the theme.");
  const properties = new Map<string, string>();
  for (const node of root.nodes) {
    if (node.kind === "declaration" && node.value != null)
      properties.set(node.property, node.value);
  }
  // prefix(tw) changes both --<marker> and --breakpoint-* to --tw-*.
  const probe = Array.from(properties.keys()).find((key) =>
    key.endsWith("-" + marker),
  );
  if (!probe) throw new Error("Could not identify the Tailwind theme prefix.");
  const prefix = probe.slice(0, -marker.length) + "breakpoint-";
  const values = new Map<string, string>();
  for (const [property, value] of properties) {
    if (property.startsWith(prefix))
      values.set(property.slice(prefix.length), value);
  }
  return sortScreens(values);
}

function sortScreens(values: Map<string, string>): Screen[] {
  const lengths = new Map<number, Screen>();
  let first: { unit: string; token: string } | undefined;
  for (const [name, raw] of values) {
    // Tailwind preserves comments in custom property values.
    const width = raw.replace(/\/\*[\s\S]*?\*\//g, " ").trim();
    const match =
      /^(\d+(?:\.\d+)?|\.\d+)(px|rem|em|ex|ch|cap|ic|lh|rex|rch|rcap|ric|rlh|cm|mm|q|in|pc|pt|[sld]?v(?:w|h|i|b|min|max))?$/i.exec(
        width,
      );
    const length = Number(match?.[1]);
    const suffix = match?.[2]?.toLowerCase();
    const token = "--breakpoint-" + name + ": " + width;
    if (!name || !Number.isFinite(length) || (length > 0 && !suffix)) {
      throw new Error(
        token + " must be a non-negative, sortable CSS length such as 48rem.",
      );
    }
    if (length > 0 && suffix) {
      if (first && first.unit !== suffix) {
        throw new Error(
          `Mixed breakpoint units in ${first.token} and ${token}. Use one unit for all positive widths.`,
        );
      }
      first ??= { unit: suffix, token };
    }
    const previous = lengths.get(length);
    if (previous) {
      throw new Error(
        `Duplicate breakpoint widths in --breakpoint-${previous.name}: ${previous.width} and ${token}. Give each key a distinct width.`,
      );
    }
    lengths.set(length, { name, width: length ? width : "0px" });
  }
  if (!lengths.has(0)) lengths.set(0, { name: null, width: "0px" });
  return [...lengths.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, screen]) => screen);
}
