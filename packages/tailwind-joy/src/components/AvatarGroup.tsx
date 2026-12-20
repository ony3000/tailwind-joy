"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import { slotClasses, modifier } from "../internal/classes.js";
import type {
  AvatarGroupProps,
  AvatarGroupOwnerState,
  AvatarGroupTypeMap,
} from "./AvatarGroupProps.js";

export const AvatarGroupContext = React.createContext<
  AvatarGroupOwnerState | undefined
>(undefined);
const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("AvatarGroup", slots);
};

const AvatarGroup = React.forwardRef(function AvatarGroup(inProps, ref) {
  const props = inProps as AvatarGroupProps;

  const {
    className,
    color,
    component = "div",
    size = "md",
    variant,
    children,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const ownerState = React.useMemo(
    () => ({
      ...props,
      color,
      component,
      size,
      variant,
    }),
    [color, component, props, size, variant],
  );

  const classes = useUtilityClasses();

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, modifier("size", size)),
    elementType: "div",
    externalForwardedProps: { ...other, component, slots, slotProps },
    ownerState,
  });

  return (
    <AvatarGroupContext.Provider value={ownerState}>
      <SlotRoot {...rootProps}>{children}</SlotRoot>
    </AvatarGroupContext.Provider>
  );
}) as OverridableComponent<AvatarGroupTypeMap>;
export default AvatarGroup;
