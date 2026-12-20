"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_isFocusVisible as isFocusVisible,
  unstable_isMuiElement as isMuiElement,
} from "@mui/utils";
import { textColorStyle } from "../internal/textColor.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses } from "../internal/classes.js";
import type { LinkProps, LinkOwnerState, LinkTypeMap } from "./LinkProps.js";
import {
  TypographyNestedContext,
  TypographyInheritContext,
} from "./Typography.js";

const useUtilityClasses = (ownerState: LinkOwnerState) => {
  const { level, color, variant, underline, focusVisible, disabled } =
    ownerState;

  const slots = {
    root: [
      "root",
      color && `color${capitalize(color)}`,
      disabled && "disabled",
      focusVisible && "focusVisible",
      level,
      underline && `underline${capitalize(underline)}`,
      variant && `variant${capitalize(variant)}`,
    ],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
  };

  return slotClasses("Link", slots);
};

const Link = React.forwardRef(function Link(inProps, ref) {
  const {
    color = "primary",
    textColor,
    variant,
    ...props
  } = inProps as LinkProps;

  const nesting = React.useContext(TypographyNestedContext);
  const inheriting = React.useContext(TypographyInheritContext);

  const {
    children,
    disabled = false,
    onBlur,
    onFocus,
    level: levelProp = "body-md",
    overlay = false,
    underline = "hover",
    endDecorator,
    startDecorator,
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const level = nesting || inheriting ? inProps.level || "inherit" : levelProp;

  const [focusVisible, setFocusVisible] = React.useState<boolean>(false);
  const handleBlur = (event: React.FocusEvent<HTMLAnchorElement>) => {
    if (!isFocusVisible(event.target)) {
      setFocusVisible(false);
    }
    if (onBlur) {
      onBlur(event);
    }
  };
  const handleFocus = (event: React.FocusEvent<HTMLAnchorElement>) => {
    if (isFocusVisible(event.target)) {
      setFocusVisible(true);
    }
    if (onFocus) {
      onFocus(event);
    }
  };

  const ownerState = {
    ...props,
    color,
    disabled,
    focusVisible,
    underline,
    variant,
    level,
    overlay,
    nesting,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    additionalProps: {
      onBlur: handleBlur,
      style: textColorStyle(textColor),
      onFocus: handleFocus,
    },
    ref,
    className: [
      classes.root,
      textColor && "tj-textColor",
      overlay ? "tj-overlay" : "tj-focus",
      variant && "tj-surface tj-interactive",
      nesting && "tj-nested",
      Boolean(startDecorator) && "tj-withStart",
    ],
    elementType: "a",
    externalForwardedProps,
    ownerState,
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: classes.startDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: classes.endDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  return (
    <TypographyNestedContext.Provider value>
      <SlotRoot {...rootProps}>
        {startDecorator && (
          <SlotStartDecorator {...startDecoratorProps}>
            {startDecorator}
          </SlotStartDecorator>
        )}

        {isMuiElement(children, ["Skeleton"])
          ? React.cloneElement(children as React.ReactElement<any>, {
              variant:
                (children as React.ReactElement<any>).props.variant || "inline",
            })
          : children}
        {endDecorator && (
          <SlotEndDecorator {...endDecoratorProps}>
            {endDecorator}
          </SlotEndDecorator>
        )}
      </SlotRoot>
    </TypographyNestedContext.Provider>
  );
}) as OverridableComponent<LinkTypeMap>;
export default Link;
