"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SheetProps,
  SheetOwnerState,
  SheetTypeMap,
} from "./SheetProps.js";

const useUtilityClasses = (ownerState: SheetOwnerState) => {
  const { variant, color } = ownerState;

  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
    ],
  };

  return slotClasses("Sheet", slots);
};

const Sheet = React.forwardRef(function Sheet(inProps, ref) {
  const props = inProps as SheetProps;

  const {
    className,
    color = "neutral",
    component = "div",
    variant = "plain",
    invertedColors = false,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    color,
    component,
    invertedColors,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface",
      invertedColors && "tj-inverted",
    ),
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return <SlotRoot {...rootProps} />;
}) as OverridableComponent<SheetTypeMap>;
export default Sheet;
