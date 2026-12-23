import { strict as assert } from "node:assert";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as library from "tailwind-joy";
import ts from "typescript";
import { components, topics } from "../src/catalog.ts";
import { controls } from "../src/playground/controls.ts";
import { descriptions } from "../src/reference/components.ts";
import { properties, overrides } from "../src/reference/properties.ts";

assert.deepEqual(
  components,
  Object.keys(library).sort(),
  "Each public component needs exactly one demo",
);
assert.equal(components.length, 79);
assert.equal(topics.length, 41);
assert.deepEqual(
  Object.keys(controls).sort(),
  topics.map(({ components }) => components[0]).sort(),
);

// Read declarations reached from the same public entry point as the demo app.
const entry = fileURLToPath(import.meta.resolve("tailwind-joy")).replace(
  /\.js$/,
  ".d.ts",
);
const program = ts.createProgram([entry], {
  module: ts.ModuleKind.NodeNext,
  target: ts.ScriptTarget.ESNext,
  strict: true,
  skipLibCheck: true,
});
const checker = program.getTypeChecker();
const module = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!;
const symbols = new Map(
  checker.getExportsOfModule(module).map((symbol) => [symbol.name, symbol]),
);
const breakpoints = checker.getDeclaredTypeOfSymbol(symbols.get("Breakpoint")!);
const breakpointKeys = checker.typeToString(
  breakpoints,
  undefined,
  ts.TypeFormatFlags.InTypeAlias | ts.TypeFormatFlags.NoTruncation,
);
const getDefault = (symbol: ts.Symbol) => {
  const tag = symbol
    .getJsDocTags(checker)
    .find(({ name }) => name === "default");
  return ts
    .displayPartsToString(tag?.text)
    .replace(/^'(.*)'$/, "$1")
    .trim();
};

function describe(name: string) {
  const props = symbols.get(name + "Props")!;
  const declaration = props.declarations![0];
  const typeMap = symbols.get(name + "TypeMap");
  let own: ts.Type;
  if (typeMap) {
    const map = checker.getDeclaredTypeOfSymbol(typeMap);
    own = checker.getTypeOfSymbolAtLocation(
      map.getProperty("props")!,
      declaration,
    );
  } else if (
    name === "Autocomplete" &&
    ts.isInterfaceDeclaration(declaration)
  ) {
    own = checker.getTypeAtLocation(declaration.heritageClauses![0].types[0]);
  } else {
    own = checker.getDeclaredTypeOfSymbol(props);
  }

  const slotSymbol = own.getProperty("slots");
  const slots = slotSymbol
    ? checker
        .getNonNullableType(
          checker.getTypeOfSymbolAtLocation(slotSymbol, declaration),
        )
        .getProperties()
        .map((symbol) => ({ name: symbol.name, element: getDefault(symbol) }))
    : [];
  const declared = checker.getDeclaredTypeOfSymbol(props);
  // Autocomplete also declares type and onKeyDown directly on the public interface.
  const direct = ts.isInterfaceDeclaration(declaration)
    ? declared
        .getProperties()
        .filter((symbol) =>
          symbol.declarations?.some((d) => d.parent === declaration),
        )
    : [];
  const members = new Map(
    [...own.getProperties(), ...direct].map((symbol) => [symbol.name, symbol]),
  );
  const properties = [...members.values()]
    .filter((symbol) => {
      if (["slots", "slotProps", "component"].includes(symbol.name))
        return false;
      // Menu's Popper and MenuItem's ListItemButton extend all HTML attributes.
      // Preserve explicitly picked events on Input, Textarea and other fields.
      if (name !== "Menu" && name !== "MenuItem") return true;
      return symbol.declarations?.some(
        (d) => !d.getSourceFile().fileName.includes("@types/react"),
      );
    })
    .map((symbol) => {
      const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
      const optional = Boolean(symbol.flags & ts.SymbolFlags.Optional);
      const text = checker
        .typeToString(type, declaration, ts.TypeFormatFlags.NoTruncation)
        .replace(/import\("[^"]+"\)\./g, "")
        .replace(/OverridableStringUnion<(.*?), \w+Overrides>/g, "$1")
        .replace(
          /\bColorPaletteProp\b/g,
          '"primary" | "neutral" | "danger" | "success" | "warning"',
        )
        .replace(/\bVariantProp\b/g, '"solid" | "soft" | "outlined" | "plain"')
        .replace(/\bGridSpacing\b/g, "number | string")
        .replace(
          /\bGridDirection\b/g,
          '"row" | "row-reverse" | "column" | "column-reverse"',
        )
        .replace(/\bGridSize\b/g, '"auto" | "grow" | number | false')
        .replace(/\bGridOffset\b/g, '"auto" | number')
        .replace(/\bGridWrap\b/g, '"nowrap" | "wrap" | "wrap-reverse"')
        .replace(/\bDialogWidth\b/g, "Breakpoint | number | string")
        .replace(/\bBreakpoint\b/g, breakpointKeys)
        .replace(
          /\bBadgeOrigin\b/g,
          '{ vertical: "top" | "bottom", horizontal: "left" | "right" }',
        )
        .replace(
          /\bSnackbarOrigin\b/g,
          '{ vertical: "top" | "bottom", horizontal: "left" | "center" | "right" }',
        )
        .replace(
          /\bSnackbarCloseReason\b/g,
          '"timeout" | "clickaway" | "escapeKeyDown"',
        )
        .replace(/\bMark\[\]/g, "{ value: number, label?: React.ReactNode }[]");
      return {
        name: symbol.name,
        type: optional ? text.replace(/ \| undefined$/, "") : text,
        required: !optional,
        default: getDefault(symbol).replace(/\s+/g, " "),
      };
    });
  assert.ok(
    slots.every((slot) => slot.element),
    "Missing slot default for " + name,
  );
  const args =
    ts.isTypeAliasDeclaration(declaration) ||
    ts.isInterfaceDeclaration(declaration)
      ? (declaration.typeParameters
          ?.filter((p) => !p.default)
          .map((p) => p.name.text) ?? [])
      : [];
  const propsName =
    props.name + (args.length ? "<" + args.join(", ") + ">" : "");
  return { properties, slots, polymorphic: Boolean(typeMap), propsName };
}
const api = Object.fromEntries(
  components.map((name) => [name, describe(name)]),
);
assert.deepEqual(Object.keys(descriptions).sort(), components);
for (const [name, component] of Object.entries(api)) {
  const keys = new Set(component.properties.map((prop) => prop.name));
  for (const prop of keys) {
    const text = overrides[name + "." + prop] ?? properties[prop];
    assert.ok(
      text?.en && text.ko,
      "Missing translation for " + name + "." + prop,
    );
  }
  if (name === "Autocomplete")
    assert.ok(keys.has("type") && keys.has("onKeyDown"));
}
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/api.json", JSON.stringify(api, null, 2) + "\n");
console.log(
  `Documenting ${components.length} components in ${topics.length} examples`,
);
