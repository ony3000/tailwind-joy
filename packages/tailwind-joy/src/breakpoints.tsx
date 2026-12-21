"use client";
import type { ReactNode } from "react";
import type { defaultBreakpoints } from "./internal/breakpointDefaults.js";
import {
  BreakpointContext,
  type BreakpointOrder,
} from "./internal/responsive.js";

// The generated declaration replaces the entire key set, including deletions.
export interface BreakpointConfig {}
export type Breakpoint = BreakpointConfig extends {
  keys: infer K extends string;
}
  ? K
  : keyof typeof defaultBreakpoints;

/** Bind the app's key order once, outside the render path. */
export function createBreakpointProvider(order: BreakpointOrder) {
  return function BreakpointProvider({ children }: { children?: ReactNode }) {
    return (
      <BreakpointContext.Provider value={order}>
        {children}
      </BreakpointContext.Provider>
    );
  };
}
