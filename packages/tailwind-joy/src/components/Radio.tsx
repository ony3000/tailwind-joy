"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useId as useId,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import RadioGroupContext from "./RadioGroupContext.js";
import FormControlContext from "./FormControlContext.js";
import { slotClasses, palette } from "../internal/classes.js";
import type {
  RadioProps,
  RadioOwnerState,
  RadioTypeMap,
} from "./RadioProps.js";
import { useSwitch } from "../internal/useSwitch.js";
import { TypographyNestedContext } from "./Typography.js";

const useUtilityClasses = (ownerState: RadioOwnerState) => {
  const { checked, disabled, disableIcon, focusVisible, color, variant, size } =
    ownerState;

  const slots = {
    root: [
      "root",
      checked && "checked",
      disabled && "disabled",
      focusVisible && "focusVisible",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    radio: ["radio", checked && "checked", disabled && "disabled"], // disabled class is necessary for displaying global variant
    icon: ["icon"],
    action: [
      "action",
      checked && "checked",
      disableIcon && disabled && "disabled", // add disabled class to action element for displaying global variant
      focusVisible && "focusVisible",
    ],
    input: ["input"],
    label: ["label"],
  };

  return slotClasses("Radio", slots);
};

function areEqualValues(a: unknown, b: unknown) {
  if (typeof b === "object" && b !== null) {
    return a === b;
  }

  // The value could be a number, the DOM will stringify it anyway.
  return String(a) === String(b);
}
const Radio = React.forwardRef(function Radio(inProps, ref) {
  const props = inProps as RadioProps;

  const {
    checked: checkedProp,
    checkedIcon,
    defaultChecked,
    disabled: disabledProp,
    disableIcon: disableIconProp = false,
    overlay: overlayProp = false,
    label,
    id: idOverride,
    name: nameProp,
    onBlur,
    onChange,
    onFocus,
    onFocusVisible,
    readOnly,
    required,
    color: colorProp,
    variant = "outlined",
    size: sizeProp = "md",
    uncheckedIcon,
    value,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const formControl = React.useContext(FormControlContext);

  const id = useId(idOverride ?? formControl?.htmlFor);
  const radioGroup = React.useContext(RadioGroupContext);
  const activeColor = formControl?.error
    ? "danger"
    : (inProps.color ?? formControl?.color ?? colorProp ?? "primary");
  const inactiveColor = formControl?.error
    ? "danger"
    : (inProps.color ?? formControl?.color ?? colorProp ?? "neutral");
  const size =
    inProps.size || formControl?.size || radioGroup?.size || sizeProp;
  const name = inProps.name || radioGroup?.name || nameProp;
  const disableIcon =
    inProps.disableIcon || radioGroup?.disableIcon || disableIconProp;
  const overlay = inProps.overlay || radioGroup?.overlay || overlayProp;

  const radioChecked =
    typeof checkedProp === "undefined" && value != null
      ? areEqualValues(radioGroup?.value, value)
      : checkedProp;
  const useRadioProps = {
    checked: radioChecked,
    defaultChecked,
    disabled: inProps.disabled || formControl?.disabled || disabledProp,
    onBlur,
    onChange,
    onFocus,
    onFocusVisible,
  };

  const { getInputProps, checked, disabled, focusVisible } =
    useSwitch(useRadioProps);

  const color = inProps.color ?? (checked ? activeColor : inactiveColor);

  const ownerState = {
    ...props,
    checked,
    disabled,
    focusVisible,
    color,
    variant,
    size,
    disableIcon,
    overlay,
    orientation: radioGroup?.orientation,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      overlay && "tj-overlay",
      disableIcon && "tj-disableIcon",
    ],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotRadio, radioProps] = useSlot("radio", {
    className: [
      classes.radio,
      !disableIcon && [palette(ownerState), "tj-surface tj-interactive"],
    ],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotIcon, iconProps] = useSlot("icon", {
    className: classes.icon,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotAction, actionProps] = useSlot("action", {
    className: [
      classes.action,
      "tj-focus",
      disableIcon && [palette(ownerState), "tj-surface tj-interactive"],
    ],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotInput, inputProps] = useSlot("input", {
    additionalProps: {
      type: "radio",
      role: undefined,
      id,
      name,
      readOnly,
      required: required ?? formControl?.required,
      value: String(value),
      "aria-describedby": formControl?.["aria-describedby"],
    },
    className: classes.input,
    elementType: "input",
    externalForwardedProps,
    getSlotProps: () => getInputProps({ onChange: radioGroup?.onChange }),
    ownerState,
  });

  const [SlotLabel, labelProps] = useSlot("label", {
    additionalProps: {
      htmlFor: id,
    },
    className: classes.label,
    elementType: "label",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      <SlotRadio {...radioProps}>
        {checked && !disableIcon && checkedIcon}
        {!checked && !disableIcon && uncheckedIcon}
        {!checkedIcon && !uncheckedIcon && !disableIcon && (
          <SlotIcon {...iconProps} />
        )}
        <SlotAction {...actionProps}>
          <SlotInput {...inputProps} />
        </SlotAction>
      </SlotRadio>
      {label && (
        <SlotLabel {...labelProps}>
          {/* Automatically adjust the Typography to render `span` */}
          <TypographyNestedContext.Provider value>
            {label}
          </TypographyNestedContext.Provider>
        </SlotLabel>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<RadioTypeMap>;
export default Radio;
