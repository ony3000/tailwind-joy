"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import FormControlContext from "./FormControlContext.js";
import { slotClasses } from "../internal/classes.js";
import type { FormLabelProps, FormLabelTypeMap } from "./FormLabelProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
    asterisk: ["asterisk"],
  };

  return slotClasses("FormLabel", slots);
};

const FormLabel = React.forwardRef(function FormLabel(inProps, ref) {
  const props = inProps as FormLabelProps;

  const {
    children,
    component = "label",
    htmlFor,
    id,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const formControl = React.useContext(FormControlContext);
  const required = inProps.required ?? formControl?.required ?? false;

  const ownerState = {
    ...props,
    required,
  };

  const classes = useUtilityClasses();
  const externalForwardedProps = {
    ...other,
    component,
    slots,
    slotProps,
  };

  const [SlotRoot, rootProps] = useSlot("root", {
    additionalProps: {
      htmlFor: htmlFor ?? formControl?.htmlFor,
      id: id ?? formControl?.labelId,
    },
    ref,
    className: classes.root,
    elementType: "label",
    externalForwardedProps,
    ownerState,
  });

  const [SlotAsterisk, asteriskProps] = useSlot("asterisk", {
    additionalProps: { "aria-hidden": true },
    className: classes.asterisk,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {children}
      {required && (
        <SlotAsterisk {...asteriskProps}>&thinsp;{"*"}</SlotAsterisk>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<FormLabelTypeMap>;
export default FormLabel;
