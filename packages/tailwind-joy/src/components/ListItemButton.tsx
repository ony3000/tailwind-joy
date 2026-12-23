"use client";
import * as React from "react";
import clsx from "clsx";
import {
  unstable_capitalize as capitalize,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import ListItemButtonOrientationContext from "./ListItemButtonOrientationContext.js";
import RowListContext from "./RowListContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ListItemButtonProps,
  ListItemButtonOwnerState,
  ExtendListItemButton,
  ListItemButtonTypeMap,
} from "./ListItemButtonProps.js";
import { useButton } from "../internal/useButton.js";

const useUtilityClasses = (ownerState: ListItemButtonOwnerState) => {
  const {
    color,
    disabled,
    focusVisible,
    focusVisibleClassName,
    selected,
    variant,
  } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      focusVisible && "focusVisible",
      color && `color${capitalize(color)}`,
      selected && "selected",
      variant && `variant${capitalize(variant)}`,
    ],
  };

  const composedClasses = slotClasses("ListItemButton", slots);

  if (focusVisible && focusVisibleClassName) {
    composedClasses.root += ` ${focusVisibleClassName}`;
  }

  return composedClasses;
};

const ListItemButton = React.forwardRef(function ListItemButton(inProps, ref) {
  const props = inProps as ListItemButtonProps;

  const row = React.useContext(RowListContext);

  const {
    children,
    className,
    action,
    focusVisibleClassName,
    component = "div",
    orientation = "horizontal",
    role,
    selected = false,
    color = "neutral",
    variant = "plain",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const buttonRef = React.useRef<HTMLElement>(null);
  const handleRef = useForkRef(buttonRef, ref);

  const { focusVisible, setFocusVisible, getRootProps } = useButton({
    ...props,
    rootRef: handleRef,
  });

  React.useImperativeHandle(
    action,
    () => ({
      focusVisible: () => {
        setFocusVisible(true);
        buttonRef.current?.focus();
      },
    }),
    [setFocusVisible],
  );

  const ownerState = {
    ...props,
    focusVisibleClassName,
    component,
    color,
    focusVisible,
    orientation,
    row,
    selected,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-surface tj-interactive tj-focus",
      row && "tj-row",
      orientation === "vertical" && "tj-vertical",
    ),
    elementType: "div",
    externalForwardedProps,
    ownerState,
    getSlotProps: getRootProps,
  });

  return (
    <ListItemButtonOrientationContext.Provider value={orientation}>
      <SlotRoot {...rootProps} role={role ?? rootProps.role}>
        {children}
      </SlotRoot>
    </ListItemButtonOrientationContext.Provider>
  );
}) as ExtendListItemButton<ListItemButtonTypeMap>;
export default ListItemButton;
