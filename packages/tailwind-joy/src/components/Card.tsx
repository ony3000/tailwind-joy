"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { CardProps, CardOwnerState, CardTypeMap } from "./CardProps.js";
import { cardChildren } from "./cardChildren.js";

const useUtilityClasses = (ownerState: CardOwnerState) => {
  const { size, variant, color, orientation } = ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("Card", slots);
};

const Card = React.forwardRef(function Card(inProps, ref) {
  const props = inProps as CardProps;

  const {
    className,
    color = "neutral",
    component = "div",
    invertedColors = false,
    size = "md",
    variant = "outlined",
    children,
    orientation = "vertical",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    color,
    component,
    orientation,
    size,
    variant,
    invertedColors,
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

  return (
    <SlotRoot {...rootProps}>{cardChildren(children, orientation)}</SlotRoot>
  );
}) as OverridableComponent<CardTypeMap>;
export default Card;
