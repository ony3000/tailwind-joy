"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_useForkRef as useForkRef } from "@mui/utils";
import FormControlContext from "./FormControlContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  FormHelperTextProps,
  FormHelperTextTypeMap,
} from "./FormHelperTextProps.js";

const useUtilityClasses = () => {
  const slots = {
    root: ["root"],
  };

  return slotClasses("FormHelperText", slots);
};

const FormHelperText = React.forwardRef(function FormHelperText(inProps, ref) {
  const props = inProps as FormHelperTextProps;

  const { children, component, slots = {}, slotProps = {}, ...other } = props;
  const rootRef = React.useRef<HTMLElement>(null);
  const handleRef = useForkRef(rootRef, ref);
  const formControl = React.useContext(FormControlContext);
  const setHelperText = formControl?.setHelperText;

  React.useEffect(() => {
    setHelperText?.(rootRef.current);
    return () => {
      setHelperText?.(null);
    };
  }, [setHelperText]);

  const classes = useUtilityClasses();
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref: handleRef,
    elementType: "div",
    externalForwardedProps,
    ownerState: props,
    additionalProps: {
      id: formControl?.["aria-describedby"],
    },
    className: classes.root,
  });

  return <SlotRoot {...rootProps}>{children}</SlotRoot>;
}) as OverridableComponent<FormHelperTextTypeMap>;
export default FormHelperText;
