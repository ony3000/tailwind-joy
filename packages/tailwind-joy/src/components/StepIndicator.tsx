"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  StepIndicatorProps,
  StepIndicatorOwnerState,
  StepIndicatorTypeMap,
} from "./StepIndicatorProps.js";

const useUtilityClasses = (ownerState: StepIndicatorOwnerState) => {
  const { color, variant } = ownerState;

  const slots = {
    root: [
      "root",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  return slotClasses("StepIndicator", slots);
};

const StepIndicator = React.forwardRef(function StepIndicator(inProps, ref) {
  const props = inProps as StepIndicatorProps;

  const {
    className,
    component = "div",
    color = "neutral",
    children,
    variant = "soft",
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
}) as OverridableComponent<StepIndicatorTypeMap>;
export default StepIndicator;
