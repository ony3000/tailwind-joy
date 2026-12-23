"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { CardCoverProps, CardCoverTypeMap } from "./CardCoverProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("CardCover", slots);
};

const CardCover = React.forwardRef(function CardCover(inProps, ref) {
  const props = inProps as CardCoverProps;

  const {
    className,
    component = "div",
    children,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    component,
  };

  const classes = useUtilityClasses();
  const externalForwardedProps = { ...other, component, slots, slotProps };
  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {React.Children.map(children, (child, index) =>
        index === 0 && React.isValidElement(child)
          ? React.cloneElement(child, { "data-first-child": "" } as Record<
              string,
              string
            >)
          : child,
      )}
    </SlotRoot>
  );
}) as OverridableComponent<CardCoverTypeMap>;
export default CardCover;
