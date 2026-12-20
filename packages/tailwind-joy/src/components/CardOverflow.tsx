"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  CardOverflowProps,
  CardOverflowOwnerState,
  CardOverflowTypeMap,
} from "./CardOverflowProps.js";

const useUtilityClasses = (ownerState: CardOverflowOwnerState) => {
  const { variant, color } = ownerState;
  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
    ],
  };

  return slotClasses("CardOverflow", slots);
};

const CardOverflow = React.forwardRef(function CardOverflow(inProps, ref) {
  const props = inProps as CardOverflowProps;

  const {
    className,
    component = "div",
    children,
    color = "neutral",
    variant = "plain",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    component,
    color,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, "tj-surface"),
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<CardOverflowTypeMap>;
Object.assign(CardOverflow, { muiName: "CardOverflow" });
export default CardOverflow;
