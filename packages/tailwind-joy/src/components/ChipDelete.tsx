"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import ChipContext from "./ChipContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ChipDeleteProps,
  ChipDeleteOwnerState,
  ChipDeleteTypeMap,
} from "./ChipDeleteProps.js";
import { useButton } from "../internal/useButton.js";
import { useVariantColor } from "../internal/variantColor.js";
import { Cancel } from "../internal/icons.js";

const useUtilityClasses = (ownerState: ChipDeleteOwnerState) => {
  const { focusVisible, variant, color, disabled } = ownerState;
  const slots = {
    root: [
      "root",
      disabled && "disabled",
      focusVisible && "focusVisible",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
    ],
  };

  return slotClasses("ChipDelete", slots);
};

const ChipDelete = React.forwardRef(function ChipDelete(inProps, ref) {
  const props = inProps as ChipDeleteProps;

  const {
    children,
    variant: variantProp = "plain",
    color: colorProp = "neutral",
    disabled: disabledProp,
    onKeyDown,
    onDelete,
    onClick,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const chipContext = React.useContext(ChipContext);
  const { variant = variantProp, color: inheritedColor = colorProp } =
    useVariantColor(inProps.variant, inProps.color, true);
  const color = inProps.color || inheritedColor;
  const disabled = disabledProp ?? chipContext.disabled;

  const buttonRef = React.useRef<HTMLElement>(null);
  const handleRef = useForkRef(buttonRef, ref);

  const { focusVisible, getRootProps } = useButton({
    ...props,
    disabled,
    rootRef: handleRef,
  });

  const ownerState = {
    ...props,
    disabled,
    variant,
    color,
    focusVisible,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const handleClickDelete = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    if (!disabled && onDelete) {
      onDelete(event);
    }
    if (onClick) {
      onClick(event);
    }
  };

  const handleKeyDelete = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (["Backspace", "Enter", "Delete"].includes(event.key)) {
      event.preventDefault();
      if (!disabled && onDelete) {
        onDelete(event);
      }
    }
    if (onKeyDown) {
      onKeyDown(event);
    }
  };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    elementType: "button",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ownerState,
    additionalProps: {
      onKeyDown: handleKeyDelete,
      onClick: handleClickDelete,
    },
    className: [
      classes.root,
      "tj-IconButton-root tj-surface tj-interactive tj-focus",
    ],
  });

  const { onDelete: excludeOnDelete, ...restOfRootProps } = rootProps;
  return <SlotRoot {...restOfRootProps}>{children ?? <Cancel />}</SlotRoot>;
}) as OverridableComponent<ChipDeleteTypeMap>;
export default ChipDelete;
