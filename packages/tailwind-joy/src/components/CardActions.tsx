"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  CardActionsProps,
  CardActionsTypeMap,
} from "./CardActionsProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("CardActions", slots);
};

const CardActions = React.forwardRef(function CardActions(inProps, ref) {
  const props = inProps as CardActionsProps;

  const {
    className,
    component = "div",
    children,
    buttonFlex,
    orientation = "horizontal",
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
    className: clsx(
      classes.root,
      className,
      "tj-" + orientation,
      buttonFlex && "tj-buttonFlex",
    ),
    elementType: "div",
    additionalProps: {
      style: { "--tj-buttonFlex": buttonFlex } as React.CSSProperties,
    },
    externalForwardedProps,
    ownerState,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<CardActionsTypeMap>;
export default CardActions;
