"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AutocompleteListboxProps,
  AutocompleteListboxOwnerState,
  AutocompleteListboxTypeMap,
} from "./AutocompleteListboxProps.js";
import { VariantColorProvider } from "../internal/variantColor.js";

const useUtilityClasses = (ownerState: AutocompleteListboxOwnerState) => {
  const { variant, color, size } = ownerState;
  const slots = {
    root: [
      "root",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("AutocompleteListbox", slots);
};
const excludePopperProps = <T extends Record<string, any>>({
  anchorEl,
  direction,
  disablePortal,
  keepMounted,
  modifiers,
  open,
  placement,
  popperOptions,
  popperRef,
  TransitionProps,
  ...other
}: T) => other;
const AutocompleteListbox = React.forwardRef(
  function AutocompleteListbox(inProps, ref) {
    const props = inProps as AutocompleteListboxProps;

    const {
      children,
      className,
      component,
      color = "neutral",
      variant = "outlined",
      size = "md",
      slots = {},
      slotProps = {},
      ...otherProps
    } = props;

    const ownerState = {
      ...props,
      size,
      color,
      variant,
      nesting: false,
      row: false,
      wrap: false,
    };

    const other = excludePopperProps(otherProps);

    const classes = useUtilityClasses(ownerState);
    const externalForwardedProps = { ...other, component, slots, slotProps };

    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: clsx(
        classes.root,
        className,
        "tj-List-root tj-listScope tj-surface",
      ),
      elementType: "ul",
      externalForwardedProps,
      ownerState,
      additionalProps: {
        role: "listbox",
      },
    });

    return (
      <VariantColorProvider variant={variant} color={color}>
        <SlotRoot {...rootProps}>{children}</SlotRoot>
      </VariantColorProvider>
    );
  },
) as OverridableComponent<AutocompleteListboxTypeMap>;
export default AutocompleteListbox;
