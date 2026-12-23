"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useControlled as useControlled,
  unstable_useId as useId,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import AccordionContext from "./AccordionContext.js";
import { slotClasses } from "../internal/classes.js";
import type {
  AccordionProps,
  AccordionOwnerState,
  AccordionTypeMap,
} from "./AccordionProps.js";

const useUtilityClasses = (ownerState: AccordionOwnerState) => {
  const { variant, color, expanded, disabled } = ownerState;
  const slots = {
    root: [
      "root",
      expanded && "expanded",
      disabled && "disabled",
      color && `color${capitalize(color)}`,
      variant && `variant${capitalize(variant)}`,
    ],
  };

  return slotClasses("Accordion", slots);
};

const Accordion = React.forwardRef(function Accordion(inProps, ref) {
  const props = inProps as AccordionProps;

  const {
    accordionId: idOverride,
    component = "div",
    color = "neutral",
    children,
    defaultExpanded = false,
    disabled = false,
    expanded: expandedProp,
    onChange,
    variant = "plain",
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const accordionId = useId(idOverride);

  const [expanded, setExpandedState] = useControlled({
    controlled: expandedProp,
    default: defaultExpanded,
    name: "Accordion",
    state: "expanded",
  });

  const handleChange = React.useCallback(
    (event: React.SyntheticEvent) => {
      setExpandedState(!expanded);

      if (onChange) {
        onChange(event, !expanded);
      }
    },
    [expanded, onChange, setExpandedState],
  );

  const contextValue = React.useMemo(
    () => ({ accordionId, expanded, disabled, toggle: handleChange }),
    [accordionId, expanded, disabled, handleChange],
  );

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const ownerState = {
    ...props,
    component,
    color,
    variant,
    expanded,
    disabled,
    nested: true, // for the ListItem styles
  };

  const classes = useUtilityClasses(ownerState);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [classes.root, "tj-ListItem-root tj-surface tj-nested"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  return (
    <AccordionContext.Provider value={contextValue}>
      <SlotRoot {...rootProps}>
        {React.Children.map(children, (child, index) =>
          React.isValidElement<{ "data-first-child"?: string }>(child) &&
          index === 0
            ? React.cloneElement(child, {
                "data-first-child": "",
              })
            : child,
        )}
      </SlotRoot>
    </AccordionContext.Provider>
  );
}) as OverridableComponent<AccordionTypeMap>;
export default Accordion;
