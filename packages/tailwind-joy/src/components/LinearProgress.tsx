"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  LinearProgressProps,
  LinearProgressOwnerState,
  LinearProgressTypeMap,
} from "./LinearProgressProps.js";

const useUtilityClasses = (ownerState: LinearProgressOwnerState) => {
  const { determinate, color, variant, size } = ownerState;

  const slots = {
    root: [
      "root",
      determinate && "determinate",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("LinearProgress", slots);
};

const LinearProgress = React.forwardRef(function LinearProgress(inProps, ref) {
  const props = inProps as LinearProgressProps;

  const {
    children,
    className,
    component,
    color = "primary",
    size = "md",
    variant = "soft",
    thickness,
    determinate = false,
    value = determinate ? 0 : 25, // `25` is the 1/4 of the bar.
    style,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    component,
    color,
    size,
    variant,
    thickness,
    value,
    determinate,
    instanceSize: inProps.size,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, "tj-surface"),
    elementType: "div",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role: "progressbar",
      style: {
        // Setting this CSS variable via inline-style
        // prevents the generation of new CSS every time
        // `value` prop updates
        ...({ "--LinearProgress-percent": value } as React.CSSProperties),
        ...(thickness && { "--LinearProgress-thickness": thickness + "px" }),
        ...style,
      },
      ...(typeof value === "number" &&
        determinate && {
          "aria-valuenow": Math.round(value),
        }),
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<LinearProgressTypeMap>;
export default LinearProgress;
