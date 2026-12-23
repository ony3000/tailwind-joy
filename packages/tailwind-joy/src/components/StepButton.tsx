"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import type { StepButtonProps, StepButtonTypeMap } from "./StepButtonProps.js";

const StepButton = React.forwardRef(function StepButton(inProps, ref) {
  const props = inProps as StepButtonProps;

  const {
    className,
    component = "button",
    children,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    component,
  };

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx("tj-StepButton-root tj-focus", className),
    elementType: "button",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      type: "button",
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<StepButtonTypeMap>;
export default StepButton;
