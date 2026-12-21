"use client";
import { Children, cloneElement, forwardRef, isValidElement } from "react";
import type { OverridableComponent } from "@mui/types";
import type { StackProps, StackTypeMap } from "./StackProps.js";
import {
  useBreakpoints,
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
  const breakpoints = useBreakpoints();
  // Preserve Joy's start point for a constant gap. An array always follows
  // the full order, even when the other prop only names a subset of keys.
  let gap = spacing;
  if (
    typeof spacing !== "object" &&
    typeof direction === "object" &&
    !Array.isArray(direction)
  ) {
    const first = breakpoints.findIndex(
      (key) => key !== null && direction[key] != null,
    );
    if (first > 0)
      gap = breakpoints.map((_, i) => (i === first ? spacing : null));
  }
  // Joy has no single margin side for purely positional directions.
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
        ...responsive(breakpoints, "stackDirection", direction, "column"),
        ...(spacing &&
          responsive(breakpoints, "stackSpace", gap, "initial", space)),
        ...(spacing &&
          !useFlexGap &&
          responsive(
            breakpoints,
            "stackMargin",
            direction,
            "column",
            (value) => (noMarginSide ? "0px" : margins[value]),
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
