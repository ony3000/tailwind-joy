"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  CardContentProps,
  CardContentTypeMap,
} from "./CardContentProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("CardContent", slots);
};

const CardContent = React.forwardRef(function CardContent(inProps, ref) {
  const props = inProps as CardContentProps;

  const {
    className,
    component = "div",
    children,
    orientation = "vertical",
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    orientation,
  };

  const classes = useUtilityClasses();

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, "tj-" + orientation),
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<CardContentTypeMap>;
export default CardContent;
