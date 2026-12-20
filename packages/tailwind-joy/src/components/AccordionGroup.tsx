"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import ListProvider from "./ListProvider.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AccordionGroupProps,
  AccordionGroupOwnerState,
  AccordionGroupTypeMap,
} from "./AccordionGroupProps.js";

const useUtilityClasses = (ownerState: AccordionGroupOwnerState) => {
  const { variant, color, size } = ownerState;
  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("AccordionGroup", slots);
};

function animation(value?: string) {
  return value
    ? "grid-template-rows " + value + ", padding-block " + value
    : undefined;
}
const AccordionGroup = React.forwardRef(function AccordionGroup(inProps, ref) {
  const props = inProps as AccordionGroupProps;

  const {
    component = "div",
    color = "neutral",
    children,
    disableDivider = false,
    variant = "plain",
    transition = "0.2s ease",
    size = "md",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    color,
    disableDivider,
    variant,
    transition,
    size,
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      "tj-List-root tj-surface",
      !disableDivider && "tj-dividers",
    ],
    additionalProps: {
      style: {
        "--AccordionDetails-transition": animation(
          typeof transition === "string" ? transition : transition?.initial,
        ),
        "--tj-expandedTransition":
          typeof transition === "object" && transition
            ? animation(transition.expanded)
            : undefined,
      },
    },
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <ListProvider>{children}</ListProvider>
    </SlotRoot>
  );
}) as OverridableComponent<AccordionGroupTypeMap>;
export default AccordionGroup;
