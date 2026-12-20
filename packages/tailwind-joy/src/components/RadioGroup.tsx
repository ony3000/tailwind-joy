"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useControlled as useControlled,
  unstable_useId as useId,
} from "@mui/utils";
import RadioGroupContext from "./RadioGroupContext.js";
import FormControlContext from "./FormControlContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  RadioGroupProps,
  RadioGroupOwnerState,
  RadioGroupTypeMap,
} from "./RadioGroupProps.js";

const useUtilityClasses = (ownerState: RadioGroupOwnerState) => {
  const { orientation, size, variant, color } = ownerState;
  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("RadioGroup", slots);
};

const RadioGroup = React.forwardRef(function RadioGroup(inProps, ref) {
  const props = inProps as RadioGroupProps;

  const {
    className,
    component,
    children,
    name: nameProp,
    defaultValue,
    disableIcon = false,
    overlay,
    value: valueProp,
    onChange,
    color = "neutral",
    variant = "plain",
    size: sizeProp = "md",
    orientation = "vertical",
    role = "radiogroup",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const [value, setValueState] = useControlled({
    controlled: valueProp,
    default: defaultValue,
    name: "RadioGroup",
  });
  const formControl = React.useContext(FormControlContext);
  const size = inProps.size || formControl?.size || sizeProp;

  const ownerState = {
    orientation,
    size,
    variant,
    color,
    role,
    ...props,
  };

  const classes = useUtilityClasses(ownerState);

  const name = useId(nameProp);

  const contextValue = React.useMemo(
    () => ({
      disableIcon,
      overlay,
      orientation,
      size,
      name,
      value,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        setValueState(event.target.value);

        if (onChange) {
          onChange(event);
        }
      },
    }),
    [
      disableIcon,
      name,
      onChange,
      overlay,
      orientation,
      setValueState,
      size,
      value,
    ],
  );

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(classes.root, className, "tj-surface"),
    elementType: "div",
    externalForwardedProps: { ...other, component, slots, slotProps },
    ownerState,
    additionalProps: {
      role,
      // The `id` is just for the completeness, it does not have any effect because RadioGroup (div) is non-labelable element
      // MDN: "If it is not a labelable element, then the for attribute has no effect"
      // https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label#attr-for
      id: formControl?.htmlFor,
      "aria-labelledby": formControl?.labelId,
      "aria-describedby": formControl?.["aria-describedby"],
    },
  });

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <SlotRoot {...rootProps}>
        {/* Prevent radios from getting the FormControl's context because a single FormControl can only have one Radio */}
        <FormControlContext.Provider value={undefined}>
          {React.Children.map(children, (child, index) =>
            React.isValidElement(child)
              ? React.cloneElement(child, {
                  // to let Radio knows when to apply margin(Inline|Block)Start
                  ...(index === 0 && { "data-first-child": "" }),
                  ...(index === React.Children.count(children) - 1 && {
                    "data-last-child": "",
                  }),
                  "data-parent": "RadioGroup",
                } as Record<string, string>)
              : child,
          )}
        </FormControlContext.Provider>
      </SlotRoot>
    </RadioGroupContext.Provider>
  );
}) as OverridableComponent<RadioGroupTypeMap>;
export default RadioGroup;
