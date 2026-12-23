"use client";
import * as React from "react";
import { unstable_capitalize as capitalize } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import useForwardedInput from "./useForwardedInput.js";
import { slotClasses } from "../internal/classes.js";
import { fieldClasses } from "./useForwardedInput.js";
import type {
  TextareaProps,
  TextareaTypeMap,
  TextareaOwnerState,
} from "./TextareaProps.js";
import { TextareaAutosize } from "../internal/TextareaAutosize.js";

const useUtilityClasses = (ownerState: TextareaOwnerState) => {
  const { disabled, variant, color, size } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    textarea: ["textarea"],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Textarea", slots);
};

const Textarea = React.forwardRef(function Textarea(inProps, ref) {
  const props = inProps as TextareaProps;

  const {
    propsToForward,
    rootStateClasses,
    inputStateClasses,
    getRootProps,
    getInputProps,
    formControl,
    focused,
    error: errorProp = false,
    disabled: disabledProp = false,
    size: sizeProp = "md",
    color: colorProp = "neutral",
    variant = "outlined",
    startDecorator,
    endDecorator,
    minRows,
    maxRows,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = useForwardedInput<TextareaProps>(props, fieldClasses);

  const disabled = inProps.disabled ?? formControl?.disabled ?? disabledProp;
  const error = inProps.error ?? formControl?.error ?? errorProp;
  const size = inProps.size ?? formControl?.size ?? sizeProp;
  const color =
    inProps.color ?? (error ? "danger" : (formControl?.color ?? colorProp));

  const ownerState = {
    instanceColor: error ? "danger" : inProps.color,
    ...props,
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
    externalForwardedProps,
    getSlotProps: getRootProps,
    ownerState,
  });

  const [SlotTextarea, textareaProps] = useSlot("textarea", {
    additionalProps: {
      id: formControl?.htmlFor,
      "aria-describedby": formControl?.["aria-describedby"],
    },
    className: [classes.textarea, inputStateClasses],
    elementType: TextareaAutosize,
    internalForwardedProps: {
      ...propsToForward,
      minRows,
      maxRows,
    },
    externalForwardedProps,
    getSlotProps: getInputProps,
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

      <SlotTextarea {...textareaProps} />
      {endDecorator && (
        <SlotEndDecorator {...endDecoratorProps}>
          {endDecorator}
        </SlotEndDecorator>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<TextareaTypeMap>;
export default Textarea;
