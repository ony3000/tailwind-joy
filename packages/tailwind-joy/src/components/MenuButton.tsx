"use client";
import * as React from "react";
import type { OverridableComponent } from "@mui/types";
import { unstable_capitalize as capitalize } from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import CircularProgress from "./CircularProgress.js";
import ButtonGroupContext from "./ButtonGroupContext.js";
import { slotClasses } from "../internal/classes.js";
import {
  type MenuButtonProps,
  type MenuButtonOwnerState,
  type MenuButtonTypeMap,
} from "./MenuButtonProps.js";
import { useMenuButton } from "../internal/useMenuButton/index.js";

const useUtilityClasses = (ownerState: MenuButtonOwnerState) => {
  const { color, disabled, fullWidth, size, variant, loading } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      fullWidth && "fullWidth",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      loading && "loading",
    ],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
    loadingIndicatorCenter: ["loadingIndicatorCenter"],
  };

  return slotClasses("MenuButton", slots);
};

const MenuButton = React.forwardRef(function MenuButton(
  inProps: MenuButtonProps,
  forwardedRef: React.ForwardedRef<HTMLElement>,
) {
  const props = inProps as MenuButtonProps;

  const {
    children,
    color = "neutral",
    component,
    disabled: disabledProp = false,
    endDecorator,
    loading = false,
    loadingPosition = "center",
    loadingIndicator: loadingIndicatorProp,
    size: sizeProp = "md",
    slotProps = {},
    slots = {},
    startDecorator,
    variant: variantProp = "outlined",
    ...other
  } = props;
  const buttonGroup = React.useContext(ButtonGroupContext);

  const variant = inProps.variant || buttonGroup.variant || variantProp;
  const size = inProps.size || buttonGroup.size || sizeProp;
  const disabled =
    inProps.disabled ?? (buttonGroup.disabled || disabledProp || loading);

  const { getRootProps, open, active } = useMenuButton({
    rootRef: forwardedRef,
    disabled,
  });

  const loadingIndicator = loadingIndicatorProp ?? (
    <CircularProgress
      color={color}
      thickness={{ sm: 2, md: 3, lg: 4 }[size] || 3}
    />
  );

  const ownerState: MenuButtonOwnerState = {
    ...props,
    active,
    color,
    disabled,
    open,
    size,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    elementType: "button",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ref: forwardedRef,
    ownerState,
    className: [
      classes.root,
      "tj-Button-root tj-surface tj-interactive tj-focus",
      loading && loadingPosition === "center" && "tj-loadingCenter",
    ],
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: [classes.startDecorator, "tj-Button-startDecorator"],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: [classes.endDecorator, "tj-Button-endDecorator"],
    elementType: "span",
    externalForwardedProps,
    ownerState,
  });

  const [SlotLoadingIndicatorCenter, loadingIndicatorCenterProps] = useSlot(
    "loadingIndicatorCenter",
    {
      className: [
        classes.loadingIndicatorCenter,
        "tj-Button-loadingIndicatorCenter",
      ],
      elementType: "span",
      externalForwardedProps,
      ownerState,
    },
  );

  return (
    <SlotRoot {...rootProps}>
      {(startDecorator || (loading && loadingPosition === "start")) && (
        <SlotStartDecorator {...startDecoratorProps}>
          {loading && loadingPosition === "start"
            ? loadingIndicator
            : startDecorator}
        </SlotStartDecorator>
      )}

      {children}
      {loading && loadingPosition === "center" && (
        <SlotLoadingIndicatorCenter {...loadingIndicatorCenterProps}>
          {loadingIndicator}
        </SlotLoadingIndicatorCenter>
      )}

      {(endDecorator || (loading && loadingPosition === "end")) && (
        <SlotEndDecorator {...endDecoratorProps}>
          {loading && loadingPosition === "end"
            ? loadingIndicator
            : endDecorator}
        </SlotEndDecorator>
      )}
    </SlotRoot>
  );
}) as OverridableComponent<MenuButtonTypeMap>;
export default MenuButton;
