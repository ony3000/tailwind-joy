"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  StepperProps,
  StepperOwnerState,
  StepperTypeMap,
} from "./StepperProps.js";

const useUtilityClasses = (ownerState: StepperOwnerState) => {
  const { size, orientation } = ownerState;

  const slots = {
    root: ["root", orientation, size && `size${capitalize(size)}`],
  };

  return slotClasses("Stepper", slots);
};

const Stepper = React.forwardRef(function Stepper(inProps, ref) {
  const props = inProps as StepperProps;

  const {
    className,
    component = "ol",
    size = "md",
    children,
    orientation = "horizontal",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    component,
    orientation,
    size,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "ol",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) {
          return child;
        }
        const extraProps: Record<string, any> = {};
        if (index === 0) {
          extraProps["data-first-child"] = "";
        }
        if (index === React.Children.count(children) - 1) {
          extraProps["data-last-child"] = "";
        }
        return React.cloneElement(child, extraProps);
      })}
    </SlotRoot>
  );
}) as OverridableComponent<StepperTypeMap>;
export default Stepper;
