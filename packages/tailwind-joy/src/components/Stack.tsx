"use client";
import { Children, cloneElement, forwardRef, isValidElement } from "react";
import type { OverridableComponent } from "@mui/types";
import type { StackProps, StackTypeMap } from "./StackProps.js";
import type { ResponsiveStyleValue } from "../internal/types.js";
import {
  atBreakpoint,
  breakpoints,
  responsive,
  spacing as space,
} from "../internal/responsive.js";
import useSlot from "../internal/useSlot.js";

const margins = {
  row: "0 0 0 var(--tj-stackGap)",
  "row-reverse": "0 var(--tj-stackGap) 0 0",
  column: "var(--tj-stackGap) 0 0",
  "column-reverse": "0 0 var(--tj-stackGap)",
};

const Stack = forwardRef(function Stack(props: StackProps, ref) {
  const {
    children,
    divider,
    direction = "column",
    spacing = 0,
    useFlexGap = false,
    ...other
  } = props;
  // Named breakpoints determine where Joy starts applying the spacing rule.
  // Array values follow the order of those keys when either prop is an object.
  const keys = breakpoints.filter(
    (k) =>
      (typeof spacing === "object" &&
        !Array.isArray(spacing) &&
        spacing[k] != null) ||
      (typeof direction === "object" &&
        !Array.isArray(direction) &&
        direction[k] != null),
  );
  function forSpacing<T extends string | number>(
    value: ResponsiveStyleValue<T>,
  ): ResponsiveStyleValue<T> {
    if (!keys.length) return value;
    return Object.fromEntries(
      keys.map((k, i) => [k, atBreakpoint(value, k, i)]),
    );
  }
  // Joy resolves margin sides from named breakpoints. With only positional
  // directions, an array of multiple directions has no single margin side.
  const noMarginSide =
    Array.isArray(direction) &&
    direction.length > 1 &&
    (typeof spacing !== "object" || Array.isArray(spacing));
  const [Root, rootProps] = useSlot("root", {
    ref,
    elementType: "div",
    className: [
      "tj-Stack-root",
      Boolean(spacing) && (useFlexGap ? "tj-useGap" : "tj-useMargins"),
    ],
    externalForwardedProps: other,
    ownerState: { ...props, direction, spacing, useFlexGap },
    additionalProps: {
      style: {
        ...responsive("stackDirection", direction, "column"),
        ...(spacing &&
          responsive("stackSpace", forSpacing(spacing), "initial", space)),
        ...(spacing &&
          !useFlexGap &&
          responsive("stackMargin", forSpacing(direction), "column", (value) =>
            noMarginSide ? "0px" : margins[value],
          )),
      },
    },
  });
  const content = isValidElement(divider)
    ? Children.toArray(children)
        .filter(Boolean)
        .flatMap((child, index) =>
          index
            ? [cloneElement(divider, { key: `separator-${index}` }), child]
            : [child],
        )
    : children;
  return <Root {...rootProps}>{content}</Root>;
}) as OverridableComponent<StackTypeMap>;

export default Stack;
