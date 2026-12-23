"use client";
import * as React from "react";
import clsx from "clsx";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  DividerProps,
  DividerOwnerState,
  DividerTypeMap,
} from "./DividerProps.js";

const useUtilityClasses = (ownerState: DividerOwnerState) => {
  const { orientation, inset } = ownerState;
  const slots = {
    root: ["root", orientation, inset && `inset${capitalize(inset)}`],
  };

  return slotClasses("Divider", slots);
};

const Divider = React.forwardRef(function Divider(inProps, ref) {
  const props = inProps as DividerProps;

  const {
    className,
    children,
    component = children !== undefined && children !== null ? "div" : "hr",
    inset,
    orientation = "horizontal",
    role = component !== "hr" ? "separator" : undefined,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = {
    ...props,
    inset,
    role,
    orientation,
    component,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      Boolean(children) && "tj-withChildren",
    ),
    elementType: "hr",
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role,
      ...(role === "separator" &&
        orientation === "vertical" && {
          // The implicit aria-orientation of separator is 'horizontal'
          // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/separator_role
          "aria-orientation": "vertical",
        }),
    },
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<DividerTypeMap>;
Object.assign(Divider, { muiName: "Divider" });
export default Divider;
