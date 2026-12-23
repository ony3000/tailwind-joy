"use client";
import * as React from "react";
import {
  unstable_capitalize as capitalize,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import useSlot from "../internal/useSlot.js";
import ButtonGroupContext from "./ButtonGroupContext.js";
import ToggleButtonGroupContext from "./ToggleButtonGroupContext.js";
import CircularProgress from "./CircularProgress.js";
import { slotClasses } from "../internal/classes.js";
import type {
  IconButtonProps,
  IconButtonOwnerState,
  IconButtonTypeMap,
  ExtendIconButton,
} from "./IconButtonProps.js";
import { useButton } from "../internal/useButton.js";

const useUtilityClasses = (ownerState: IconButtonOwnerState) => {
  const {
    color,
    disabled,
    focusVisible,
    focusVisibleClassName,
    size,
    variant,
    loading,
  } = ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      focusVisible && "focusVisible",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      loading && "loading",
    ],
    loadingIndicator: ["loadingIndicator"],
  };

  const composedClasses = slotClasses("IconButton", slots);

  if (focusVisible && focusVisibleClassName) {
    composedClasses.root += ` ${focusVisibleClassName}`;
  }

  return composedClasses;
};

const IconButton = React.forwardRef(function IconButton(inProps, ref) {
  const props = inProps as IconButtonProps;

  const {
    children,
    action,
    focusVisibleClassName,
    component = "button",
    color: colorProp = "neutral",
    disabled: disabledProp,
    variant: variantProp = "plain",
    loading = false,
    loadingIndicator: loadingIndicatorProp,
    size: sizeProp = "md",
    slots = {},
    slotProps = {},
    ...other
  } = props;
  const buttonGroup = React.useContext(ButtonGroupContext);
  const toggleButtonGroup = React.useContext(ToggleButtonGroupContext);
  const variant = inProps.variant || buttonGroup.variant || variantProp;
  const size = inProps.size || buttonGroup.size || sizeProp;
  const color = inProps.color || buttonGroup.color || colorProp;
  const disabled =
    (inProps.loading || inProps.disabled) ??
    (buttonGroup.disabled || loading || disabledProp);

  const buttonRef = React.useRef<HTMLElement>(null);
  const handleRef = useForkRef(buttonRef, ref);

  const { focusVisible, setFocusVisible, getRootProps } = useButton({
    ...props,
    disabled,
    rootRef: handleRef,
  });

  const loadingIndicator = loadingIndicatorProp ?? (
    <CircularProgress
      color={color}
      thickness={{ sm: 2, md: 3, lg: 4 }[size] || 3}
    />
  );

  React.useImperativeHandle(
    action,
    () => ({
      focusVisible: () => {
        setFocusVisible(true);
        buttonRef.current?.focus();
      },
    }),
    [setFocusVisible],
  );

  const ownerState = {
    ...props,
    focusVisibleClassName,
    component,
    color,
    disabled,
    variant,
    loading,
    size,
    focusVisible,
    instanceSize: inProps.size,
  };

  const classes = useUtilityClasses(ownerState);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    let onClick = props.onClick;
    if (typeof slotProps.root === "function") {
      onClick = slotProps.root(ownerState).onClick;
    } else if (slotProps.root) {
      onClick = slotProps.root.onClick;
    }

    onClick?.(event);

    if (toggleButtonGroup) {
      toggleButtonGroup.onClick?.(event, props.value);
    }
  };

  let ariaPressed = props["aria-pressed"];

  if (typeof slotProps.root === "function") {
    ariaPressed = slotProps.root(ownerState)["aria-pressed"];
  } else if (slotProps.root) {
    ariaPressed = slotProps.root["aria-pressed"];
  }

  if (toggleButtonGroup?.value) {
    if (Array.isArray(toggleButtonGroup.value)) {
      ariaPressed = toggleButtonGroup.value.includes(props.value as string);
    } else {
      ariaPressed = toggleButtonGroup.value === props.value;
    }
  }

  const externalForwardedProps = { ...other, component, slots, slotProps };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref,
    className: [
      classes.root,
      "tj-surface tj-interactive tj-focus",
      inProps.size && "tj-explicitSize",
    ],
    elementType: "button",
    getSlotProps: getRootProps,
    externalForwardedProps,
    ownerState,
    additionalProps: {
      onClick: handleClick,
      "aria-pressed": ariaPressed,
    },
  });

  const [SlotLoadingIndicator, loadingIndicatorProps] = useSlot(
    "loadingIndicator",
    {
      className: classes.loadingIndicator,
      elementType: "span",
      externalForwardedProps,
      ownerState,
    },
  );

  return (
    <SlotRoot {...rootProps}>
      {loading ? (
        <SlotLoadingIndicator {...loadingIndicatorProps}>
          {loadingIndicator}
        </SlotLoadingIndicator>
      ) : (
        children
      )}
    </SlotRoot>
  );
}) as ExtendIconButton<IconButtonTypeMap>;
Object.assign(IconButton, { muiName: "IconButton" });
export default IconButton;
