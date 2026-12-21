import ts from "typescript";
import type { Controls } from "./controls.ts";

// Run only at build time. Translate literal t() calls and replace the gallery's
// Settings parameter with holes for the controls. No compiler ships to the page.
export function template(source: string, ko: boolean, options: Controls) {
  const file = ts.createSourceFile(
    "example.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
  );
  const edits: [number, number, string][] = [];
  const variables = new Set<string>();
  const compared = new Set<string>();
  const attributes = new Map<ts.JsxExpression, string>();
  const replace = (node: ts.Node, value: string) =>
    edits.push([node.getStart(file), node.end, value]);

  function visit(node: ts.Node) {
    if (ts.isCallExpression(node) && node.expression.getText(file) === "t") {
      const literal = node.arguments[ko ? 1 : 0];
      if (!ts.isStringLiteral(literal))
        throw new Error("Examples must translate string literals");
      const parent = node.parent;
      if (ts.isJsxExpression(parent) && ts.isJsxAttribute(parent.parent)) {
        replace(parent, literal.getText(file));
      } else if (ts.isJsxExpression(parent) && !/[{}<>&]/.test(literal.text)) {
        replace(parent, literal.text);
      } else {
        replace(node, literal.getText(file));
      }
      return;
    }
    if (ts.isIdentifier(node) && Object.hasOwn(options, node.text)) {
      const parent = node.parent;
      if (ts.isBinaryExpression(parent)) compared.add(node.text);
      if (ts.isJsxExpression(parent) && ts.isJsxAttribute(parent.parent)) {
        attributes.set(parent, node.text);
      } else if (
        !ts.isJsxAttribute(parent) &&
        !ts.isPropertyAccessExpression(parent) &&
        !(ts.isPropertyAssignment(parent) && parent.name === node)
      ) {
        variables.add(node.text);
      } else if (
        ts.isPropertyAccessExpression(parent) &&
        parent.expression === node
      ) {
        variables.add(node.text);
      }
    }
    ts.forEachChild(node, visit);
  }

  for (const statement of file.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      statement.importClause?.getText(file).includes("Settings")
    ) {
      replace(statement, "");
    }
    if (
      !ts.isFunctionDeclaration(statement) ||
      statement.name?.text !== "Example" ||
      !statement.body
    )
      continue;
    visit(statement.body);
    // Keep one source of truth for controls also used in JavaScript expressions.
    for (const [attribute, name] of attributes) {
      if (!variables.has(name)) replace(attribute, `@@prop:${name}@@`);
    }
    const declarations = Array.from(variables, (name) => {
      const values = options[name];
      // A literal alone makes comparisons against the other options a type error.
      const type =
        typeof values === "boolean" || !compared.has(name)
          ? ""
          : " as " +
            values
              .map((v) => (v === null ? "undefined" : JSON.stringify(v)))
              .join(" | ");
      return `\n  const ${name} = @@value:${name}@@${type};`;
    }).join("");
    edits.push([
      statement.getStart(file),
      statement.body.getStart(file) + 1,
      "export default function Example() {" + declarations,
    ]);
  }
  for (const [start, end, text] of edits.sort(([a], [b]) => b - a)) {
    source = source.slice(0, start) + text + source.slice(end);
  }
  return source.replace(/\n{3,}/g, "\n\n").trim();
}
