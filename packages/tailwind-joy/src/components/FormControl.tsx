"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_useId as useId,
  unstable_capitalize as capitalize,
} from "@mui/utils";
import FormControlContext from "./FormControlContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  FormControlProps,
  FormControlOwnerState,
  FormControlTypeMap,
} from "./FormControlProps.js";

const useUtilityClasses = (ownerState: FormControlOwnerState) => {
  const { disabled, error, size, color, orientation } = ownerState;
  const slots = {
    root: [
      "root",
      orientation,
      disabled && "disabled",
      error && "error",
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("FormControl", slots);
};

const FormControl = React.forwardRef(function FormControl(inProps, ref) {
  const props = inProps as FormControlProps;

  const {
    id: idOverride,
    className,
    component = "div",
    disabled = false,
    required = false,
    error = false,
    color,
    size = "md",
    orientation = "vertical",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const id = useId(idOverride);
  const [helperText, setHelperText] = React.useState<HTMLElement | null>(null);

  const ownerState = {
    ...props,
    id,
    component,
    color,
    disabled,
    error,
    required,
    size,
    orientation,
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className),
    elementType: "div",
    externalForwardedProps: { ...other, component, slots, slotProps },
    ownerState,
  });

  const formControlContextValue = React.useMemo(
    () => ({
      disabled,
      required,
      error,
      color,
      size,
      htmlFor: id,
      labelId: `${id}-label`,
      "aria-describedby": helperText ? `${id}-helper-text` : undefined,
      setHelperText,
    }),
    [color, disabled, error, helperText, id, required, size],
  );

  return (
    <FormControlContext.Provider value={formControlContextValue}>
      <SlotRoot {...rootProps} />
    </FormControlContext.Provider>
  );
}) as OverridableComponent<FormControlTypeMap>;
export default FormControl;
