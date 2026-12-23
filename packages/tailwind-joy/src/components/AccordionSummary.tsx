"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import AccordionContext from "./AccordionContext.js";
import { slotClasses, palette } from "../internal/classes.js";
import type {
  AccordionSummaryProps,
  AccordionSummaryOwnerState,
  AccordionSummaryTypeMap,
} from "./AccordionSummaryProps.js";
import { KeyboardArrowDownIcon as KeyboardArrowDown } from "../internal/icons.js";

const useUtilityClasses = (ownerState: AccordionSummaryOwnerState) => {
  const { disabled, expanded } = ownerState;
  const slots = {
    root: ["root", disabled && "disabled", expanded && "expanded"],
    button: ["button", disabled && "disabled", expanded && "expanded"],
    indicator: ["indicator", disabled && "disabled", expanded && "expanded"],
  };

  return slotClasses("AccordionSummary", slots);
};

const AccordionSummary = React.forwardRef(
  function AccordionSummary(inProps, ref) {
    const props = inProps as AccordionSummaryProps;

    const {
      component = "div",
      color = "neutral",
      children,
      indicator = <KeyboardArrowDown />,
      variant = "plain",
      slots = {},
      slotProps = {},
      ...other
    } = props;

    const {
      accordionId,
      disabled = false,
      expanded = false,
      toggle,
    } = React.useContext(AccordionContext);

    const externalForwardedProps = { ...other, component, slots, slotProps };

    const ownerState = {
      ...props,
      component,
      color,
      disabled,
      expanded,
      variant,
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (toggle) {
        toggle(event);
      }
      if (typeof slotProps.button === "function") {
        slotProps.button(ownerState)?.onClick?.(event);
      } else {
        slotProps.button?.onClick?.(event);
      }
    };

    const classes = useUtilityClasses(ownerState);

    const [SlotRoot, rootProps] = useSlot("root", {
      ref,
      className: [
        classes.root,
        palette(ownerState),
        "tj-surface tj-ListItem-root",
      ],
      elementType: "div",
      externalForwardedProps,
      ownerState,
    });

    const [SlotButton, buttonProps] = useSlot("button", {
      ref,
      className: [
        classes.button,
        palette(ownerState),
        "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
      ],
      elementType: "button",
      externalForwardedProps,
      additionalProps: {
        component: "button",
        id: `${accordionId}-summary`,
        "aria-expanded": expanded ? "true" : "false",
        "aria-controls": `${accordionId}-details`,
        disabled,
        type: "button",
        onClick: handleClick,
      },
      ownerState,
    });

    const [SlotIndicator, indicatorProps] = useSlot("indicator", {
      ref,
      className: classes.indicator,
      elementType: "span",
      externalForwardedProps,
      ownerState,
    });

    return (
      // Root and Button slots are required based on [WAI-ARIA Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/examples/accordion/)
      <SlotRoot {...rootProps}>
        <SlotButton {...buttonProps}>
          {children}
          {indicator && (
            <SlotIndicator {...indicatorProps}>{indicator}</SlotIndicator>
          )}
        </SlotButton>
      </SlotRoot>
    );
  },
) as OverridableComponent<AccordionSummaryTypeMap>;
export default AccordionSummary;
