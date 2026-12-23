"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  TableProps,
  TableOwnerState,
  TableTypeMap,
} from "./TableProps.js";
import { TypographyInheritContext } from "./Typography.js";

const useUtilityClasses = (ownerState: TableOwnerState) => {
  const {
    size,
    variant,
    color,
    borderAxis,
    stickyHeader,
    stickyFooter,
    noWrap,
    hoverRow,
  } = ownerState;
  const slots = {
    root: [
      "root",
      stickyHeader && "stickyHeader",
      stickyFooter && "stickyFooter",
      noWrap && "noWrap",
      hoverRow && "hoverRow",
      borderAxis && `borderAxis${capitalize(borderAxis)}`,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("Table", slots);
};

// Odd/even stripes are pure CSS. Handle custom an+b expressions without
// injecting a runtime stylesheet or mutating the caller's rows.
function stripeRows(children: React.ReactNode, pattern?: string) {
  if (!pattern || pattern === "odd" || pattern === "even") return children;
  const match = /^(?:([+-]?\d*)n)?([+-]?\d+)?$/.exec(
    pattern.replace(/\s/g, ""),
  );
  if (!match) return children;
  const a =
    match[1] == null
      ? 0
      : Number(
          match[1] === "-" ? -1 : match[1] === "+" || !match[1] ? 1 : match[1],
        );
  const b = Number(match[2] || 0);
  return React.Children.map(children, (section) => {
    if (
      !React.isValidElement<{ children?: React.ReactNode }>(section) ||
      section.type !== "tbody"
    )
      return section;
    let index = 0;
    return React.cloneElement(
      section,
      {},
      React.Children.map(section.props.children, (row) => {
        if (!React.isValidElement<{ className?: string }>(row)) return row;
        const offset = ++index - b;
        const striped = a ? offset / a >= 0 && offset % a === 0 : offset === 0;
        return striped
          ? React.cloneElement(row, {
              className: clsx(row.props.className, "tj-striped"),
            })
          : row;
      }),
    );
  });
}

const Table = React.forwardRef(function Table(inProps, ref) {
  const props = inProps as TableProps;

  const {
    className,
    component,
    children,
    borderAxis = "xBetween",
    hoverRow = false,
    noWrap = false,
    size = "md",
    variant = "plain",
    color = "neutral",
    stripe,
    stickyHeader = false,
    stickyFooter = false,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    borderAxis,
    hoverRow,
    noWrap,
    component,
    size,
    color,
    variant,
    stripe,
    stickyHeader,
    stickyFooter,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface",
      stripe === "odd" && "tj-odd",
      stripe === "even" && "tj-even",
      /^(x|both)/.test(borderAxis) && "tj-rowBorders",
      /^(y|both)/.test(borderAxis) && "tj-columnBorders",
    ),
    elementType: "table",
    externalForwardedProps,
    ownerState,
  });

  return (
    <TypographyInheritContext.Provider value>
      <SlotRoot {...rootProps}>{stripeRows(children, stripe)}</SlotRoot>
    </TypographyInheritContext.Provider>
  );
}) as OverridableComponent<TableTypeMap>;
export default Table;
