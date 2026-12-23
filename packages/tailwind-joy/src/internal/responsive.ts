"use client";
import { createContext, useContext } from "react";
import type { Breakpoint, ResponsiveStyleValue } from "./types.js";
import { defaultBreakpoints } from "./breakpointDefaults.js";

// A null entry is the unnamed base slot when no key starts at zero.
export type BreakpointOrder = readonly (Breakpoint | null)[];
export const BreakpointContext = createContext<BreakpointOrder>(
  Object.keys(defaultBreakpoints) as Breakpoint[],
);

export function useBreakpoints() {
  return useContext(BreakpointContext);
}

export function spacing(value: number | string) {
  return typeof value === "number"
    ? `calc(var(--joy-spacing) * ${value})`
    : value;
}

// Static values need only one custom property. Responsive values clear that
// property on this element so a static parent cannot override a nested layout.
// Media queries choose the active breakpoint without a client-side resize hook.
export function responsive<T extends string | number | boolean>(
  breakpoints: BreakpointOrder,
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
    result[`${base}-${i}`] = format(current);
  }
  return result;
}

export function atBreakpoint<T extends string | number | boolean>(
  value: ResponsiveStyleValue<T> | undefined,
  key: Breakpoint | null,
  index: number,
) {
  if (Array.isArray(value)) return value[index];
  if (value == null || typeof value !== "object") return value;
  return key != null && Object.hasOwn(value, key) ? value[key] : undefined;
}
