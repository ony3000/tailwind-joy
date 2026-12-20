"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  DialogActionsProps,
  DialogActionsTypeMap,
} from "./DialogActionsProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("DialogActions", slots);
};

const DialogActions = React.forwardRef(function DialogActions(inProps, ref) {
  const props = inProps as DialogActionsProps;

  const {
    component = "div",
    children,
    buttonFlex,
    orientation = "horizontal-reverse",
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    buttonFlex,
    orientation,
  };

  const classes = useUtilityClasses();

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      "tj-CardActions-root",
      "tj-" + orientation,
      buttonFlex && "tj-buttonFlex",
    ],
    elementType: "div",
    additionalProps: {
      style: { "--tj-buttonFlex": buttonFlex } as React.CSSProperties,
    },
    externalForwardedProps,
    ownerState,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<DialogActionsTypeMap>;
export default DialogActions;
