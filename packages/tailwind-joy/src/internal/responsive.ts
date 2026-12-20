import type { ResponsiveStyleValue } from "./types.js";

export const breakpoints = ["xs", "sm", "md", "lg", "xl"] as const;

export function spacing(value: number | string) {
  return typeof value === "number"
    ? `calc(var(--joy-spacing) * ${value})`
    : value;
}

// Static values need only one custom property. Responsive values clear that
// property on this element so a static parent cannot override a nested layout.
// Media queries choose the active breakpoint without a client-side resize hook.
export function responsive<T extends string | number | boolean>(
  property: string,
  input: ResponsiveStyleValue<T> | undefined,
  initial: T,
  format: (value: T) => string | number = String,
) {
  const base = `--tj-${property}`;
  if (input == null || typeof input !== "object")
    return { [base]: format(input ?? initial) };
  const result: Record<string, string | number> = { [base]: "initial" };
  let current = initial;
  for (const [i, key] of breakpoints.entries()) {
    const value = atBreakpoint(input, key, i);
    // A false Grid size skips the breakpoint, just like a null array entry.
    if (value != null && value !== false) current = value;
    result[`${base}-${key}`] = format(current);
  }
  return result;
}

export function atBreakpoint<T extends string | number | boolean>(
  value: ResponsiveStyleValue<T> | undefined,
  key: (typeof breakpoints)[number],
  index: number,
) {
  return Array.isArray(value)
    ? value[index]
    : typeof value === "object"
      ? value[key]
      : value;
}
