import type { Values } from "./controls.ts";

export function exampleSource(template: string, values: Values) {
  return template.replace(/@@(prop|value):(\w+)@@/g, (_, kind, key) => {
    const value = values[key];
    if (value === null) return kind === "prop" ? "{undefined}" : "undefined";
    const literal = JSON.stringify(value);
    return kind === "prop" && typeof value !== "string"
      ? `{${literal}}`
      : literal;
  });
}
