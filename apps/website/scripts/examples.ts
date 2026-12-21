import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";
import { guides, topics } from "../src/catalog.ts";
import {
  controls,
  initialValues,
  type Controls,
} from "../src/playground/controls.ts";
import { template } from "../src/playground/template.ts";
import { exampleSource } from "../src/playground/source.ts";

const samples = new Map<string, string>();
const add = (file: string, source: string) =>
  samples.set(resolve(".astro", file + ".tsx"), source);
const read = (path: string) => readFileSync(path, "utf8");
for (const [name, controlsForExample] of Object.entries(controls)) {
  const options: Controls = controlsForExample;
  const example = read("src/examples/" + name + ".tsx");
  const topic = topics.find((topic) => topic.components[0] === name)!;
  for (const child of topic.components) {
    assert.match(
      example,
      new RegExp(`\\b${child}\\b`),
      `${name} must use ${child}`,
    );
  }
  for (const ko of [false, true]) {
    const source = template(example, ko, options);
    const id = (ko ? "ko-" : "en-") + name;
    const defaults = initialValues(options);
    const first = exampleSource(source, defaults);
    assert.doesNotMatch(first, /@@|Settings<|\bt\("|from "\.\.?\//);
    add(id, first);
    for (const [prop, choices] of Object.entries(options)) {
      const others =
        typeof choices === "boolean" ? [!choices] : choices.slice(1);
      others.forEach((value, index) => {
        const code = exampleSource(source, { ...defaults, [prop]: value });
        assert.notEqual(
          code,
          first,
          `${id} ${prop} has no effect on the example`,
        );
        add(`${id}-${prop}-${index}`, code);
      });
    }
  }
}

// Also check the current-version TSX fences in the consumer guides.
for (const lang of ["en", "ko"]) {
  for (const guide of guides) {
    const extension = ["overview", "installation"].includes(guide)
      ? "mdx"
      : "md";
    const source = read(
      `src/content/docs/${lang === "ko" ? "ko/" : ""}docs/getting-started/${guide}.${extension}`,
    );
    const blocks = [...source.matchAll(/```tsx[^\n]*\n([\s\S]*?)```/g)];
    for (const [i, [, code]] of blocks.entries()) {
      if (guide === "migration" && code.includes("tailwind-joy/utils"))
        continue;
      // The custom App needs generated declarations. The installed Vite app
      // in test:consumer compiles it with the documented CLI and stylesheet.
      if (guide === "styling" && code.includes('"./generated/tailwind-joy.js"'))
        continue;
      add(`${lang}-${guide}-${i}`, code);
    }
  }
}

// Type-check in memory so no generated TSX is indexed, committed or shipped.
const options: ts.CompilerOptions = {
  jsx: ts.JsxEmit.ReactJSX,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ESNext,
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  types: ["react", "react-dom"],
};
const host = ts.createCompilerHost(options);
const getSourceFile = host.getSourceFile;
host.getSourceFile = (file, target, ...args) => {
  const code = samples.get(file);
  return code === undefined
    ? getSourceFile(file, target, ...args)
    : ts.createSourceFile(file, code, target);
};
const program = ts.createProgram([...samples.keys()], options, host);
const diagnostics = ts.getPreEmitDiagnostics(program);
if (diagnostics.length) {
  console.error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics.slice(0, 15), host),
  );
  throw new Error(`${diagnostics.length} errors in copyable examples`);
}
console.log(
  `Type-checked ${samples.size} examples including both languages and every control value.`,
);
