"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import useForwardedInput from "./useForwardedInput.js";
import { slotClasses } from "../internal/classes.js";
import { fieldClasses } from "./useForwardedInput.js";
import type {
  InputProps,
  InputTypeMap,
  InputOwnerState,
} from "./InputProps.js";

const useUtilityClasses = (ownerState: InputOwnerState) => {
  const { disabled, fullWidth, variant, color, size } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      fullWidth && "fullWidth",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    input: ["input"],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Input", slots);
};

const Input = React.forwardRef(function Input(inProps, ref) {
  const props = inProps as InputProps;

  const {
    propsToForward,
    rootStateClasses,
    inputStateClasses,
    getRootProps,
    getInputProps,
    formControl,
    focused,
    error: errorProp = false,
    disabled,
    fullWidth = false,
    size: sizeProp = "md",
    color: colorProp = "neutral",
    variant = "outlined",
    startDecorator,
    endDecorator,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = useForwardedInput<InputProps>(
    { ...props, disabledInProp: inProps.disabled },
    fieldClasses,
  );

  const error = inProps.error ?? formControl?.error ?? errorProp;
  const size = inProps.size ?? formControl?.size ?? sizeProp;
  const color =
    inProps.color ?? (error ? "danger" : (formControl?.color ?? colorProp));

  const ownerState = {
    instanceColor: error ? "danger" : inProps.color,
    ...props,
    fullWidth,
    color,
    disabled,
    error,
    focused,
    size,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      rootStateClasses,
      "tj-surface",
      ownerState.instanceColor && "tj-explicitColor",
    ],
    elementType: "div",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ownerState,
  });

  const [SlotInput, inputProps] = useSlot("input", {
    ...(formControl && {
      additionalProps: {
        id: formControl.htmlFor,
        "aria-describedby": formControl["aria-describedby"],
      },
    }),
    className: [classes.input, inputStateClasses],
    elementType: "input",
    getSlotProps: getInputProps,
    internalForwardedProps: propsToForward,
    externalForwardedProps,
    ownerState,
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: classes.startDecorator,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: classes.endDecorator,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {startDecorator && (
        <SlotStartDecorator {...startDecoratorProps}>
          {startDecorator}
        </SlotStartDecorator>
      )}

      <SlotInput {...inputProps} />
      {endDecorator && (
        <SlotEndDecorator {...endDecoratorProps}>
          {endDecorator}
        </SlotEndDecorator>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<InputTypeMap>;
export default Input;
