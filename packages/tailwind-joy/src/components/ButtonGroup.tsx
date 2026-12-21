"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import ButtonGroupContext from "./ButtonGroupContext.js";
import {
  useBreakpoints,
  responsive,
  spacing as space,
} from "../internal/responsive.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type {
  ButtonGroupProps,
  ButtonGroupOwnerState,
  ButtonGroupTypeMap,
} from "./ButtonGroupProps.js";
import type { DividerProps } from "./DividerProps.js";

const useUtilityClasses = (ownerState: ButtonGroupOwnerState) => {
  const { size, variant, color, orientation } = ownerState;

  const slots = {
    root: [
      "root",
      orientation,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("ButtonGroup", slots);
};

const ButtonGroup = React.forwardRef(function ButtonGroup(inProps, ref) {
  const props = inProps as ButtonGroupProps;

  const {
    buttonFlex,
    className,
    component = "div",
    disabled = false,
    size = "md",
    color = "neutral",
    variant = "outlined",
    children,
    orientation = "horizontal",
    slots = {},
    slotProps = {},
    spacing = 0,
    ...other
  } = props;

  const breakpoints = useBreakpoints();
  const ownerState = {
    ...props,
    buttonFlex,
    color,
    component,
    orientation,
    spacing,
    size,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: clsx(
      classes.root,
      className,
      "tj-group",
      Boolean(buttonFlex) && "tj-flexButtons",
    ),
    elementType: "div",
    externalForwardedProps,
    additionalProps: {
      role: "group",
      style: {
        ...responsive(breakpoints, "groupGap", spacing, 0, space),
        ...responsive(breakpoints, "connected", spacing, 0, (v) =>
          /^0(?!\.)/.test(String(v)) ? 1 : 0,
        ),
        "--tj-buttonFlex": buttonFlex,
      },
    },
    ownerState,
  });

  const buttonGroupContext = React.useMemo(
    () => ({ variant, color, size, disabled }),
    [variant, color, size, disabled],
  );

  return (
    <SlotRoot {...rootProps}>
      <ButtonGroupContext.Provider value={buttonGroupContext}>
        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) {
            return child;
          }
          const extraProps: Record<string, any> = {};
          if (isMuiElement(child, ["Divider"])) {
            const childProps = child.props as DividerProps;
            extraProps.inset = childProps?.inset ?? "context";

            const dividerOrientation =
              orientation === "vertical" ? "horizontal" : "vertical";
            extraProps.orientation =
              childProps?.orientation ?? dividerOrientation;
            extraProps.role = "presentation";
            extraProps.component = "span";
          }
          if (React.Children.count(children) > 1) {
            if (index === 0) {
              extraProps["data-first-child"] = "";
            }
            if (index === React.Children.count(children) - 1) {
              extraProps["data-last-child"] = "";
            }
          }
          return React.cloneElement(child, extraProps);
        })}
      </ButtonGroupContext.Provider>
    </SlotRoot>
  );
}) as OverridableComponent<ButtonGroupTypeMap>;
export default ButtonGroup;
