"use client";
import * as React from "react";
import { unstable_useForkRef as useForkRef } from "@mui/utils";
import type { OverridableComponent } from "@mui/types";
import useSlot from "../internal/useSlot.js";
import AccordionContext from "./AccordionContext.js";
import { slotClasses, palette } from "../internal/classes.js";
import type {
  AccordionDetailsProps,
  AccordionDetailsOwnerState,
  AccordionDetailsTypeMap,
} from "./AccordionDetailsProps.js";

const useUtilityClasses = (ownerState: AccordionDetailsOwnerState) => {
  const { expanded } = ownerState;
  const slots = {
    root: ["root", expanded && "expanded"],
    content: ["content", expanded && "expanded"],
  };

  return slotClasses("AccordionDetails", slots);
};

const AccordionDetails = React.forwardRef(
  function AccordionDetails(inProps, ref) {
    const props = inProps as AccordionDetailsProps;

    const {
      component = "div",
      children,
      color = "neutral",
      variant = "plain",
      slots = {},
      slotProps = {},
      ...other
    } = props;

    const { accordionId, expanded = false } =
      React.useContext(AccordionContext);
    const rootRef = React.useRef<HTMLElement>(null);
    const handleRef = useForkRef(rootRef, ref);

    React.useEffect(() => {
      if (rootRef.current) {
        const elements = rootRef.current.querySelectorAll(
          'a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])',
        );

        elements.forEach((elm) => {
          const currentTabIndex = elm.getAttribute("tabindex");
          const prevTabIndex = elm.getAttribute("data-prev-tabindex");

          if (expanded) {
            // Restore the previous tabindex if it exists, or remove it if it was "unset"
            if (prevTabIndex === "unset") {
              elm.removeAttribute("tabindex");
            } else if (prevTabIndex !== null) {
              elm.setAttribute("tabindex", prevTabIndex);
            }
            elm.removeAttribute("data-prev-tabindex");
          } else {
            // If element has no data-prev-tabindex, store the current tabindex or "unset"
            if (prevTabIndex === null) {
              elm.setAttribute(
                "data-prev-tabindex",
                currentTabIndex || "unset",
              );
            }
            elm.setAttribute("tabindex", "-1");
          }
        });
      }
    }, [expanded]);

    const externalForwardedProps = { ...other, component, slots, slotProps };

    const ownerState = {
      ...props,
      component,
      color,
      variant,
      expanded,
      nesting: true, // for the List styles
    };

    const classes = useUtilityClasses(ownerState);

    const [SlotRoot, rootProps] = useSlot("root", {
      ref: handleRef,
      className: [classes.root, palette(ownerState), "tj-surface"],
      elementType: "div",
      externalForwardedProps,
      additionalProps: {
        id: `${accordionId}-details`,
        "aria-labelledby": `${accordionId}-summary`,
        role: "region",
        hidden: expanded ? undefined : true,
      },
      ownerState,
    });

    const [SlotContent, contentProps] = useSlot("content", {
      className: classes.content,
      elementType: "div",
      externalForwardedProps,
      ownerState,
    });

    return (
      <SlotRoot {...rootProps}>
        <SlotContent {...contentProps}>{children}</SlotContent>
      </SlotRoot>
    );
  },
) as OverridableComponent<AccordionDetailsTypeMap>;
export default AccordionDetails;
