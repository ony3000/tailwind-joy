"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { StepProps, StepOwnerState, StepTypeMap } from "./StepProps.js";

const useUtilityClasses = (ownerState: StepOwnerState) => {
  const { orientation, active, completed, disabled } = ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      active && "active",
      completed && "completed",
      disabled && "disabled",
    ],
    indicator: ["indicator"],
  };

  return slotClasses("Step", slots);
};

const Step = React.forwardRef(function Step(inProps, ref) {
  const props = inProps as StepProps;

  const {
    active = false,
    completed = false,
    className,
    component = "li",
    children,
    disabled = false,
    orientation = "horizontal",
    indicator,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    active,
    completed,
    component,
    disabled,
    orientation,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "li",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      "data-indicator": indicator ? "" : undefined,
    },
  });

  const [SlotIndicator, indicatorProps] = useSlot("indicator", {
    ref,
    className: classes.indicator,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <SlotIndicator {...indicatorProps}>{indicator}</SlotIndicator>
      {children}
    </SlotRoot>
  );
}) as OverridableComponent<StepTypeMap>;
export default Step;
