"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import FormControlContext from "./FormControlContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  SwitchProps,
  SwitchTypeMap,
  SwitchOwnerState,
} from "./SwitchProps.js";
import { useSwitch } from "../internal/useSwitch.js";

const useUtilityClasses = (ownerState: SwitchOwnerState) => {
  const { checked, disabled, focusVisible, readOnly, color, variant, size } =
    ownerState;

  const slots = {
    root: [
      "root",
      checked && "checked",
      disabled && "disabled",
      focusVisible && "focusVisible",
      readOnly && "readOnly",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    thumb: ["thumb", checked && "checked"],
    track: ["track", checked && "checked"],
    action: ["action", focusVisible && "focusVisible"],
    input: ["input"],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Switch", slots);
};

const Switch = React.forwardRef(function Switch(inProps, ref) {
  const props = inProps as SwitchProps;

  const {
    checked: checkedProp,
    defaultChecked,
    disabled: disabledExternalProp,
    onBlur,
    onChange,
    onFocus,
    onFocusVisible,
    readOnly: readOnlyProp,
    required,
    id,
    color: colorProp,
    variant = "solid",
    size: sizeProp = "md",
    startDecorator,
    endDecorator,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const formControl = React.useContext(FormControlContext);

  const size = inProps.size ?? formControl?.size ?? sizeProp;
  const color =
    inProps.color ??
    (formControl?.error ? "danger" : (formControl?.color ?? colorProp));

  const useSwitchProps = {
    disabled: inProps.disabled ?? formControl?.disabled ?? disabledExternalProp,
    ...props,
  };

  const { getInputProps, checked, disabled, focusVisible, readOnly } =
    useSwitch(useSwitchProps);

  const ownerState = {
    ...props,
    id,
    checked,
    disabled,
    focusVisible,
    readOnly,
    color: checked ? color || "primary" : color || "neutral",
    variant,
    size,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: classes.root,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    additionalProps: {
      "aria-hidden": true, // hide the decorator from assistive technology
    },
    className: classes.startDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    additionalProps: {
      "aria-hidden": true, // hide the decorator from assistive technology
    },
    className: classes.endDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotTrack, trackProps] = useSlot("track", {
    className: classes.track,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotThumb, thumbProps] = useSlot("thumb", {
    className: classes.thumb,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotAction, actionProps] = useSlot("action", {
    className: [classes.action, "tj-focus"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotInput, inputProps] = useSlot("input", {
    additionalProps: {
      id: id ?? formControl?.htmlFor,
      "aria-describedby": formControl?.["aria-describedby"],
    },
    className: classes.input,
    elementType: "input",
    externalForwardedProps,
    getSlotProps: getInputProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {startDecorator && (
        <SlotStartDecorator {...startDecoratorProps}>
          {typeof startDecorator === "function"
            ? startDecorator(ownerState)
            : startDecorator}
        </SlotStartDecorator>
      )}

      <SlotTrack {...trackProps}>
        {trackProps?.children}
        <SlotThumb {...thumbProps} />
      </SlotTrack>
      <SlotAction {...actionProps}>
        <SlotInput {...inputProps} />
      </SlotAction>
      {endDecorator && (
        <SlotEndDecorator {...endDecoratorProps}>
          {typeof endDecorator === "function"
            ? endDecorator(ownerState)
            : endDecorator}
        </SlotEndDecorator>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<SwitchTypeMap>;
export default Switch;
