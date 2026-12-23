"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_useId as useId,
  unstable_capitalize as capitalize,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import FormControlContext from "./FormControlContext.js";
import { slotClasses, palette } from "../internal/classes.js";
import type {
  CheckboxProps,
  CheckboxOwnerState,
  CheckboxTypeMap,
} from "./CheckboxProps.js";
import { useSwitch } from "../internal/useSwitch.js";
import { CheckIcon, IndeterminateIcon } from "../internal/icons.js";
import { TypographyNestedContext } from "./Typography.js";

const useUtilityClasses = (ownerState: CheckboxOwnerState) => {
  const {
    checked,
    disabled,
    disableIcon,
    focusVisible,
    color,
    variant,
    size,
    indeterminate,
  } = ownerState;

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
    checkbox: [
      "checkbox",
      checked && "checked",
      indeterminate && "indeterminate",
      disabled && "disabled", // disabled class is necessary for displaying global variant
    ],
    action: [
      "action",
      checked && "checked",
      disableIcon && disabled && "disabled", // add disabled class to action element for displaying global variant
      focusVisible && "focusVisible",
    ],
    input: ["input"],
    label: ["label"],
  };

  return slotClasses("Checkbox", slots);
};
const defaultCheckedIcon = <CheckIcon />;
const defaultIndeterminateIcon = <IndeterminateIcon />;
const Checkbox = React.forwardRef(function Checkbox(inProps, ref) {
  const props = inProps as CheckboxProps;

  const {
    checked: checkedProp,
    uncheckedIcon,
    checkedIcon = defaultCheckedIcon,
    label,
    defaultChecked,
    disabled: disabledExternalProp,
    disableIcon = false,
    overlay,
    id: idOverride,
    indeterminate = false,
    indeterminateIcon = defaultIndeterminateIcon,
    name,
    onBlur,
    onChange,
    onFocus,
    onFocusVisible,
    readOnly,
    required,
    value,
    color: colorProp,
    variant: variantProp,
    size: sizeProp = "md",
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const formControl = React.useContext(FormControlContext);
  const disabledProp =
    inProps.disabled ?? formControl?.disabled ?? disabledExternalProp;
  const size = inProps.size ?? formControl?.size ?? sizeProp;

  const id = useId(idOverride ?? formControl?.htmlFor);

  const useCheckboxProps = {
    checked: checkedProp,
    defaultChecked,
    disabled: disabledProp,
    onBlur,
    onChange,
    onFocus,
    onFocusVisible,
  };

  const { getInputProps, checked, disabled, focusVisible } =
    useSwitch(useCheckboxProps);

  const isCheckboxActive = checked || indeterminate;
  const activeVariant = variantProp || "solid";
  const inactiveVariant = variantProp || "outlined";
  const variant = isCheckboxActive ? activeVariant : inactiveVariant;
  const color =
    inProps.color ||
    (formControl?.error ? "danger" : (formControl?.color ?? colorProp));

  const activeColor = color || "primary";
  const inactiveColor = color || "neutral";

  const ownerState = {
    ...props,
    checked,
    disabled,
    disableIcon,
    overlay,
    focusVisible,
    color: isCheckboxActive ? activeColor : inactiveColor,
    variant,
    size,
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

  const [SlotCheckbox, checkboxProps] = useSlot("checkbox", {
    className: [
      classes.checkbox,
      !disableIcon && [palette(ownerState), "tj-surface tj-interactive"],
    ],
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
      id,
      name,
      value,
      readOnly,
      role: undefined,
      required: required ?? formControl?.required,
      "aria-describedby": formControl?.["aria-describedby"],
      ...(indeterminate && {
        // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-checked#values
        "aria-checked": "mixed" as const,
      }),
    },
    className: classes.input,
    elementType: "input",
    externalForwardedProps,
    getSlotProps: getInputProps,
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

  let icon = uncheckedIcon;

  if (disableIcon) {
    icon = null;
  } else if (indeterminate) {
    icon = indeterminateIcon;
  } else if (checked) {
    icon = checkedIcon;
  }

  return (
    <SlotRoot {...rootProps}>
      <SlotCheckbox {...checkboxProps}>
        <SlotAction {...actionProps}>
          <SlotInput {...inputProps} />
        </SlotAction>
        {icon}
      </SlotCheckbox>
      {label && (
        <TypographyNestedContext.Provider value>
          <SlotLabel {...labelProps}>{label}</SlotLabel>
        </TypographyNestedContext.Provider>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<CheckboxTypeMap>;
export default Checkbox;
