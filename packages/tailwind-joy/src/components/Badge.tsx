"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  usePreviousProps,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import { slotClasses, modifier } from "../internal/classes.js";
import type {
  BadgeProps,
  BadgeOwnerState,
  BadgeTypeMap,
} from "./BadgeProps.js";

const useUtilityClasses = (ownerState: BadgeOwnerState) => {
  const { color, variant, size, anchorOrigin, invisible } = ownerState;

  const slots = {
    root: ["root"],
    badge: [
      "badge",
      invisible && "invisible",
      anchorOrigin &&
        `anchorOrigin${capitalize(anchorOrigin.vertical)}${capitalize(anchorOrigin.horizontal)}`,
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
  };

  return slotClasses("Badge", slots);
};

const Badge = React.forwardRef(function Badge(inProps, ref) {
  const props = inProps as BadgeProps;
  const {
    anchorOrigin: anchorOriginProp = {
      vertical: "top",
      horizontal: "right",
    },
    badgeInset: badgeInsetProp = 0,
    children,
    size: sizeProp = "md",
    color: colorProp = "primary",
    invisible: invisibleProp = false,
    max = 99,
    badgeContent: badgeContentProp = "",
    showZero = false,
    variant: variantProp = "solid",
    component,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const prevProps = usePreviousProps({
    anchorOrigin: anchorOriginProp,
    size: sizeProp,
    badgeInset: badgeInsetProp,
    color: colorProp,
    variant: variantProp,
  });

  let invisible = invisibleProp;

  if (
    invisibleProp === false &&
    ((badgeContentProp === 0 && !showZero) || badgeContentProp == null)
  ) {
    invisible = true;
  }

  const {
    color = colorProp,
    size = sizeProp,
    anchorOrigin = anchorOriginProp,
    variant = variantProp,
    badgeInset = badgeInsetProp,
  } = invisible ? prevProps : props;

  const ownerState = {
    ...props,
    anchorOrigin,
    badgeInset,
    variant,
    invisible,
    color,
    size,
  };
  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };
  let displayValue =
    badgeContentProp && Number(badgeContentProp) > max
      ? `${max}+`
      : badgeContentProp;

  if (invisible && badgeContentProp === 0) {
    displayValue = "";
  }

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      modifier("size", size),
      Boolean(badgeContentProp) && "tj-withContent",
    ],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotBadge, badgeProps] = useSlot("badge", {
    className: [classes.badge, "tj-surface"],
    additionalProps: {
      style: {
        "--tj-badgeInset":
          typeof badgeInset === "number" ? badgeInset + "px" : badgeInset,
      },
    },
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  return (
    <SlotRoot {...rootProps}>
      {children}
      <SlotBadge {...badgeProps}>{displayValue}</SlotBadge>
    </SlotRoot>
  );
}) as OverridableComponent<BadgeTypeMap>;
export default Badge;
