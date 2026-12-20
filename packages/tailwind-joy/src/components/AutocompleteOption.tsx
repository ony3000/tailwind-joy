"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AutocompleteOptionProps,
  AutocompleteOptionOwnerState,
  AutocompleteOptionTypeMap,
} from "./AutocompleteOptionProps.js";
import { useVariantColor } from "../internal/variantColor.js";

const useUtilityClasses = (ownerState: AutocompleteOptionOwnerState) => {
  const { color, variant } = ownerState;

  const slots = {
    root: [
      "root",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  return slotClasses("AutocompleteOption", slots);
};

const AutocompleteOption = React.forwardRef(
  function AutocompleteOption(inProps, ref) {
    const props = inProps as AutocompleteOptionProps;

    const {
      children,
      component = "li",
      color: colorProp = "neutral",
      variant: variantProp = "plain",
      className,
      slots = {},
      slotProps = {},
      ...other
    } = props;
    const { variant = variantProp, color = colorProp } = useVariantColor(
      inProps.variant,
      inProps.color,
    );

    const ownerState = {
      ...props,
      component,
      color,
      variant,
    };

    const classes = useUtilityClasses(ownerState);
    const externalForwardedProps = { ...other, component, slots, slotProps };

    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: clsx(
        classes.root,
        className,
        "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
      ),
      elementType: "li",
      externalForwardedProps,
      ownerState,
      additionalProps: {
        role: "option",
      },
    });

    return <SlotRoot {...rootProps}>{children}</SlotRoot>;
  },
) as OverridableComponent<AutocompleteOptionTypeMap>;
export default AutocompleteOption;
