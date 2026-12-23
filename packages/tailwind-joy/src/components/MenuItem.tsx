"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import RowListContext from "./RowListContext.js";
import ListItemButtonOrientationContext from "./ListItemButtonOrientationContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  MenuItemProps,
  MenuItemOwnerState,
  ExtendMenuItem,
  MenuItemTypeMap,
} from "./MenuItemProps.js";
import {
  useMenuItem,
  useMenuItemContextStabilizer,
} from "../internal/useMenuItem/index.js";
import { ListContext } from "../internal/useList/index.js";
import { useVariantColor } from "../internal/variantColor.js";

const useUtilityClasses = (ownerState: MenuItemOwnerState) => {
  const { focusVisible, disabled, selected, color, variant } = ownerState;
  const slots = {
    root: [
      "root",
      focusVisible && "focusVisible",
      disabled && "disabled",
      selected && "selected",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  const composedClasses = slotClasses("MenuItem", slots);

  return composedClasses;
};

const InnerMenuItem = React.forwardRef(function InnerMenuItem(
  inProps: MenuItemProps,
  ref: React.ForwardedRef<Element>,
) {
  const props = inProps as MenuItemProps;

  const row = React.useContext(RowListContext);

  const {
    children,
    disabled: disabledProp = false,
    component = "li",
    selected = false,
    color: colorProp = "neutral",
    orientation = "horizontal",
    variant: variantProp = "plain",
    slots = {},
    slotProps = {},
    id,
    ...other
  } = props;
  const { variant = variantProp, color = colorProp } = useVariantColor(
    inProps.variant,
    inProps.color,
  );

  const { getRootProps, disabled, focusVisible } = useMenuItem({
    id,
    disabled: disabledProp,
    rootRef: ref,
  });

  const ownerState = {
    ...props,
    component,
    color,
    disabled,
    focusVisible,
    orientation,
    selected,
    row,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "li",
    getSlotProps: getRootProps,
    externalForwardedProps,
    className: [
      classes.root,
      "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
      row && "tj-row",
      orientation === "vertical" && "tj-vertical",
    ],
    ownerState,
  });

  return (
    <ListItemButtonOrientationContext.Provider value={orientation}>
      <SlotRoot {...rootProps}>{children}</SlotRoot>
    </ListItemButtonOrientationContext.Provider>
  );
});
const MenuItem = React.memo(InnerMenuItem);
const StableMenuItem = React.forwardRef(function StableMenuItem(
  props: MenuItemProps,
  ref: React.ForwardedRef<Element>,
) {
  // This wrapper component is used as a performance optimization.
  // `useMenuItemContextStabilizer` ensures that the context value
  // is stable across renders, so that the actual MenuItem re-renders
  // only when it needs to.
  const { contextValue, id } = useMenuItemContextStabilizer(props.id);

  return (
    <ListContext.Provider value={contextValue}>
      <MenuItem {...props} id={id} ref={ref} />
    </ListContext.Provider>
  );
}) as ExtendMenuItem<MenuItemTypeMap>;
export default StableMenuItem;
